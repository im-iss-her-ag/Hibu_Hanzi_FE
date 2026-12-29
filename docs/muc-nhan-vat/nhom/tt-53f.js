/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 6: 术 束 需 义 优 志 制 资 择 案. Hàm nhỏ ở đầu chép từ tt-51g.js. */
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

  /* ---------- Hàm riêng của mẻ 6 ---------- */
  /** Tua vẽ tự do trong toạ độ của một nhân vật: gốc A, điểm uốn B, chót c. */
  /** Độ hiện của cảnh ở khung đang vẽ: tua vẽ đè phải mờ theo lúc mực chảy về chữ. */
  const tuTua = (x, cha = x.truoc, rong = [4.4, 3.2, 2]) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...rong)
    const ve = (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    return ve
  }
  /** Tua từ vai A (toạ độ mực), điểm uốn và chót tính trên sân. */
  const voi = (T, m, p, A, B, C_, z = 1) => T(m, p, A, m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  /** Bọc nét vẽ trong toạ độ riêng của một nhân vật. */
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]

  /* ---------- Hàm riêng của phần 48 ---------- */
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => tuTua(x, cha, DAY)
  /** Gốc tua ở thân, ngang áo (y = -26): b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C_ trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => voi(T, m, p, vaiT(b), B, C_, z)
  /** Tua buông: khuỷu cong ra, chót nằm ngoài thân. */
  const thaTua = (T, m, p, b, z = 1) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6], z)
  /** Tua từ tư thế buông chuyển dần sang tới điểm (B, C_) trên sân, u từ 0 tới 1. */
  const chuyen = (T, m, p, b, u, B, C_) => { const B0 = m.raSan(p, [50 * b, -30]), C0 = m.raSan(p, [42 * b, -6]); den(T, m, p, b, tron2(B0, B, u), tron2(C0, C_, u)) }
  const tron1 = (a) => muot(kep(a))
  /** Sao loé thành chùm, chớp nhẹ. */
  const chumSao = (ds, t, u, mau = '#ffc933') => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = 'M' + f(-r) + ' ' + f(r * 0.5) + 'Q' + f(0) + ' ' + f(-r * 0.6) + ' ' + f(r) + ' ' + f(-r * 0.05); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const may = (X, Y, k, m = '#fffdf6') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', m)}</g>`
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const vienDo = (m, p, D, a, w = 17) => (a <= 0.02 ? '' : theo(m, p, mo(a, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${w}" stroke-linejoin="round"/>`)))
  const dauX = (x, y, k) => G(x, y, 0, k, cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18))
  const AO49 = 'M-25-33Q0-28 25-33L29-10Q0-3-29-10Z'
  const aoMau = (m, extra = '') => mien(AO49, m, 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"') + extra
  /** Khối chữ nhật theo góc trái trên và bề rộng, bề cao. */
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  /** Đồ vật phẳng một màu, không mắt (mat.to = 0) hoặc có mắt. */
  const hinhTron = (x, y, r) => `M${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.55)} ${f(x - r * 0.55)} ${f(y - r)} ${f(x)} ${f(y - r)}C${f(x + r * 0.55)} ${f(y - r)} ${f(x + r)} ${f(y - r * 0.55)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * 0.55)} ${f(x + r * 0.55)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * 0.55)} ${f(y + r)} ${f(x - r)} ${f(y + r * 0.55)} ${f(x - r)} ${f(y)}Z`
  const khoiD = (w, h, r = 24) => hopTron(-w / 2, -h, w / 2, 0, r)
  /** Đường vẽ của đồ vật chỉ được có M L C Q Z (chữ còn chảy thành hình): đổi H, V sang L. */
  const chuanD = (D) => { let x = 0, y = 0; return D.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (_, c, a) => { const n = (a.match(/-?\d*\.?\d+/g) ?? []).map(Number); if (c === 'H') { x = n.at(-1); return `L${x} ${y}` } if (c === 'V') { y = n.at(-1); return `L${x} ${y}` } if (c !== 'Z') { x = n.at(-2); y = n.at(-1) } return c + a }) }
  const vat49 = (ten, w, h, D, mau, mat = { x: 0, y: -h / 2, to: 0 }) => vat(ten, w, h, chuanD(D), mat, () => [], { mau: { mau } })

  /** Mắt của đồ vật: ẩn mắt mặc định, vẽ bằng mat2 trong toạ độ riêng của món. */
  const matDo = (x, k, q, X, Y, d, r, o) => { const m = x.vai[k].m; m.matG.style.display = 'none'; return q.hien < 0.01 ? '' : theo(m, q, mat2(X, Y, d, r, o)) }
  const VD = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const giotLe = (x, y, k) => giot(x, y, k, '#4aa3df')
  const chamThan = (x, y, k) => G(x, y, 0, k, cham(0, 0, 58, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + net('M0 -30V8', '#8a1f16', 18) + cham(0, 32, 10, '#8a1f16'))

  /* ---------- Hàm riêng của mẻ 8 ---------- */
  /** Đi bộ từ x0 tới x1 trong khoảng t0..t1, chân đạp đất ở y = Y. Trả về tiến độ 0..1. */
  const diBo = (p, m, ta, t0, t1, x0, x1, Y) => { const u = kep((ta - t0) / (t1 - t0)); toiCho(p, m, tron(x0, x1, muot(u)), Y); if (u > 0 && u < 1) { chanChay(p, ta * 2.3, 1); p.dy -= 7 * Math.abs(S(ta * 11)) } return u }
  /** Tua vẽ đè có đổi màu (để nháy đỏ). Toạ độ trên sân. */
  const tuaMau = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', {}), w = rongTay(...DAY)
    return (m, p, A, B, c, mau) => {
      g.style.display = MO > 0.02 ? '' : 'none'; if (MO <= 0.02) return
      g.style.opacity = r2(MO); d.setAttribute('fill', mau); const B_ = m.vaoRieng(p, B), C_ = m.vaoRieng(p, c)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
  }
  /** Nháy đỏ 3 lần mỗi giây. */
  const chop3 = (t) => S(t * 17) > -0.15
  /** Vật vẽ riêng cho vai: ẩn mắt mặc định, trả hàm bọc nét theo vai. */
  const rieng = (x, k) => { const m = x.vai[k].m; m.matG.style.display = 'none'; return (p, s) => (p.hien < 0.01 ? '' : theo(m, p, s)) }
  const ha = (d, mau, w = 8, extra = '') => mien(d, mau, `stroke="#fffdf6" stroke-width="${w}" stroke-linejoin="round" ${extra}`)

  /* ---------- Hàm riêng của mẻ 6 phần 53 ---------- */
  /** Tua vươn từ vai tới điểm C trên sân: khuỷu thấp, ngoài thân, chót hếch lên. u = 0 thì buông. */
  const vuon = (T, m, p, b, u, C_, { sag = 30, ra = 30 } = {}) => {
    if (u <= 0.01) return thaTua(T, m, p, b)
    const A = m.raSan(p, vaiT(b))
    chuyen(T, m, p, b, u, [A[0] + (C_[0] - A[0]) * 0.55 + b * ra, Math.max(A[1], C_[1]) + sag], C_)
  }
  /** Đường cong bậc ba tại u. */
  const bez = (P, u) => [0, 1].map((i) => (1 - u) ** 3 * P[0][i] + 3 * u * (1 - u) ** 2 * P[1][i] + 3 * u * u * (1 - u) * P[2][i] + u ** 3 * P[3][i])

  /* ================= 术: khâu gấu bông rách bụng, từng mũi một ================= */
  // 0.3–1.2 mực cầm kim tới · 1.3–4.4 khâu năm mũi, rách liền dần · 4.8 gấu mở mắt · 5.4–hết gấu vui, mũi chỉ nháy đỏ.
  const GAU = 'M0 -430C24 -430 44 -428 60 -420C90 -458 144 -438 134 -394C130 -376 118 -368 106 -368C122 -330 114 -274 72 -238C118 -224 168 -186 184 -138C196 -100 168 -84 126 -96C180 -86 206 -50 196 -22C188 2 150 4 118 0L46 0C36 -22 16 -24 0 -24C-16 -24 -36 -22 -46 0L-118 0C-150 4 -188 2 -196 -22C-206 -50 -180 -86 -126 -96C-168 -84 -196 -100 -184 -138C-168 -186 -118 -224 -72 -238C-114 -274 -122 -330 -106 -368C-118 -368 -130 -376 -134 -394C-144 -438 -90 -458 -60 -420C-44 -428 -24 -430 0 -430Z'
  NHAN_VAT.gau53f = vat49('Gấu bông', 400, 450, GAU, '#c98d52')
  const MUI = [1.55, 2.15, 2.75, 3.35, 3.95]
  CANH.术 = {
    lon: 1, dat: 800, D: 8.2,
    vai: { gau: { ai: 'gau53f', x: 390, y: 800 }, muc: { ai: 'muctinh', x: 800, y: 800, lon: 3.2, them: ['mieng 0 cuoi 5.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.gau; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      p.gx = -0.9; p.gy = ta < 4.8 ? 0.3 : -0.3
      p.rot += -6 * tron1((ta - 0.6) / 0.5) * (1 - tron1((ta - 4.4) / 0.4))
      if (ta > 5.2) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 5.2) * 6)) * (ta < 6.8 ? 1 : 0) }
      q.q += 0.1 * rung(ta, 4.85, 22, 7)
      if (ta > 5.4) { q.dy -= 34 * Math.abs(S((ta - 5.4) * 4.6)) * (ta < 6.8 ? 1 : 0); q.rot += 5 * S((ta - 5.4) * 4.6) * (ta < 6.8 ? 1 : 0) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.gau.m, sau = lop(x, x.sau), ve = lop(x), kim = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vg = rieng(x, 'gau')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.gau
        let s = nen('#dcefea')
        for (let X = 80; X < 1044; X += 150) s += net(`M${X} -20V760`, '#c5e2dc', 6)
        for (let Y = 120; Y < 760; Y += 150) s += net(`M-20 ${Y}H1044`, '#c5e2dc', 6)
        // Đèn mổ.
        s += net('M560 -30V90', '#6d6872', 22) + ha('M430 170C430 100 500 76 560 76C620 76 690 100 690 170Z', '#8d8798', 8) + [500, 560, 620].map((X) => cham(X, 160, 20, '#ffe27a', 'stroke="#fffdf6" stroke-width="6"')).join('')
        s += hop(-20, 940, 1044, 1044, 0, '#9fc4bc') + net('M-20 940H1044', '#6f9a92', 11)
        // Bàn mổ: gấu và mực cùng đứng trên mặt bàn.
        s += net('M150 830V950M880 830V950', '#8d8798', 36) + hop(90, 796, 940, 850, 16, '#f4f8fb', 'stroke="#fffdf6" stroke-width="8"') + hop(90, 826, 940, 850, 10, '#b9c6d2')
        sau(mo(h, s))
        const tinh = ta > 4.85, nhay = ta > 5.2 && chop3(ta * 0.7)
        let c = [-1, 1].map((b) => cham(b * 101, -404, 22, '#e8b987')).join('')
        c += `<ellipse cx="0" cy="-286" rx="60" ry="45" fill="#f3d6ae"/><ellipse cx="0" cy="-308" rx="22" ry="15" fill="#5a3418"/>`
        c += net(tinh ? 'M-28 -278Q0 -248 28 -278' : 'M-22 -264Q0 -280 22 -264', '#5a3418', 9)
        c += mat2(0, -346, 40, 17, { gx: 0.5, kieu: !tinh ? 'nham' : ta > 5.9 ? 'vui' : chop(ta, 0.6) })
        c += `<ellipse cx="0" cy="-138" rx="96" ry="104" fill="#e8b987"/>`
        c += [-1, 1].map((b) => `<ellipse cx="${b * 140}" cy="-38" rx="36" ry="28" fill="#f3d6ae" stroke="#fffdf6" stroke-width="6"/>`).join('')
        c += net('M-106 -200Q-96 -150 -108 -102M106 -200Q96 -150 108 -102', '#a86d36', 9)
        // Vết rách: từng đoạn liền lại theo mũi khâu.
        const dong = [1, 2, 3, 4, 5].map((j) => tron1((ta - MUI[j - 1]) / 0.22))
        const R = [0, 26, 36, 40, 36, 26, 0], Y = [-226, -196, -166, -136, -106, -76, -46]
        const rong = R.map((r, i) => (i === 0 || i === 6 ? 0 : r * (1 - dong[i - 1])))
        if (dong[4] < 0.99) {
          const trai = Y.map((y, i) => `L${f(-rong[i] - (i % 2 ? 7 : 0) * (rong[i] ? 1 : 0))} ${y}`).join(''), phai = Y.map((y, i) => [y, rong[i] + (i % 2 ? 0 : 7) * (rong[i] ? 1 : 0)]).reverse().map(([y, w]) => `L${f(w)} ${y}`).join('')
          c += mien(`M0 -226${trai}${phai}Z`, '#5a2f16', 'stroke="#a86d36" stroke-width="6" stroke-linejoin="round"')
          // Bông trắng lòi ra ở chỗ còn hở.
          for (let i = 1; i <= 5; i++) if (rong[i] > 8) c += [[-0.5, 0, 17], [0.5, 8, 19], [0.05, -10, 15]].map(([a, b, r]) => cham(f(a * rong[i]), Y[i] + b, f(r * rong[i] / 36), '#fffdf6', 'stroke="#cfd8e0" stroke-width="4"')).join('')
        }
        const mauChi = nhay ? '#ff2a1a' : '#d9342b'
        for (let j = 1; j <= 5; j++) if (dong[j - 1] > 0.3) { const y = Y[j], k = nay((ta - MUI[j - 1] - 0.05) / 0.3); c += G(0, y, 0, k, net('M-24 -13L24 13M24 -13L-24 13', '#fffdf6', 18) + net('M-24 -13L24 13M24 -13L-24 13', mauChi, ta > 5.2 ? 12 : 9)) }
        const lien = Y.filter((_, i) => i && i < 6 && dong[i - 1] > 0.9)
        if (lien.length) c = c + net(`M0 -212V${lien.at(-1)}`, '#a86d36', 6)
        ve(mo(h, vg(q, c)))
        // Kim: chót kim đâm qua lại ở từng mũi.
        const toiK = tron1((ta - 0.5) / 0.7), ra = tron1((ta - 4.3) / 0.45)
        let j = MUI.findIndex((t) => ta < t + 0.12); if (j < 0) j = 4
        const t0 = j ? MUI[j - 1] + 0.12 : 1.15, u = kep((ta - t0) / (MUI[j] - t0))
        const yk = j ? tron(Y[j], Y[j + 1], muot(u * 2.4)) : Y[1]
        const xk = tron(44, -34, muot(kep((u - 0.45) / 0.55)))
        const dich = Mg.raSan(q, [ta < MUI[4] + 0.12 ? xk : -34, ta < MUI[4] + 0.12 ? yk : Y[5]])
        const mui = tron2(tron2([560, 560], dich, toiK), [524, 724], ra)
        const duoi = [mui[0] + 112, mui[1] + 24]
        let k = ''
        const cuoi = dong[0] > 0.3 ? Mg.raSan(q, [0, Y[Math.max(1, dong.filter((d) => d > 0.3).length)]]) : null
        if (ta < 4.4) { const dau = [duoi[0] - 8, duoi[1] - 2], B = cuoi ?? [mui[0] + 40, mui[1] + 130]; const d = `M${f(dau[0])} ${f(dau[1])}Q${f((dau[0] + B[0]) / 2 + 20)} ${f(Math.max(dau[1], B[1]) + 80)} ${f(B[0])} ${f(B[1])}`; k += net(d, '#fffdf6', 12) + net(d, '#d9342b', 6) }
        k += net(`M${f(mui[0])} ${f(mui[1])}L${f(duoi[0])} ${f(duoi[1])}`, '#fffdf6', 22) + net(`M${f(mui[0])} ${f(mui[1])}L${f(duoi[0])} ${f(duoi[1])}`, '#7f8a96', 11) + `<ellipse cx="${f(duoi[0] - 12)}" cy="${f(duoi[1] - 3)}" rx="9" ry="3.4" transform="rotate(12 ${f(duoi[0] - 12)} ${f(duoi[1] - 3)})" fill="#fffdf6"/>`
        kim(mo(h, k))
        vuon(T[0], Mm, p, -1, 1, [duoi[0] + 2, duoi[1] + 2], { sag: 40, ra: 20 })
        thaTua(T[1], Mm, p, 1)
        let o = cuon(duoi[0], duoi[1], 100, Mm, 0.8)
        // Khẩu trang và mũ phẫu thuật.
        let mk = net('M-17 -43L-31 -50M17 -43L31 -50', '#fffdf6', 2.6) + `<path d="M-17 -44Q0 -49 17 -44L15 -29Q0 -22 -15 -29Z" fill="#aee0e8" stroke="#fffdf6" stroke-width="2" stroke-linejoin="round"/>` + net('M-13 -38H13M-12 -33H12', '#6fb4c4', 1.6)
        mk += `<path d="M-19 -88C-19 -112 19 -112 19 -88Q0 -94 -19 -88Z" fill="#3fa796" stroke="#fffdf6" stroke-width="2" stroke-linejoin="round"/>` + net('M-15 -95Q0 -100 15 -95', '#fffdf6', 3)
        o += theo(Mm, p, mk)
        if (ta > 1.2 && ta < 4.4) o += giot(Mm.raSan(p, [30, -72])[0], Mm.raSan(p, [30, -72])[1] + 40 * ((ta * 0.8) % 1), 1.1, '#4aa3df')
        const [gx] = Mg.raSan(q, [0, -430])
        if (ta > 5.1) o += tim(gx - 190, 300 - 14 * S(ta * 4), 1.5 * nay((ta - 5.1) / 0.35)) + tim(gx + 180, 250 - 14 * S(ta * 4 + 2), 1.1 * nay((ta - 5.3) / 0.35)) + chumSao([[gx + 250, 420, 30], [gx - 240, 450, 26]], ta, tron1((ta - 5.1) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 束: gom hoa rời, buộc ruy băng thành một bó ================= */
  // 0.3–1.0 hoa nằm rải rác · 1.0–3.4 từng bông bay về một chỗ · 3.6–4.6 quấn ruy băng ngang giữa, thắt nơ · 5.0 mực nhấc bó hoa · 5.6–hết ruy băng nháy đỏ.
  const HOA_D = 'M-9 0L-9 -238C-46 -232 -84 -262 -72 -296C-92 -332 -62 -372 -30 -362C-18 -392 18 -392 30 -362C62 -372 92 -332 72 -296C84 -262 46 -232 9 -238L9 0Z'
  const HOA = ['#ef4a5f', '#f6b21e', '#a56be0', '#ff8a3d', '#4f9be8']
  HOA.forEach((c, i) => { NHAN_VAT[`hoa53f${i}`] = vat49('Bông hoa', 170, 390, HOA_D, c) })
  // [x, y gốc, góc] lúc nằm rải; k: chỗ trong bó (−2…2).
  const RAI = [[100, 766, 88, -2], [412, 915, -93, 0], [545, 915, 87, 2], [606, 752, 91, -1], [262, 838, 81, 1]]
  const BO_X = 420, BO_Y = 935
  CANH.束 = {
    lon: 1, dat: BO_Y, D: 7.8,
    vai: { ...Object.fromEntries(RAI.map(([X, Y], i) => [`h${i}`, { ai: `hoa53f${i}`, x: X, y: Y }])), muc: { ai: 'muctinh', x: 776, y: 940, lon: 3.3, them: ['mieng 0 cuoi 3.6 ngang 4.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      const nang = tron1((ta - 4.95) / 0.45)
      RAI.forEach(([X, Y, g, k], i) => {
        const q = the[`h${i}`], u = tron1((ta - 0.9 - i * 0.45) / 0.6)
        q.dat = 0
        toiCho(q, vai[`h${i}`].m, tron(X, BO_X - k * 24, u), tron(Y, BO_Y, u) - 150 * S(PI * u) - 90 * nang + (u >= 1 && ta < 4.95 ? 0 : 0))
        q.rot += tron(g, k * 17, u)
        q.q += 0.05 * rung(ta, 1.5 + i * 0.45, 22, 8)
      })
      p.gx = -0.9; p.gy = ta < 4.9 ? 0.4 : -0.2
      p.rot += -5 * tron1((ta - 3.4) / 0.3) * (1 - tron1((ta - 4.8) / 0.3))
      if (ta > 5.5) { p.mat = 'vui'; p.q += 0.07 * Math.max(0, S((ta - 5.5) * 6)) * (ta < 6.8 ? 1 : 0) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau)
      const lops = RAI.map((_, i) => { const g = el(x.truoc, 'g'); x.vai[`h${i}`].m.g.after(g); return g })
      const ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vs = RAI.map((_, i) => rieng(x, `h${i}`))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#e2f2d8') + hop(-20, 690, 1044, 1044, 0, '#e8c99a') + net('M-20 690H1044', '#c29c66', 11) + net('M-20 800H1044M-20 915H1044', '#d8b47e', 7)
        s += hop(120, 120, 380, 420, 14, '#bfe6ff', 'stroke="#fffdf6" stroke-width="16"') + net('M250 126V414M126 270H374', '#fffdf6', 10)
        sau(mo(h, s))
        RAI.forEach((_, i) => {
          const q = the[`h${i}`]
          let c = hop(-8, -240, 8, -2, 7, '#3f9a4a') + mien('M6 -120C40 -168 72 -158 76 -150C60 -112 32 -108 6 -120Z', '#5cb85c', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') + mien('M-6 -170C-36 -214 -64 -206 -68 -198C-54 -164 -30 -158 -6 -170Z', '#5cb85c', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"')
          c += [0, 1, 2, 3, 4, 5].map((j) => cham(f(40 * C((j * PI) / 3 - PI / 2)), f(-305 + 40 * S((j * PI) / 3 - PI / 2)), 33, HOA[i], 'stroke="#fffdf6" stroke-width="5"')).join('')
          c += cham(0, -305, 40, '#fff3c4') + mat2(0, -312, 16, 11, { gx: 0.6, kieu: ta > 5.6 ? 'vui' : chop(ta, i * 0.5) }) + net('M-13 -290Q0 -276 13 -290', M.muc, 6)
          sua1(lops[i], mo(h, vs[i](q, c)))
        })
        const nang = tron1((ta - 4.95) / 0.45), TY = BO_Y - 72 - 90 * nang
        const quan = tron1((ta - 3.65) / 0.8), no_ = nay((ta - 4.5) / 0.35), nhay = ta > 5.6 && chop3(ta * 0.7)
        const mau = nhay ? '#ff1f10' : '#e0245e'
        let r = ''
        if (quan > 0.01) {
          // Ruy băng chạy vòng ngang giữa bó: hai lượt.
          const x0 = BO_X - 76, x1 = BO_X + 76
          const u1 = kep(quan * 2), u2 = kep(quan * 2 - 1)
          const d1 = `M${x0} ${f(TY - 16)}Q${f(x0 + 76 * u1)} ${f(TY - 16 + 22 * u1 * (2 - u1))} ${f(tron(x0, x1, u1))} ${f(TY - 16)}`
          const d2 = `M${x1} ${f(TY + 20)}Q${f(x1 - 76 * u2)} ${f(TY + 20 + 22 * u2 * (2 - u2))} ${f(tron(x1, x0, u2))} ${f(TY + 20)}`
          r += net(d1, '#fffdf6', 44) + net(d1, mau, 32)
          if (u2 > 0.01) r += net(d2, '#fffdf6', 44) + net(d2, mau, 32)
        }
        if (no_ > 0.02) r += G(BO_X, TY + 14, 0, no_, ha('M-8 4C-36 40 -52 70 -66 104L-40 98L-28 118C-18 80 -2 46 6 8Z', mau, 6) + ha('M8 4C36 40 52 70 66 104L40 98L28 118C18 80 2 46 -6 8Z', mau, 6) + ha('M0 0C-30 -48 -108 -52 -104 -6C-100 36 -34 30 0 0Z', mau, 6) + ha('M0 0C30 -48 108 -52 104 -6C100 36 34 30 0 0Z', mau, 6) + hop(-22, -22, 22, 24, 12, mau, 'stroke="#fffdf6" stroke-width="6"'))
        ve(mo(h, r))
        // Tua trái: gom từng bông, rồi quấn ruy băng, rồi nhấc bó.
        const gom = tron1((ta - 0.85) / 0.3) * (1 - tron1((ta - 3.3) / 0.25))
        const giu = tron1((ta - 3.45) / 0.3)
        const [mx] = Mm.raSan(p, [0, 0])
        const nhip_ = ((ta - 0.9) / 0.45) % 1
        const c0 = [BO_X + 190 + 40 * S(PI * nhip_), BO_Y - 90 - 80 * S(PI * nhip_)]
        const vong = quan > 0 && quan < 1 ? 1 : 0
        const c1 = [BO_X + 84 + 18 * C(quan * PI * 4) * vong, TY + 4 + 26 * S(quan * PI * 4) * vong]
        vuon(T[0], Mm, p, -1, Math.max(gom, giu), tron2(c0, c1, giu), { sag: 44, ra: 10 })
        thaTua(T[1], Mm, p, 1)
        let o = ''
        if (giu > 0.9) o += cuon(c1[0], c1[1], 76, Mm)
        if (ta > 5.5) o += chumSao([[170, 520, 34], [660, 470, 30], [600, 300, 26]], ta, tron1((ta - 5.5) / 0.3), '#f2a81a') + mo(nhay ? 1 : 0.25, net(`M${BO_X - 130} ${f(TY - 6)}l-52 -16M${BO_X - 128} ${f(TY + 46)}l-48 22M${BO_X + 130} ${f(TY + 46)}l48 22`, '#e2231a', 17))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 需: cây cần nước và nắng ================= */
  // 0.3–1.3 cây ủ rũ, bong bóng hiện giọt nước + mặt trời · 1.4–2.9 mực tưới nước (tích 1) · 3.3–4.5 đặt bình, đi tới cửa sổ
  // 4.7–5.5 kéo rèm, nắng vào (tích 2) · 5.5–6.4 cây vươn thẳng, tươi hẳn · 6.5–hết cả hai cười.
  NHAN_VAT.chau53f = vat49('Chậu cây', 270, 180, 'M-134 -176L134 -176L134 -136L114 -136L92 0L-92 0L-114 -136L-134 -136Z', '#d2743f')
  const CH_X = 480, CH_Y = 930
  CANH.需 = {
    lon: 1, dat: CH_Y, D: 8.4,
    vai: { chau: { ai: 'chau53f', x: CH_X, y: CH_Y }, muc: { ai: 'muctinh', x: 150, y: 945, lon: 3.2, them: ['mieng 0 meo 1.4 cuoi 6.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.chau.dat = 1
      diBo(p, vai.muc.m, ta, 3.35, 4.55, 150, 836, 945)
      if (ta < 1.3) { p.gx = 0.9; p.gy = -0.3 } else if (ta < 3.35) { p.gx = 0.9; p.gy = 0.3; p.rot += 7 * tron1((ta - 1.5) / 0.3) * (1 - tron1((ta - 2.9) / 0.3)) } else if (ta < 4.6) { p.gx = 0.8; p.gy = 0 } else if (ta < 5.5) { p.gx = -0.7; p.gy = -0.7 } else { p.gx = -0.9; p.gy = -0.3; if (ta > 6.4) p.mat = 'vui' }
      p.q += 0.06 * xung(ta, 4.75, 5.5)
      the.chau.q += 0.07 * rung(ta, 2.3, 22, 8)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), cayG = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.chau.m.g.after(cayG)
      const vc = rieng(x, 'chau')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const nuoc = tron1((ta - 2.45) / 0.8), nang = tron1((ta - 5.45) / 0.9), u = 0.42 * nuoc + 0.58 * nang
        const mo_ = tron1((ta - 4.8) / 0.7)
        let s = nen('#f6e6cc') + hop(-20, 900, 1044, 1044, 0, '#c9a474') + net('M-20 900H1044', '#a37f50', 11)
        // Cửa sổ: rèm kéo sang hai bên, lộ mặt trời to.
        s += hop(736, 250, 996, 620, 12, '#bfe6ff', 'stroke="#fffdf6" stroke-width="18"')
        const SX = 866, SY = 420
        if (mo_ > 0.05) s += tiaLoe(SX, SY, 72 + 5 * S(ta * 7), '#ffb31a', 14) + cham(SX, SY, 62, '#ffc933', 'stroke="#fffdf6" stroke-width="7"') + mat2(SX, SY - 10, 23, 11, { gx: -0.6, gy: 0.5, kieu: ta > 6.2 ? 'vui' : 'tron' }) + net(`M${SX - 22} ${SY + 20}Q${SX} ${SY + 40} ${SX + 22} ${SY + 20}`, '#8a4a0a', 8)
        const rongR = tron(130, 26, mo_)
        for (const b of [-1, 1]) { const x0 = b < 0 ? 736 : 996, x1 = x0 - b * rongR; s += mien(`M${x0} 250L${f(x1)} 250Q${f(x1 - b * 10 * mo_)} 440 ${f(x1)} 620L${x0} 620Z`, '#8a62c8', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net(`M${f((x0 + x1) / 2)} 262V608`, '#6f48ac', 9) }
        s += net('M700 244H1012', '#8a5a30', 20) + net('M712 250V748', '#8a5a30', 7) + cham(712, f(748 + 40 * mo_), 17, '#e2402f', 'stroke="#fffdf6" stroke-width="6"') + net(`M712 690V${f(748 + 40 * mo_)}`, '#8a5a30', 7)
        sau(mo(h, s))
        // Cây: rũ xuống, rồi vươn thẳng theo từng thứ được cho.
        const droop = [[CH_X, 756], [468, 540], [630, 470], [668, 700]], thang = [[CH_X, 756], [472, 660], [492, 570], [478, 450]]
        const P = droop.map((a, i) => tron2(a, thang[i], u))
        const than = `M${P[0][0]} ${P[0][1]}C${P[1].map(f).join(' ')} ${P[2].map(f).join(' ')} ${P[3].map(f).join(' ')}`
        const xanh = pha('#a09a45', '#3f9a4a', u), la = pha('#b3a852', '#5cb85c', u)
        let c = net(than, '#fffdf6', 32) + net(than, xanh, 20)
        for (const [t, b] of [[0.26, -1], [0.44, 1]]) { const [a, bb] = bez(P, t); c += G(a, bb, b * tron(58, -24, u), 1, mien(`M0 0C${b * 30} -50 ${b * 110} -40 ${b * 130} -6C${b * 90} 34 ${b * 30} 30 0 0Z`, la, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net(`M${b * 14} -2H${b * 96}`, xanh, 7)) }
        const [hx, hy] = P[3]
        const canh = pha('#b98f86', '#ff6f91', u), rc = tron(32, 44, u)
        let hoa = [0, 1, 2, 3, 4, 5, 6].map((j) => cham(f(rc * 1.3 * C((j * PI * 2) / 7)), f(rc * 1.3 * S((j * PI * 2) / 7)), f(rc), canh, 'stroke="#fffdf6" stroke-width="5"')).join('') + cham(0, 0, 52, '#ffe9a8')
        hoa += mat2(0, -10, 21, 13, { gy: u < 0.3 ? 0.8 : 0, kieu: u > 0.95 ? 'vui' : u < 0.2 ? 'nham' : chop(ta, 0.2) }) + net(u < 0.6 ? 'M-17 26Q0 10 17 26' : 'M-19 16Q0 36 19 16', '#7a3a2a', 7)
        c += G(hx, hy, tron(36, 0, u), 1, hoa)
        sua1(cayG, mo(h, c + vc(the.chau, hop(-126, -172, 126, -140, 8, '#e88c52') + `<ellipse cx="0" cy="-172" rx="104" ry="13" fill="${pha('#c2a078', '#6b4220', nuoc)}"/>`)))
        // Bình tưới: tưới xong đặt xuống sàn.
        const nghieng = tron1((ta - 1.7) / 0.35) * (1 - tron1((ta - 2.85) / 0.3)), dat = tron1((ta - 3.0) / 0.35)
        const bx = tron(tron(330, 356, nghieng), 318, dat), by = tron(tron(766, 694, nghieng), 908, dat), bg = 34 * nghieng
        const binh = ha('M-56 -50L44 -50L44 48L-56 48Z', '#3f9fd6', 7) + ha('M40 4L116 -44L130 -26L44 36Z', '#3f9fd6', 7) + ha('M112 -52L140 -16L154 -30L126 -64Z', '#8fd0f2', 5) + net('M-50 -50C-44 -100 26 -100 34 -50', '#fffdf6', 26) + net('M-50 -50C-44 -100 26 -100 34 -50', '#2a78a8', 15)
        let b = G(bx, by - 8 * 0, bg, 1, binh)
        if (nghieng > 0.8) {
          const a = (bg * PI) / 180, voiX = bx + 142 * C(a) + 40 * S(a), voiY = by + 142 * S(a) - 40 * C(a)
          for (let i = 0; i < 6; i++) { const w = (ta * 2.2 + i / 6) % 1; b += giot(voiX + 40 * w + (i % 3) * 7, tron(voiY, 750, w * w), 1.25, '#4aa3df') }
        }
        ve(mo(h, b))
        // Tua: cầm bình; sau đó kéo dây rèm.
        const buongB = tron1((ta - 3.3) / 0.25)
        const a = (bg * PI) / 180
        const quai = [bx - 54 * C(a) - 30 * S(a), by - 54 * S(a) + 30 * C(a)]
        if (buongB < 0.99) vuon(T[1], Mm, p, 1, 1 - buongB, quai, { sag: 26, ra: 26 }); else thaTua(T[1], Mm, p, 1)
        vuon(T[0], Mm, p, -1, tron1((ta - 4.6) / 0.25) * (1 - tron1((ta - 5.7) / 0.3)), [712, 748 + 40 * mo_], { sag: 56, ra: 10 })
        let o = ''
        if (buongB < 0.3) o += cuon(quai[0], quai[1], 80, Mm)
        // Bong bóng nghĩ của cây: cần nước, cần nắng.
        const bn = nay((ta - 0.6) / 0.4)
        if (bn > 0.02) {
          const BX = 420, BY = 180
          let r = `<g transform="translate(-98 -4)">${giot(0, 4, 4, '#3fa0e8')}</g>` + tiaLoe(98, 0, 46, '#ffb31a', 11) + cham(98, 0, 40, '#ffc933', 'stroke="#c98a10" stroke-width="6"')
          const t1 = nay((ta - 2.9) / 0.35), t2 = nay((ta - 5.6) / 0.35)
          r += tichXanh(-44, 56, 0.55 * t1) + tichXanh(152, 56, 0.55 * t2)
          o += bongNghi(BX, BY, 440, 230, bn, r, [tron(150, 40, u), 190])
        }
        if (ta > 6.3) o += chumSao([[300, 420, 34], [660, 370, 30], [330, 640, 24], [640, 620, 26]], ta, tron1((ta - 6.3) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 义: chặn cướp, lấy lại túi, trả tận tay ================= */
  // 0.3–1.6 cướp ôm túi chạy, chủ kêu · 1.0–1.9 mực bước ra chặn · 1.9 cướp phanh khựng · 2.7–3.3 mực lấy lại túi
  // 3.5–4.0 cướp lùi ra sau ngồi bệt · 4.0–5.2 mực đem túi về · 5.3–5.9 trao tận tay · 6.0–hết chủ ôm túi mừng, viền túi nháy đỏ.
  const CUOP_Y = 930
  const giatNen53 = (ta) => ({
    cuop: ta < 1.9 ? tron(696, 614, muot(kep((ta - 0.5) / 1.4))) : moc(ta, [[1.9, 614], [2.2, 590], [3.5, 590], [4.2, 392]]),
    cuopY: moc(ta, [[0, CUOP_Y], [3.5, CUOP_Y], [4.0, 872]]),
    muc: ta < 4.0 ? tron(130, 280, tron1((ta - 1.0) / 0.7)) : tron(280, 600, tron1((ta - 4.0) / 1.2)),
  })
  CANH.义 = {
    lon: 1, dat: CUOP_Y, D: 8.4,
    vai: {
      chu: { ai: 'muctinh', x: 890, y: CUOP_Y, lon: 2.9, them: ['aomau nghe', 'mieng 0 ha 2.4 ngang 3.4 cuoi 5.9 cuoito'] },
      cuop: { ai: 'tromkeo', x: 696, y: CUOP_Y, lon: 2.8, them: ['mieng 0 cuoi 1.9 ha 3.4 meo'] },
      muc: { ai: 'muctinh', x: 130, y: 948, lon: 3.2, them: ['mieng 0 cuoi 1.0 ngang 3.3 cuoi 6.0 cuoito'] },
      tui: { ai: 'tuixach', x: 584, y: 902, lon: 1.0 },
    },
    dien: [],
    sua(the, ta, vai) {
      const c = the.chu, q = the.cuop, p = the.muc, b = the.tui, N = giatNen53(ta)
      anTay(p, 'T'); anTay(p, 'P'); anTay(c, 'T'); anTay(c, 'P'); anTay(q, 'T'); anTay(q, 'P')
      // Chủ.
      if (ta < 3.3) { c.mat = ta < 1.9 ? 'buon' : 'hoang'; c.gx = -0.9; c.dy -= 7 * Math.abs(S(ta * 9)) * (ta < 1.9 ? 1 : 0) } else if (ta > 5.9) { c.mat = 'vui'; c.dy -= 12 * Math.abs(S((ta - 5.9) * 6)) * (ta < 7.2 ? 1 : 0) } else c.gx = -0.9
      // Cướp.
      toiCho(q, vai.cuop.m, N.cuop, N.cuopY)
      const chay = ta > 0.5 && ta < 1.9
      if (chay) { chanChay(q, ta * 2.6, 1); q.rot += -13; q.dy -= 8 * Math.abs(S(ta * 12)) }
      if (ta > 3.5 && ta < 4.2) chanChay(q, ta * 2.6, 1)
      q.rot += 16 * xung(ta, 1.85, 2.45) + 6 * tron1((ta - 3.4) / 0.4)
      q.q += 0.14 * rung(ta, 1.9, 18, 5) + 0.16 * tron1((ta - 3.6) / 0.4)
      if (ta < 1.9) { q.gx = chay ? 0.7 : 0; q.mat = null } else if (ta < 3.4) { q.mat = 'hoang'; q.gx = -0.9 } else { q.mat = 'buon'; q.gy = 0.8 }
      // Mực.
      toiCho(p, vai.muc.m, N.muc, 948)
      if ((ta > 1.0 && ta < 1.7) || (ta > 4.0 && ta < 5.2)) { chanChay(p, ta * 2.3, 1); p.dy -= 7 * Math.abs(S(ta * 11)) }
      p.gx = 0.9; p.gy = 0
      p.rot += 7 * tron1((ta - 1.6) / 0.3) * (1 - tron1((ta - 3.4) / 0.4))
      p.q -= 0.08 * xung(ta, 1.6, 2.6)
      if (ta > 6.0) p.mat = 'vui'
      // Túi đi thật: tua cướp → tua mực → tua chủ.
      let bx, by
      if (ta < 2.6) { bx = N.cuop - 138; by = 932 - (chay ? 10 * Math.abs(S(ta * 12)) : 0) }
      else if (ta < 3.3) { const u = muot(kep((ta - 2.6) / 0.7)); bx = tron(590 - 138, N.muc + 128, u); by = tron(932, 884, u) - 70 * S(PI * u) }
      else if (ta < 5.35) { bx = N.muc + 128; by = 884 - 6 * Math.abs(S(ta * 11)) * (ta > 4.0 && ta < 5.2 ? 1 : 0) }
      else { const u = muot(kep((ta - 5.35) / 0.55)); bx = tron(600 + 128, 766, u); by = tron(884, 880, u) - 46 * S(PI * u) }
      toiCho(b, vai.tui.m, bx, by); b.dat = 0
      b.q += 0.1 * rung(ta, 5.95, 22, 7)
      b.rot += 10 * S(ta * 12) * (chay ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.chu.m, Mq = x.vai.cuop.m, sau = lop(x, x.sau), ve = lop(x)
      // Tua của chủ và của cướp nằm ngay trên thân mình, dưới mực.
      const lopSau = (m) => { const g = el(x.truoc, 'g'); m.g.after(g); return g }
      const gc = lopSau(Mc), gq = lopSau(Mq), Tc = [tay2(x, gc), tay2(x, gc)], Tq = [tay2(x, gq), tay2(x, gq)], T = [tay2(x), tay2(x)], o_ = lop(x)
      const vb = (q, s) => theo(x.vai.tui.m, q, s)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), c = the.chu, q = the.cuop, p = the.muc, b = the.tui, N = giatNen53(ta)
        let s = nen('#cfe6fb')
        s += [[40, 300, 230, '#f2b48a'], [250, 210, 420, '#f6d98a'], [440, 330, 620, '#b9dcae'], [640, 240, 830, '#e9b6c8'], [850, 320, 1060, '#b8c4ec']].map(([x0, y0, x1, m]) => hop(x0, y0, x1, 800, 10, m, 'stroke="#fffdf6" stroke-width="8"') + [0, 1, 2].map((r) => [0.28, 0.7].map((k) => hop(x0 + (x1 - x0) * k - 24, y0 + 50 + r * 120, x0 + (x1 - x0) * k + 24, y0 + 112 + r * 120, 6, '#fffdf6')).join('')).join('')).join('')
        s += hop(-20, 790, 1044, 1044, 0, '#c9c2b6') + net('M-20 790H1044', '#a59d8e', 12) + net('M180 796L130 1040M500 796V1040M820 796L880 1040', '#b5ada0', 7)
        sau(mo(h, s))
        // Tua của cướp: ôm túi khi chạy, buông khi bị lấy.
        const om = 1 - tron1((ta - 2.65) / 0.3)
        const [tx, ty] = x.vai.tui.m.raSan(b, [0, 0])
        if (ta < 3.0) vuon(Tq[0], Mq, q, -1, om, [tx + 10, ty - 120], { sag: 40, ra: 10 }); else thaTua(Tq[0], Mq, q, -1)
        thaTua(Tq[1], Mq, q, 1)
        // Tua của mực: giơ ngang chặn đường, rồi cầm túi, rồi trao đi.
        const chan = tron1((ta - 1.5) / 0.3) * (1 - tron1((ta - 2.5) / 0.2))
        const cam = tron1((ta - 2.55) / 0.25) * (1 - tron1((ta - 5.85) / 0.25))
        const [mx] = Mm.raSan(p, [0, 0])
        if (chan > 0.01) vuon(T[1], Mm, p, 1, chan, [mx + 150, 770], { sag: 70, ra: 10 }); else vuon(T[1], Mm, p, 1, cam, [tx - 4, ty - 120], { sag: 56, ra: 0 })
        thaTua(T[0], Mm, p, -1)
        // Tua của chủ: kêu cứu, rồi nhận túi và ôm.
        const keu = 1 - tron1((ta - 2.2) / 0.3), nhan = tron1((ta - 5.3) / 0.3)
        const [cx] = Mc.raSan(c, [0, 0])
        if (nhan > 0.01) vuon(Tc[0], Mc, c, -1, nhan, [tx - 14, ty - 118], { sag: 50, ra: 10 }); else vuon(Tc[0], Mc, c, -1, keu, [cx - 128 + 6 * S(ta * 16), 760], { sag: 40, ra: 0 })
        vuon(Tc[1], Mc, c, 1, ta > 6.1 ? tron1((ta - 6.1) / 0.3) : 0, [tx + 40, ty - 60], { sag: 30, ra: 30 })
        let o = ''
        if (chan > 0.5) o += mo(chan, net(`M${f(mx + 185)} 650l-4 -52M${f(mx + 212)} 672l36 -38`, '#e2231a', 17))
        if (ta > 1.85 && ta < 2.6) o += chamThan(N.cuop + 20, 540, nay((ta - 1.85) / 0.2)) + net(`M${f(N.cuop + 110)} 932h70M${f(N.cuop + 100)} 900h46`, '#8a8278', 13)
        if (ta < 1.6) o += chamThan(cx, 540, nay((ta - 0.45) / 0.25))
        const sang = ta > 6.1, nhay = sang && chop3(ta * 0.7)
        if (sang) {
          o += vb(b, mo(nhay ? 1 : 0.2, `<path d="${x.vai.tui.m.d.than.D}" fill="none" stroke="#e2231a" stroke-width="15" stroke-linejoin="round"/>`))
          o += tim(cx - 90, 520 - 20 * S(ta * 4), 1.2 * nay((ta - 6.1) / 0.35)) + tim(cx + 70, 480 - 20 * S(ta * 4 + 2), 0.9 * nay((ta - 6.3) / 0.35)) + chumSao([[mx - 190, 520, 32], [mx + 30, 500, 36], [mx - 90, 420, 26]], ta, tron1((ta - 6.2) / 0.3), '#f2a81a')
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 优: hội thi chó đẹp, nơ xanh cho con đứng chuẩn nhất ================= */
  // 0.3–1.2 giám khảo xem chó lạp xưởng (ngáp) · 1.6–2.5 xem chó xù (gãi) · 3.0–3.8 tới con đứng thẳng tắp, gật
  // 4.0–4.6 nhảy lên bục · 4.7–5.4 gắn nơ xanh · 5.5–hết nơ to nổi bật, vạch đỏ nháy, hai con kia ngó sang.
  const DAXU = 'M-132 -96C-106 -116 8 -114 52 -108C54 -152 82 -176 114 -170C146 -166 158 -146 160 -132C182 -130 190 -112 180 -100C170 -90 142 -90 120 -86C108 -82 100 -72 96 -62L96 -22C112 -18 112 0 96 0L68 0L66 -44C30 -36 -50 -36 -78 -46L-80 -22C-66 -18 -66 0 -80 0L-108 0L-112 -44C-132 -54 -140 -66 -140 -80C-158 -92 -172 -112 -174 -130C-160 -122 -146 -108 -132 -96Z'
  const XU = 'M0 -250C22 -274 62 -262 62 -232C90 -226 92 -188 68 -176C78 -168 82 -160 82 -150C108 -148 116 -116 92 -104C106 -84 90 -60 68 -66L66 -40C92 -36 92 0 62 0C36 0 30 -20 40 -40L38 -62C16 -52 -16 -52 -38 -62L-40 -40C-30 -20 -36 0 -62 0C-92 0 -92 -36 -66 -40L-68 -66C-90 -60 -106 -84 -92 -104C-116 -116 -108 -148 -82 -150C-82 -160 -78 -168 -68 -176C-92 -188 -90 -226 -62 -232C-62 -262 -22 -274 0 -250Z'
  NHAN_VAT.daxu53f = vat49('Chó lạp xưởng', 340, 175, DAXU, '#8a4a26')
  NHAN_VAT.xu53f = vat49('Chó xù', 210, 265, XU, '#f2b6c8')
  const BUC = 602
  CANH.优 = {
    lon: 1, dat: BUC, D: 8.2,
    vai: {
      a: { ai: 'daxu53f', x: 172, y: BUC, lon: 0.86 }, b: { ai: 'xu53f', x: 446, y: BUC }, c: { ai: 'cho', x: 812, y: BUC, lon: 3.3 },
      muc: { ai: 'muctinh', x: 140, y: 978, lon: 3.2, them: ['mieng 0 ngang 3.2 cuoi 4.6 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const a = the.a, b = the.b, c = the.c, p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      a.q += 0.07 + 0.04 * S(ta * 3) - 0.06 * tron1((ta - 5.6) / 0.3); a.rot += 3 * xung(ta, 0.8, 1.6)
      b.rot += 9 * S(ta * 26) * (xung(ta, 1.7, 2.5) > 0.3 ? 0.5 : 0) + 7 * (1 - tron1((ta - 5.6) / 0.3))
      c.q -= 0.05 * tron1((ta - 3.1) / 0.4)
      c.dy -= 9 * Math.abs(S((ta - 5.7) * 5)) * (ta > 5.7 && ta < 6.9 ? 1 : 0)
      const X = moc(ta, [[0, 140], [0.3, 140], [0.9, 190], [1.4, 190], [2.0, 430], [2.7, 430], [3.3, 690], [4.5, 690], [5.0, 640], [5.6, 560], [9, 560]])
      const Y = 978 - 215 * S(PI * kep((ta - 4.4) / 1.2))
      toiCho(p, vai.muc.m, X, Y)
      const di = (ta > 0.3 && ta < 0.9) || (ta > 1.4 && ta < 2.0) || (ta > 2.7 && ta < 3.3)
      if (di) { chanChay(p, ta * 2.3, 1); p.dy -= 6 * Math.abs(S(ta * 11)) }
      if (ta < 1.4) { p.gx = 0; p.gy = -1; p.rot += 8 * S((ta - 0.9) * 13) * xung(ta, 0.95, 1.4) } else if (ta < 2.7) { p.gx = 0; p.gy = -1; p.rot += 8 * S((ta - 2.0) * 13) * xung(ta, 2.05, 2.7) } else if (ta < 4.4) { p.gx = 0.7; p.gy = -1; p.q += 0.09 * Math.max(0, S((ta - 3.35) * 12)) * (ta < 3.9 ? 1 : 0) } else if (ta < 5.6) { p.gx = 0.9; p.gy = -0.2 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.c.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const va = rieng(x, 'a'), vb = rieng(x, 'b')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, a = the.a, b = the.b, c = the.c
        let s = nen('#e6ddf6')
        s += net('M-20 90Q260 180 512 90T1044 90', '#8a7ab8', 7) + Array.from({ length: 13 }, (_, i) => { const X = 40 + i * 80, Y = 96 + 42 * S((i * 80 + 60) / 164); return mien(`M${X - 24} ${f(Y)}L${X + 24} ${f(Y)}L${X} ${f(Y + 56)}Z`, ['#ff8a5c', '#ffd34d', '#5cc0a8'][i % 3]) }).join('')
        s += hop(-20, BUC - 2, 1044, BUC + 70, 0, '#b8854f') + net(`M-20 ${BUC}H1044`, '#fffdf6', 9) + hop(-20, BUC + 70, 1044, 1044, 0, '#d9c29a') + net(`M-20 ${BUC + 70}H1044`, '#8a5a2a', 10)
        sau(mo(h, s))
        const ngo = ta > 5.6
        // Lạp xưởng: mắt díp, ngáp.
        const ngap = xung(ta, 0.75, 1.75)
        let da = `<path d="M70 -152C46 -156 38 -104 56 -88C76 -90 86 -120 90 -146Z" fill="#5f2f16" stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"/>` + cham(182, -112, 11, '#2b1a10')
        da += mat2(122, -142, 17, 11, { gx: ngo ? 0.9 : 0, gy: ngo ? -0.4 : 0.6, kieu: ngap > 0.4 ? 'nham' : chop(ta, 1.1) })
        da += ngap > 0.2 ? `<ellipse cx="146" cy="-100" rx="${f(9 + 7 * ngap)}" ry="${f(4 + 10 * ngap)}" fill="#7a2a2a"/>` : net('M130 -102Q146 -94 166 -100', '#2b1a10', 6)
        // Chó xù: lè lưỡi, gãi.
        let db = cham(0, -214, 46, '#fbd5df') + [-1, 1].map((k) => cham(k * 52, -196, 26, '#e88ca8', 'stroke="#fffdf6" stroke-width="5"')).join('')
        db += mat2(0, -218, 20, 11, { gx: ngo ? 0.9 : 0.3, gy: ngo ? -0.2 : 0, kieu: xung(ta, 1.7, 2.5) > 0.3 ? 'nham' : chop(ta, 0.4) }) + cham(0, -194, 10, '#5a2a3a') + net('M-14 -180Q0 -170 14 -180', '#5a2a3a', 5) + mien('M-7 -176C-9 -152 11 -152 9 -176Z', '#ff6f8a', 'stroke="#fffdf6" stroke-width="3"')
        if (ta > 1.7 && ta < 2.5) db += net(`M${f(96 + 6 * S(ta * 40))} -176l20 -18M106 -150l26 -4`, '#8a4a6a', 8)
        ve(mo(h, va(a, da) + vb(b, db)))
        // Nơ xanh: giám khảo cầm theo, gắn lên ngực con đứng chuẩn nhất.
        const gan = tron1((ta - 4.65) / 0.4)
        const nguc = Mc.raSan(c, [-8, -10])
        const [mx] = Mm.raSan(p, [0, 0])
        const cam = Mm.raSan(p, [56, -48])
        const no = tron2(cam, nguc, gan)
        no[1] -= 30 * S(PI * gan)
        const to = tron(0.62, 0.9, gan) + 0.1 * Math.abs(S((ta - 5.3) * 6)) * (ta > 5.3 ? 1 : 0)
        const hoaNo = ha('M-26 20L-58 108L-30 96L-14 122L6 30Z', '#1f6fe0', 6) + ha('M26 20L58 108L30 96L14 122L-6 30Z', '#1f6fe0', 6) + Array.from({ length: 12 }, (_, i) => cham(f(46 * C((i * PI) / 6)), f(46 * S((i * PI) / 6)), 20, '#2b86f5', 'stroke="#fffdf6" stroke-width="5"')).join('') + cham(0, 0, 48, '#2b86f5') + cham(0, 0, 32, '#bfe0ff') + ngoiSao(0, 0, 27, '#1f6fe0')
        const buong_ = tron1((ta - 5.1) / 0.25)
        const gio = [no[0] - 34 * gan, no[1] + 6]
        if (buong_ < 0.99) vuon(T[1], Mm, p, 1, 1 - buong_, gio, { sag: 36, ra: 10 }); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = G(no[0], no[1], 0, to, hoaNo)
        const sang = ta > 5.5, nhay = sang && chop3(ta * 0.7)
        if (sang) {
          o += mo(nhay ? 1 : 0.2, net('M762 270l-22 -50M838 254v-58M916 272l28 -48M692 320l-46 -30M972 336l24 -14', '#e2231a', 18))
          o += chumSao([[610, 200, 36], [965, 190, 30], [730, 150, 26], [590, 330, 24]], ta, tron1((ta - 5.5) / 0.3), '#f2a81a')
        }
        if (ta > 3.4 && ta < 4.4) o += tichXanh(880, 220, 0.62 * nay((ta - 3.4) / 0.3))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 志: vẽ mình làm phi hành gia, ngày nào cũng nhìn rồi học ================= */
  // 0.3–1.6 tên lửa bay lên ngoài cửa sổ · 1.7–3.2 mực vẽ mình mặc áo phi hành gia · 3.3–4.0 tranh bay lên dán tường
  // 4.0–4.7 mực tới bàn học · 4.7–hết ngày đêm luân phiên, học rồi ngẩng nhìn tranh; tranh viền đỏ nháy.
  /** Tranh: mực trong bộ đồ phi hành gia, tâm (0, 0), khổ 300×340. u: nét vẽ đã tới đâu (0…1). */
  const tranhPH = (u) => {
    const b = (a) => tron1((u - a) / 0.2)
    let s = hop(-150, -170, 150, 170, 10, '#fffdf6', 'stroke="#8a5a30" stroke-width="7"')
    // Thân áo, hai ống tua.
    s += mo(b(0.6), `<path d="M-58 34C-76 70 -70 104 -92 134C-72 148 -54 132 -48 106C-46 136 -22 146 -14 124C-10 150 14 150 18 124C26 146 48 136 48 106C56 132 76 148 94 134C70 104 76 70 58 34Z" fill="#dfe8f0" stroke="#3b4a66" stroke-width="7" stroke-linejoin="round"/>` + net('M-64 112Q-74 134 -88 134M66 112Q76 134 90 134', '#1d1a16', 13) + net('M-22 128V142M20 128V142', '#1d1a16', 13) + hop(-26, 62, 26, 96, 6, '#f2a21a', 'stroke="#3b4a66" stroke-width="5"') + cham(-11, 79, 6, '#e2402f') + cham(11, 79, 6, '#2b86f5'))
    // Đầu mực: chóp nhọn có hai vây, mắt, miệng cười.
    s += mo(b(0.1), '<path d="M0 -124C18 -108 44 -88 48 -72C40 -66 32 -68 28 -66C34 -40 46 -6 44 16C40 40 -40 40 -44 16C-46 -6 -34 -40 -28 -66C-32 -68 -40 -66 -48 -72C-44 -88 -18 -108 0 -124Z" fill="#1d1a16"/>')
    s += mo(b(0.3), cham(-16, -10, 11, '#fffdf6') + cham(16, -10, 11, '#fffdf6') + cham(-15, -9, 6, '#1d1a16') + cham(17, -9, 6, '#1d1a16') + net('M-13 12Q0 26 13 12', '#fffdf6', 6))
    // Mũ kính tròn.
    s += mo(b(0.45), cham(0, -46, 92, 'rgba(150,210,250,0.28)', 'stroke="#3f86c4" stroke-width="9"') + net('M-66 -78Q-54 -112 -20 -126', '#fffdf6', 11) + net('M-64 34Q0 56 64 34', '#3b4a66', 16))
    s += mo(b(0.8), ngoiSao(-112, -126, 22, '#f2a81a') + ngoiSao(116, -112, 18, '#f2a81a') + ngoiSao(-118, 30, 14, '#f2a81a') + G(112, 40, 30, 0.5, mien('M0 -46C24 -26 24 20 16 40L-16 40C-24 20 -24 -26 0 -46Z', '#e2402f') + cham(0, -8, 9, '#fffdf6') + mien('M-16 40L-30 62L-6 48ZM16 40L30 62L6 48Z', '#3b4a66') + mien('M-8 46L0 74L8 46Z', '#ffb31a')))
    return s
  }
  const TU = [442, 690], TUONG = [720, 320]
  CANH.志 = {
    lon: 1, dat: 960, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 222, y: 965, lon: 3.3, them: ['mieng 0 ha 1.6 cuoi 3.3 ha 4.0 cuoi 4.8 ngang 6.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      diBo(p, vai.muc.m, ta, 3.95, 4.7, 222, 622, 965)
      if (ta < 1.6) { p.gx = -0.5; p.gy = -1; p.mat = 'sao' } else if (ta < 3.3) { p.gx = 0.9; p.gy = -0.2; p.q += 0.02 * S(ta * 20) } else if (ta < 3.95) { p.gx = 0.9; p.gy = -0.8 } else if (ta < 4.7) { p.gx = 0.9 } else {
        const w = (ta - 4.7) % 1.3
        if (w < 0.8) { p.gx = 0.9; p.gy = 0.8; p.rot += 7 } else { p.gx = 0.6; p.gy = -1; p.rot += -3 }
        if (ta > 7.3) { p.mat = 'sao'; p.dy -= 9 * Math.abs(S((ta - 7.3) * 6)) * (ta < 8.1 ? 1 : 0) }
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        // Ngày đêm luân phiên sau khi ngồi học.
        const ngay = ta < 4.7 ? 0 : (ta - 4.7) / 1.3, dem = ta < 4.7 ? 0 : muot(kep((0.5 - Math.abs((ngay % 1) - 0.62)) * 6 - 1.5))
        let s = nen(pha('#fbe9cc', '#c9bedd', dem))
        const troi = pha('#bfe6ff', '#27305c', dem)
        s += hop(60, 110, 360, 470, 16, troi)
        if (ta < 1.75) {
          const u = kep((ta - 0.3) / 1.35), y = tron(380, 200, u * u), k = tron(1.6, 0.95, u)
          s += [0, 1, 2, 3, 4].map((i) => { const v = i / 5; return y + 90 + v * 100 < 448 ? cham(f(210 + 8 * S(ta * 9 + i)), f(y + 64 * k + v * 90), f(12 + 15 * v), '#fffdf6') : '' }).join('')
          s += G(210, y, 0, k, mien('M-12 40Q0 92 12 40Z', '#ffb31a') + mien('M0 -52C30 -28 30 20 20 42L-20 42C-30 20 -30 -28 0 -52Z', '#e2402f', VT) + cham(0, -10, 13, '#bfe6ff', 'stroke="#fffdf6" stroke-width="6"') + mien('M-20 18L-42 52L-18 42ZM20 18L42 52L18 42Z', '#3b4a66'))
        } else if (dem < 0.5) s += mo(1 - dem * 2, cham(140, 200, 36, '#ffc933') + may(270, 370, 0.45))
        else s += mo(dem * 2 - 1, cham(140, 200, 34, '#ffe9a0') + cham(158, 188, 30, troi) + [[260, 160], [310, 290], [200, 380], [110, 330]].map(([X, Y], i) => ngoiSao(X, Y, 11 + 4 * S(ta * 6 + i), '#fff6c0')).join(''))
        s += hop(60, 110, 360, 470, 16, 'none', 'stroke="#fffdf6" stroke-width="18"') + net('M210 116V150M66 290H354', '#fffdf6', 9)
        s += hop(-20, 930, 1044, 1044, 0, '#c9a474') + net('M-20 930H1044', '#a37f50', 11)
        // Giá vẽ.
        s += net(`M${TU[0]} 520V560L${TU[0] - 110} 958M${TU[0]} 560L${TU[0] + 110} 958`, '#8a5a30', 18) + net(`M${TU[0] - 130} 852H${TU[0] + 130}`, '#8a5a30', 20)
        // Bàn thấp và sách.
        s += net('M756 872V960M968 872V960', '#8a5a30', 28) + hop(726, 848, 998, 884, 10, '#b9824a', 'stroke="#fffdf6" stroke-width="7"')
        s += ha('M730 852L734 786Q794 768 858 796Q922 768 982 786L986 852Q920 836 858 858Q796 836 730 852Z', '#fffdf6', 8) + net('M858 800V856M756 804q42 -8 76 6M756 824q42 -8 76 6M884 810q34 -14 74 -6M884 830q34 -14 74 -6', '#6a7a94', 7)
        sau(mo(h, s))
        // Tranh: vẽ trên giá, rồi bay lên dán tường.
        const ve_ = kep((ta - 1.75) / 1.35), bay = tron1((ta - 3.3) / 0.65)
        const X = tron(TU[0], TUONG[0], bay), Y = tron(TU[1], TUONG[1], bay) - 130 * S(PI * bay), k = tron(0.92, 1, bay)
        let t = G(X, Y, 12 * S(PI * bay), k, tranhPH(ve_))
        if (ta > 3.95) { const g = nay((ta - 3.95) / 0.3); t += [-1, 1].map((d) => G(X + d * 130, Y - 160, d * 40, g, hop(-38, -14, 38, 14, 3, '#f6d060', 'stroke="#fffdf6" stroke-width="4"'))).join('') }
        const nhay = ta > 6.0 && chop3(ta * 0.7)
        if (ta > 6.0) t += mo(nhay ? 1 : 0.2, hop(TUONG[0] - 166, TUONG[1] - 186, TUONG[0] + 166, TUONG[1] + 186, 16, 'none', 'stroke="#e2231a" stroke-width="17"'))
        ve(mo(h, t))
        // Bút sáp: chót tua phải cầm, đưa theo nét.
        const cam = tron1((ta - 1.55) / 0.25) * (1 - tron1((ta - 3.15) / 0.25))
        const dau = [TU[0] - 34 + 34 * S(ta * 9), TU[1] - 40 + 130 * ve_ + 14 * C(ta * 13)]
        const tay = [dau[0] - 62, dau[1] + 48]
        const viet = tron1((ta - 4.75) / 0.3), lat_ = ((ta - 4.7) % 1.3) < 0.8 ? 1 : 0
        const but = [794 + 20 * S(ta * 14) * lat_, 826 + 6 * C(ta * 11) * lat_]
        if (viet > 0.01) vuon(T[1], Mm, p, 1, viet, [but[0] - 44, but[1] + 22], { sag: 40, ra: 0 }); else vuon(T[1], Mm, p, 1, cam, tay, { sag: 56, ra: 0 })
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (cam > 0.6) { const d = `M${f(tay[0])} ${f(tay[1])}L${f(dau[0])} ${f(dau[1])}`; o += net(d, '#fffdf6', 34) + net(d, '#e2402f', 22) + cham(f(dau[0]), f(dau[1]), 7, '#3b4a66') + cuon(tron(tay[0], dau[0], 0.18), tron(tay[1], dau[1], 0.18), 52, Mm, 0.8) }
        if (viet > 0.9) { const d = `M${f(but[0] - 46)} ${f(but[1] + 24)}L${f(but[0])} ${f(but[1])}`; o += net(d, '#fffdf6', 26) + net(d, '#f6b21e', 16) + cham(f(but[0]), f(but[1]), 6, '#3b4a66') + cuon(but[0] - 36, but[1] + 19, 62, Mm, 0.75) }
        if (ta > 4.7) {
          const n = Math.min(3, Math.floor(ngay) + 1)
          o += G(470, 150, 0, nay((ta - 4.7) / 0.3), hop(-66, -70, 66, 70, 12, '#fffdf6', 'stroke="#3b4a66" stroke-width="7"') + hop(-66, -70, 66, -32, 8, '#e2402f') + net('M-32 -82V-56M32 -82V-56', '#3b4a66', 10)) + so(470, 168, String(n), 68)
        }
        if (ta > 6.2) o += chumSao([[520, 220, 28], [940, 180, 36], [935, 560, 28]], ta, tron1((ta - 6.2) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 制: thổi thuỷ tinh đỏ thành bình trong suốt ================= */
  // 0.3–1.0 giọt thuỷ tinh đỏ ở đầu ống · 1.0–3.2 thổi, phồng dần · 3.2–4.2 xoay · 4.2–5.2 kéo dài thành dáng bình
  // 5.2–6.2 dựng đứng, đặt xuống đế, nguội trong dần · 6.3 rút ống · 6.6–hết bình lấp lánh, viền đỏ nháy.
  /** Dáng thuỷ tinh: u = 0 là giọt tròn bán kính r, u = 1 là cái bình. Miệng bình ở phía trên. */
  const thuyTinh = (r, u) => {
    const t = (a, b) => f(tron(a, b, u))
    const a = t(0.3 * r, 46), h = t(r, 168)
    return `M-${a} -${h}C${t(-0.62 * r, -40)} ${t(-0.98 * r, -116)} ${t(-r, -124)} ${t(-0.55 * r, -70)} ${t(-r, -124)} ${t(0, 34)}C${t(-r, -124)} ${t(0.55 * r, 92)} ${t(-0.55 * r, -104)} ${t(r, 134)} ${t(-0.22 * r, -66)} ${t(r, 134)}L${t(0.22 * r, 66)} ${t(r, 134)}C${t(0.55 * r, 104)} ${t(r, 134)} ${t(r, 124)} ${t(0.55 * r, 92)} ${t(r, 124)} ${t(0, 34)}C${t(r, 124)} ${t(-0.55 * r, -70)} ${t(0.62 * r, 40)} ${t(-0.98 * r, -116)} ${a} -${h}Z`
  }
  NHAN_VAT.lo53f = vat49('Lò nung', 250, 420, 'M-125 0L-125 -270C-125 -350 -70 -380 -40 -382L-40 -450L40 -450L40 -382C70 -380 125 -350 125 -270L125 0Z', '#b5553a')
  NHAN_VAT.de53f = vat49('Đế gỗ', 270, 90, 'M-135 -90L135 -90L135 -62L104 -62L112 0L68 0L62 -62L-62 -62L-68 0L-112 0L-104 -62L-135 -62Z', '#9a6a3e')
  const DE_X = 650, DE_Y = 950, TH = 0.84
  CANH.制 = {
    lon: 1, dat: DE_Y, D: 8.4,
    vai: { lo: { ai: 'lo53f', x: 880, y: 800 }, muc: { ai: 'muctinh', x: 196, y: 950, lon: 3.4, them: ['mieng 0 cuoi 1.0 ngang 3.3 cuoi 6.6 cuoito'] }, de: { ai: 'de53f', x: DE_X, y: DE_Y } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.lo.dat = 0
      p.gx = 0.9; p.gy = ta < 5.2 ? 0 : 0.5
      const thoi = ta > 1.0 && ta < 3.2 ? Math.max(0, S((ta - 1.0) * PI * 1.8)) : 0
      p.q += 0.09 * thoi
      p.rot += -5 * thoi
      if (ta > 6.6) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 6.6) * 6)) * (ta < 7.6 ? 1 : 0) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vl = rieng(x, 'lo')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#efdcc4')
        for (let Y = 100; Y < 760; Y += 90) s += net(`M-20 ${Y}H1044`, '#e0c6a4', 6) + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${i * 170 + ((Y / 90) % 2) * 85} ${Y}v90`, '#e0c6a4', 6)).join('')
        s += hop(-20, 790, 1044, 1044, 0, '#a89484') + net('M-20 790H1044', '#7a6858', 12)
        sau(mo(h, s))
        // Lò: cửa vòm đỏ lửa.
        let lo = mien('M-76 -70L-76 -210C-76 -300 76 -300 76 -210L76 -70Z', '#5a1f10', 'stroke="#f0c89a" stroke-width="16" stroke-linejoin="round"')
        for (const [X, c, m, i] of [[-34, 110, '#ff6a1f', 0], [30, 130, '#ff8a1f', 2], [0, 86, '#ffd34d', 4]]) lo += mien(`M${X - 30} -76C${X - 40} ${f(-76 - c * 0.5)} ${X - 6} ${f(-76 - c * 0.6)} ${f(X + 8 * S(ta * 9 + i))} ${f(-76 - c - 14 * S(ta * 11 + i))}C${X + 10} ${f(-76 - c * 0.6)} ${X + 40} ${f(-76 - c * 0.4)} ${X + 30} -76Z`, m)
        lo += hop(-94, -74, 94, -52, 6, '#8a3a26')
        // Thuỷ tinh ở đầu ống.
        const thoi_ = tron1((ta - 1.0) / 2.2)
        const r = tron(46, 126, thoi_) * (1 + 0.05 * Math.max(0, S((ta - 1.0) * PI * 1.8)) * (ta > 1 && ta < 3.2 ? 1 : 0))
        const keo = tron1((ta - 4.2) / 1.0), dung = tron1((ta - 5.2) / 0.7), nguoi = tron1((ta - 5.6) / 0.9)
        const [mx, my] = Mm.raSan(p, [0, -37])
        const rut = tron1((ta - 6.35) / 0.5)
        const Gx = tron(tron(640, 652, keo), DE_X, dung), Gy = tron(my - 122, DE_Y - 90 - 136 * TH, dung)
        const goc_ = tron(-90, 0, dung)
        const D = thuyTinh(r, keo)
        const mauDac = pha('#ff4a14', '#bfe6f8', nguoi)
        let g = `<path d="${D}" fill="none" stroke="#fffdf6" stroke-width="16" stroke-linejoin="round"/>`
        g += `<path d="${D}" fill="${mauDac}" fill-opacity="${r2(tron(1, 0.5, nguoi))}" stroke="${pha('#c4280a', '#4f9fd0', nguoi)}" stroke-width="10" stroke-linejoin="round"/>`
        g += mo(1 - nguoi, `<g transform="scale(0.62)"><path d="${D}" fill="#ff9a1f"/></g><g transform="scale(0.3)"><path d="${D}" fill="#ffe27a"/></g>`)
        const xoay = ta > 3.2 && ta < 4.3 ? 1 : 0
        // Vệt sáng trên thuỷ tinh; khi xoay thì chạy vòng.
        const rx = tron(r * 0.62, 96, keo)
        const lech = xoay ? ((ta * 2.6) % 1) * 2 - 1 : -0.62
        g += net(`M${f(lech * rx)} ${f(tron(-r * 0.5, -20, keo))}Q${f(lech * rx * 1.14)} ${f(tron(0, 40, keo))} ${f(lech * rx)} ${f(tron(r * 0.5, 96, keo))}`, '#fffdf6', tron(12, 18, nguoi))
        g += mo(nguoi, net('M50 -10Q72 36 52 84M-24 -140V-70', '#fffdf6', 11) + net(`M-46 -168H46`, '#4f9fd0', 18))
        const nhay = ta > 6.9 && chop3(ta * 0.7)
        if (ta > 6.9) g += mo(nhay ? 1 : 0.2, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="17" stroke-linejoin="round"/>`)
        let t = vl(the.lo, lo) + G(Gx, Gy, goc_, TH, g)
        // Ống thổi: từ miệng mực tới cổ giọt thuỷ tinh; xong thì rút lên, gác ra sau.
        const rad_ = (goc_ * PI) / 180, cao = tron(r, 168, keo) * TH
        const co = [Gx + S(rad_) * cao, Gy - C(rad_) * cao]
        const A = tron2(tron2([mx + 2, my], [mx + 8, my + 40], dung), [mx - 40, my + 60], rut), B = tron2(co, [mx + 190, my + 130], rut)
        const d = `M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`
        if (rut < 0.99) t += net(d, '#fffdf6', 26) + net(d, '#8d8798', 16) + net(d, '#c9c4d4', 5) + cham(f(A[0]), f(A[1]), 17, '#8a5a30', 'stroke="#fffdf6" stroke-width="5"')
        ve(mo(h, t))
        // Tua đỡ ống.
        const giu = 1 - tron1((ta - 6.3) / 0.3)
        const P = tron2(A, B, 0.56)
        const gu = Math.max(0.05, giu)
        if (giu > 0.01) vuon(T[1], Mm, p, 1, gu, [P[0] + 4, P[1] + 2], { sag: 56, ra: 0 }); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (giu > 0.9 && rut < 0.3) o += cuon(P[0], P[1], Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / PI + 90, Mm, 0.9)
        if (ta > 1.1 && ta < 3.2 && S((ta - 1.0) * PI * 1.8) > 0.2) o += net(`M${f(mx + 90)} ${f(my - 46)}h56M${f(mx + 100)} ${f(my - 76)}h36`, '#fffdf6', 12)
        if (xoay) o += muiTen(`M${f(Gx - 40)} ${f(Gy - r - 40)}Q${f(Gx + 70)} ${f(Gy - r - 92)} ${f(Gx + 112)} ${f(Gy - r + 6)}M${f(Gx + 84)} ${f(Gy - r - 8)}L${f(Gx + 112)} ${f(Gy - r + 8)}L${f(Gx + 130)} ${f(Gy - r - 22)}`, '#e8740f', 16)
        if (ta > 6.6) o += chumSao([[DE_X - 170, DE_Y - 330, 36], [DE_X + 130, DE_Y - 420, 28], [DE_X - 90, DE_Y - 450, 24]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 资: đặt túi tiền xuống đất, mọc lên cửa hàng ================= */
  // 0.3–1.3 mực đem túi tiền tới bãi đất · 1.5 đặt xuống · 2.0–4.4 xu từ túi bay lên, cửa hàng mọc dần, túi xẹp bớt
  // 4.6–6.6 hai khách đi vào cửa · 6.6–hết cửa hàng mở, mực cười, túi viền đỏ nháy.
  NHAN_VAT.tui53f = vat49('Túi tiền', 230, 230, 'M-40 -168C-52 -196 -64 -214 -58 -224C-40 -232 -22 -210 0 -214C22 -210 40 -232 58 -224C64 -214 52 -196 40 -168C92 -148 118 -92 112 -48C106 -10 70 0 0 0C-70 0 -106 -10 -112 -48C-118 -92 -92 -148 -40 -168Z', '#b8863c')
  const XU_ = (X, Y, k = 1) => G(X, Y, 0, k, cham(0, 0, 28, '#ffc933', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 21, '#ffc933', 'stroke="#c98a10" stroke-width="5"') + hop(-8, -8, 8, 8, 2, '#a8700a'))
  const QX = 560, QY = 850
  CANH.资 = {
    lon: 1, dat: 950, D: 8.4,
    vai: {
      k1: { ai: 'muctinh', x: 792, y: 965, lon: 2.0, them: ['aomau nghe', 'mieng 0 cuoi 3.0 ha 4.6 cuoito'] },
      k2: { ai: 'muctinh', x: 902, y: 940, lon: 1.85, them: ['aomau cham', 'mieng 0 cuoi 3.2 ha 4.9 cuoito'] },
      muc: { ai: 'muctinh', x: 130, y: 960, lon: 3.2, them: ['mieng 0 cuoi 1.6 ha 4.6 cuoi 6.6 cuoito'] },
      tui: { ai: 'tui53f', x: 300, y: 900, lon: 0.9 },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, t = the.tui; anTay(p, 'T'); anTay(p, 'P')
      const di = kep((ta - 0.3) / 1.0), lui = tron1((ta - 1.7) / 0.5)
      toiCho(p, vai.muc.m, tron(tron(130, 236, muot(di)), 144, lui), 960)
      if ((di > 0 && di < 1) || (lui > 0 && lui < 1)) { chanChay(p, ta * 2.3, 1); p.dy -= 7 * Math.abs(S(ta * 11)) }
      const dat = tron1((ta - 1.35) / 0.35)
      const bx = ta < 1.35 ? vai.muc.m.x + p.dx * vai.muc.m.s + 172 : tron(236 + 172, 344, dat)
      const by = ta < 1.35 ? 900 - 6 * Math.abs(S(ta * 11)) : tron(900, 970, dat)
      toiCho(t, vai.tui.m, bx, by); t.dat = ta > 1.6 ? 1 : 0
      const xep = tron1((ta - 2.0) / 2.4)
      t.hien = tron(1, 0.86, xep)
      t.q += 0.16 * rung(ta, 1.68, 20, 6) + 0.05 * S(ta * 22) * (ta > 2.0 && ta < 4.3 ? 1 : 0)
      p.gx = 0.9; p.gy = ta < 2.0 ? 0.6 : ta < 4.5 ? -0.5 : 0.1
      if (ta > 6.6) p.mat = 'vui'; else if (ta > 2.1 && ta < 4.4) p.mat = 'sao'
      // Khách đi vào cửa hàng: tới ngay trước cửa rồi nhỏ dần vào trong.
      for (const [k, t0, x0, y0] of [['k1', 4.6, 792, 965], ['k2', 5.3, 902, 940]]) {
        const q = the[k], u = kep((ta - t0) / 1.0), v = tron1((ta - t0 - 1.0) / 0.45)
        toiCho(q, vai[k].m, tron(x0, QX + 62, muot(u)), tron(tron(y0, QY + 40, muot(u)), QY - 6, v))
        if ((u > 0 && u < 1) || (v > 0 && v < 1)) { chanChay(q, ta * 2.6, 1); q.dy -= 8 * Math.abs(S(ta * 12)) }
        q.hien = tron(1, 0.42, v); q.mo = 1 - tron1((ta - t0 - 1.35) / 0.2)
        q.dat = v > 0.5 ? 0 : 1
        q.gx = -0.9; q.gy = ta < 4.4 && ta > 3.0 ? -0.5 : 0
        if (ta > 4.3) q.mat = 'vui'
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), quanG = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vt = rieng(x, 'tui')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, t = the.tui
        let s = nen('#cdeafd') + may(150, 160, 0.7) + may(880, 130, 0.6)
        s += mien('M-20 800C180 720 360 790 520 760C720 720 880 790 1044 740V880H-20Z', '#a8d484')
        s += hop(-20, 820, 1044, 1044, 0, '#d9b074') + net('M-20 820H1044', '#b0884c', 11) + net('M60 1000h60M700 1006h70M900 868h50M80 870h44', '#b0884c', 10)
        sau(mo(h, s))
        // Cửa hàng mọc lên từ đất: nền, tường, mái, hiên, biển bánh.
        const b = (t0, d = 0.55) => tron1((ta - t0) / d)
        const tuong = b(2.3, 1.0), mai = nay((ta - 3.3) / 0.4), hien_ = b(3.75, 0.4), cua = b(3.0, 0.5), bien = nay((ta - 4.1) / 0.4)
        let q = ''
        if (tuong > 0.01) {
          const cao = 390 * tuong
          q += hop(QX - 200, QY - cao, QX + 200, QY, 8, '#ffe2b0', 'stroke="#fffdf6" stroke-width="10"')
          if (cua > 0.01) {
            q += hop(QX + 6, QY - 220 * cua, QX + 138, QY, 8, '#6a3f24', 'stroke="#fffdf6" stroke-width="9"')
            q += hop(QX - 168, QY - 200 * cua, QX - 36, QY - 80, 8, '#bfe6ff', 'stroke="#fffdf6" stroke-width="9"')
            if (cua > 0.9) q += [-134, -76].map((dx) => mien(`M${QX + dx - 24} ${QY - 92}C${QX + dx - 30} ${QY - 136} ${QX + dx + 30} ${QY - 136} ${QX + dx + 24} ${QY - 92}Z`, '#d9913a', 'stroke="#a8641c" stroke-width="5"')).join('')
          }
        }
        if (mai > 0.02) q += G(QX, QY - 390, 0, mai, ha('M-226 8L-168 -86L168 -86L226 8Z', '#c4553a', 9) + net('M-150 -54H150M-176 -20H176', '#a8402a', 8))
        if (bien > 0.02) q += G(QX, QY - 320, 0, bien, hop(-96, -46, 96, 46, 16, '#fffdf6', 'stroke="#8a5a30" stroke-width="8"') + mien('M-58 22C-72 -44 72 -44 58 22Z', '#e8a84c', 'stroke="#a8641c" stroke-width="7" stroke-linejoin="round"') + net('M-28 -6l8 14M-2 -10l8 14M24 -6l8 14', '#a8641c', 6))
        if (hien_ > 0.01) {
          let v = ''
          for (let i = 0; i < 8; i++) { const X = QX - 208 + i * 52; v += mien(`M${X} ${QY - 270}H${X + 52}V${f(QY - 270 + 52 * hien_)}Q${X + 26} ${f(QY - 270 + 82 * hien_)} ${X} ${f(QY - 270 + 52 * hien_)}Z`, i % 2 ? '#fffdf6' : '#2a9d8f') }
          q += v + net(`M${QX - 210} ${QY - 270}H${QX + 210}`, '#1f7a6e', 14)
        }
        quanG(mo(h, q))
        // Xu bay từ miệng túi lên chỗ đang xây.
        let xu = ''
        const [tx, ty] = x.vai.tui.m.raSan(t, [0, -200])
        for (let i = 0; i < 11; i++) {
          const u = kep((ta - 2.0 - i * 0.2) / 0.62)
          if (u <= 0 || u >= 1) continue
          const dich = [QX - 170 + ((i * 131) % 340), QY - 60 - ((i * 97) % 340)]
          xu += XU_(tron(tx, dich[0], u), tron(ty, dich[1], u) - 190 * S(PI * u), 1 - 0.45 * tron1((u - 0.75) / 0.25))
        }
        const nhay = ta > 6.6 && chop3(ta * 0.7)
        let tt = XU_(-22, -196, 0.9) + XU_(20, -204, 0.9) + net('M-46 -164Q0 -148 46 -164', '#e2402f', 17) + cham(0, -76, 50, '#ffd34d', 'stroke="#fffdf6" stroke-width="7"') + hop(-14, -90, 14, -62, 3, '#a8700a')
        if (ta > 6.6) tt += mo(nhay ? 1 : 0.2, `<path d="${x.vai.tui.m.d.than.D}" fill="none" stroke="#e2231a" stroke-width="18" stroke-linejoin="round"/>`)
        ve(mo(h, vt(t, tt) + xu))
        // Tua: cầm cổ túi, đặt xuống.
        const giu = 1 - tron1((ta - 1.7) / 0.25)
        const co = x.vai.tui.m.raSan(t, [-44, -166])
        if (giu > 0.01) vuon(T[1], Mm, p, 1, giu, co, { sag: 50, ra: 10 }); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (giu > 0.9) o += cuon(co[0], co[1], 30, Mm, 0.9)
        if (ta > 6.6) o += chumSao([[QX - 270, 420, 34], [QX + 280, 440, 30], [QX - 180, 270, 26], [QX + 170, 260, 36]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 择: dò thực đơn dài, khoanh đúng một món ================= */
  // 0.3–1.0 thực đơn thả dài xuống · 1.0–3.4 chót tua dò từ trên xuống · 3.4–4.4 dò ngược lên · 4.6–5.5 khoanh đỏ đúng một món
  // 5.8–hết món ấy to lên, mực liếm mép cười.
  const MON_Y = [330, 470, 610, 750, 890]
  const MX_ = 360
  const dia = (s) => `<ellipse cx="0" cy="30" rx="96" ry="24" fill="#e4eef8" stroke="#9fb8d0" stroke-width="6"/>` + s
  const MON = [
    // Tô mì.
    dia('') + mien('M-70 -12H70C66 26 40 40 0 40C-40 40 -66 26 -70 -12Z', '#e2502f') + mien('M-70 -12C-60 -46 60 -46 70 -12Z', '#ffd978') + net('M-50 -20q12 -16 24 0t24 0t24 0t20 -2', '#d99a20', 6) + net('M20 -26L74 -58M34 -18L86 -44', '#8a5a30', 8),
    // Cá rán.
    dia('') + mien('M-66 6C-40 -40 30 -40 56 -2L84 -28V36L56 14C30 46 -40 46 -66 6Z', '#e8a43c') + cham(-38, 0, 8, '#5a3010') + net('M-8 -18q14 22 0 44M20 -16q14 20 0 40', '#c07a18', 7),
    // Há cảo.
    dia('') + [[-46, 14], [46, 14], [0, -6]].map(([X, Y]) => `<g transform="translate(${X} ${Y})">` + mien('M-42 14C-38 -34 38 -34 42 14C20 24 -20 24 -42 14Z', '#fff0cc', 'stroke="#d9a860" stroke-width="6" stroke-linejoin="round"') + net('M-18 -14l6 10M0 -20v12M18 -14l-6 10', '#d9a860', 5) + '</g>').join(''),
    // Bánh ngọt.
    dia('') + mien('M-62 -14L56 -34V26L-62 34Z', '#f6d28a') + mien('M-62 -14L56 -34L56 -14L-62 6Z', '#ff8fae') + mien('M-62 -14L8 -44L56 -34Z', '#ffd0dc') + cham(2, -46, 13, '#e2231a'),
    // Cốc nước cam.
    dia('') + mien('M-36 -42H36L26 32H-26Z', '#dff2ff', 'stroke="#7fa8c8" stroke-width="6" stroke-linejoin="round"') + mien('M-31 -16H31L25 28H-25Z', '#ff9a2a') + net('M6 -20L30 -66', '#2a9d8f', 10),
  ]
  CANH.择 = {
    lon: 1, dat: 960, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 744, y: 690, lon: 3.3, them: ['mieng 0 cuoi 1.0 ngang 3.4 ha 4.0 ngang 5.5 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      p.gx = -0.9; p.gy = kep((dauDo(ta) - 560) / 200, -1, 1)
      p.rot += -5 * tron1((ta - 0.8) / 0.3) * (1 - tron1((ta - 5.5) / 0.3))
      if (ta > 5.8) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 5.8) * 6)) * (ta < 7.0 ? 1 : 0) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f4d9c0')
        for (let X = 90; X < 1044; X += 180) s += net(`M${X} -20V900`, '#eac6a6', 40)
        s += hop(-20, 955, 1044, 1044, 0, '#a86a42') + net('M-20 955H1044', '#804a28', 11)
        // Ghế đẩu cao cho khách.
        s += net('M690 708L660 958M798 708L828 958', '#8a5a30', 26) + net('M674 850H814', '#8a5a30', 18) + hop(642, 686, 846, 722, 14, '#c98a4a', 'stroke="#fffdf6" stroke-width="7"')
        sau(mo(h, s))
        const tha = tron1((ta - 0.25) / 0.6)
        const day = tron(420, 962, tha)
        let m = net('M150 70H570', '#8a5a30', 24) + cham(150, 70, 18, '#8a5a30') + cham(570, 70, 18, '#8a5a30')
        m += hop(176, 74, 544, day, 6, '#fffaf0', 'stroke="#c9a26a" stroke-width="10"') + hop(196, 92, 524, 96, 2, '#c9a26a')
        // Đầu thực đơn: nĩa và thìa.
        m += net('M310 118V222M294 118V150Q310 168 326 150V118', '#8a5a30', 13) + `<ellipse cx="410" cy="142" rx="22" ry="30" fill="#8a5a30"/>` + net('M410 160V222', '#8a5a30', 15)
        const khoanh = tron1((ta - 4.6) / 0.85), chon = ta > 5.6
        const dn = dauDo(ta)
        MON_Y.forEach((Y, i) => {
          if (Y + 55 > day) return
          const toi_ = ta > 1.0 && ta < 4.4 && Math.abs(dn - Y) < 70
          if (toi_ || (chon && i === 2)) m += hop(188, Y - 66, 532, Y + 66, 18, chon ? '#ffe9a8' : '#ffe27a')
          const to = chon && i === 2 ? 1.14 + 0.06 * S((ta - 5.6) * 7) : toi_ ? 1.08 : 0.92
          m += G(MX_ - 50, Y, 0, to, MON[i])
          m += [0, 1, 2].map((j) => cham(478 + j * 22, Y + 18, 7, '#c9a26a')).join('')
        })
        // Cuộn giấy dưới chân.
        m += hop(160, day - 6, 560, day + 26, 16, '#f2dfb8', 'stroke="#c9a26a" stroke-width="7"')
        if (khoanh > 0.01) {
          const n = Math.ceil(46 * khoanh), Y = MON_Y[2]
          let d = ''
          for (let i = 0; i <= n; i++) { const a = -0.2 + ((i / 46) * PI * 2.12), rx = 160 + 6 * S(a * 2), ry = 68 + 3 * C(a * 3) + i * 0.1; d += `${i ? 'L' : 'M'}${f(352 + rx * C(a))} ${f(Y + ry * S(a))}` }
          const nhay = ta > 5.6 && chop3(ta * 0.7)
          m += net(d, '#fffdf6', 26) + net(d, nhay ? '#ff1f10' : '#d9231a', 15)
        }
        ve(mo(h, m))
        // Một chót tua dò: xuống, quay lại, rồi khoanh.
        const ra = tron1((ta - 0.8) / 0.3) * (1 - tron1((ta - 5.6) / 0.3))
        const a = -0.2 + khoanh * PI * 2.12
        const vong = tron1((ta - 4.4) / 0.2)
        const chot_ = tron2([540, dn + 12], [352 + 166 * C(a), MON_Y[2] + 72 * S(a)], vong)
        vuon(T[0], Mm, p, -1, ra, chot_, { sag: 48, ra: 10 })
        thaTua(T[1], Mm, p, 1)
        let o = ''
        if (chon) o += chumSao([[610, 500, 34], [130, 560, 30], [600, 700, 24]], ta, tron1((ta - 5.6) / 0.3), '#f2a81a')
        if (ta > 6.0) { const [mx, my] = Mm.raSan(p, [0, -37]); o += G(mx + 10, my + 6, -18 + 14 * S(ta * 9), 1, mien('M-15 -2C-18 34 16 36 15 -2Z', '#ff7d92', 'stroke="#fffdf6" stroke-width="5"')) }
        if (ta > 5.9) o += G(880, 170, 0, nay((ta - 5.9) / 0.35), cham(0, 0, 108, '#fffdf6', 'stroke="#3b3540" stroke-width="9"') + G(0, 6, 0, 0.92, MON[2])) + cham(836, 298, 17, '#fffdf6', 'stroke="#3b3540" stroke-width="7"')
        o_(mo(h, o))
      }
    },
  }
  /** Cao độ chót tua đang dò trên thực đơn. */
  function dauDo(ta) { return moc(ta, [[0, 330], [1.3, 330], [1.6, 470], [1.85, 470], [2.15, 610], [2.4, 610], [2.7, 750], [2.95, 750], [3.25, 870], [3.5, 870], [3.95, 470], [4.15, 470], [4.45, 610], [9, 610]]) }

  /* ================= 案: hiện trường cái bánh biến mất ================= */
  // 0.3–1.2 bàn trống trong dây vàng, mực thám tử ngoài dây · 1.2–2.6 nâng dây, chui vào · 2.8–4.4 soi kính lúp quanh nét phấn
  // 4.6–hết nét phấn nháy đỏ, bóng nghĩ hiện cái bánh và dấu "?".
  NHAN_VAT.ban53f = vat49('Bàn', 600, 340, 'M-250 -340L250 -340L300 -150L300 -116L258 -116L258 0L214 0L214 -116L-214 -116L-214 0L-258 0L-258 -116L-300 -116L-300 -150Z', '#6a4430')
  const BX_ = 620, BY_ = 915
  CANH.案 = {
    lon: 1, dat: 975, D: 8.4,
    vai: { ban: { ai: 'ban53f', x: BX_, y: BY_ }, muc: { ai: 'muctinh', x: 150, y: 992, lon: 3.2, them: ['mieng 0 ngang 1.5 cuoi 2.6 ngang 3.0 ha 4.0 ngang 6.2 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.ban.dat = 1
      const nhay_ = kep((ta - 1.6) / 1.0)
      toiCho(p, vai.muc.m, tron(150, 250, muot(nhay_)), tron(992, 962, nhay_) - 230 * S(PI * nhay_))
      p.q += 0.14 * xung(ta, 1.3, 1.7) + 0.14 * rung(ta, 2.62, 20, 6)
      p.gx = 0.9; p.gy = ta < 1.2 ? -0.2 : ta < 2.8 ? 0.6 : -0.1
      if (ta > 2.9 && ta < 4.6) p.rot += 7 + 3 * S(ta * 3)
      else if (ta >= 4.6) { p.gy = -0.8; p.mat = ta > 6.2 ? null : 'hoang' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), sauMuc = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], o_ = lop(x)
      // Dây khi mực còn ở ngoài nằm sau lưng mực.
      x.vai.muc.m.g.before(sauMuc)
      const vb = rieng(x, 'ban')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#b9c4d8')
        s += hop(700, 90, 940, 370, 12, '#3d4a78', 'stroke="#fffdf6" stroke-width="16"') + net('M820 96V364M706 230H934', '#fffdf6', 10) + cham(760, 160, 24, '#ffe9a0') + ngoiSao(880, 150, 12, '#fff6c0') + ngoiSao(870, 300, 10, '#fff6c0')
        s += hop(-20, 760, 1044, 1044, 0, '#c9a98a') + net('M-20 760H1044', '#a38464', 11)
        sau(mo(h, s))
        // Mặt bàn: đĩa trống, vụn bánh, nét phấn hình cái bánh đã mất.
        const nhay = ta > 4.6 && chop3(ta * 0.7)
        let b = mien('M-236 -328L236 -328L280 -160L-280 -160Z', '#8a5a3c', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"') + net('M-290 -134H290', '#4a2e20', 9)
        // Nét phấn: bánh hai tầng, một cây nến, nằm trọn trên mặt bàn.
        const phan = 'M-112 -186L-112 -240Q-112 -254 -74 -258L-74 -292Q-74 -304 0 -304Q74 -304 74 -292L74 -258Q112 -254 112 -240L112 -186Q112 -168 0 -168Q-112 -168 -112 -186ZM-74 -258Q0 -244 74 -258M-112 -214q19 18 37 0t37 0t38 0t37 0t38 0t37 0M0 -304V-318'
        const mauPhan = ta > 4.6 ? (nhay ? '#ff3a26' : '#ff9a8a') : '#fffdf6'
        if (ta > 4.6) b += net(phan, '#fffdf6', 19)
        b += net(phan, mauPhan, ta > 4.6 ? 12 : 9)
        // Vụn bánh: miếng to, thấy rõ.
        for (const [X, Y, k, g] of [[-190, -200, 1.2, 10], [-160, -172, 0.8, 70], [160, -190, 1.3, -30], [196, -226, 0.7, 40], [20, -200, 1.0, 20], [-40, -186, 0.7, -50], [130, -168, 0.8, 5], [-206, -262, 0.6, 30]]) b += G(X, Y, g, k, mien('M-16 6L-8 -12L8 -10L18 4L4 12Z', '#f2b552', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + cham(2, -2, 4, '#e2486a'))
        ve(mo(h, vb(the.ban, b)))
        // Dây vàng trên hai cọc: mực nhảy qua mà vào hiện trường.
        const Y0 = 912
        const trong = ta >= 2.1
        const [mx] = Mm.raSan(p, [0, 0])
        const day = `M46 ${Y0}Q512 ${f(Y0 + 40 + 16 * rung(ta, 2.6, 18, 5))} 978 ${Y0}`
        let d = ''
        for (const X of [46, 978]) d += net(`M${X} ${Y0 - 16}V990`, '#fffdf6', 34) + net(`M${X} ${Y0 - 16}V990`, '#6d6872', 22) + `<ellipse cx="${X}" cy="990" rx="34" ry="11" fill="#4a4650"/>` + cham(X, Y0 - 16, 17, '#e2402f', 'stroke="#fffdf6" stroke-width="5"')
        d += net(day, '#fffdf6', 50) + net(day, '#ffd21f', 40) + `<path d="${day}" fill="none" stroke="#2b2833" stroke-width="40" stroke-dasharray="20 52"/>`
        sua1(sauMuc, trong ? '' : mo(h, d))
        // Tua cầm kính lúp.
        const cam = tron1((ta - 2.85) / 0.35)
        const lupX = tron(470, 690, muot(kep((ta - 3.2) / 1.2))) - 130 * tron1((ta - 4.4) / 0.4), lupY = 660 + 26 * S((ta - 3.2) * 3.4) - 20 * tron1((ta - 4.4) / 0.4)
        const can = [lupX - 74, lupY + 92]
        thaTua(T[0], Mm, p, -1); vuon(T[1], Mm, p, 1, cam, can, { sag: 60, ra: 10 })
        let o = trong ? d : ''
        if (cam > 0.5) {
          o += net(`M${f(can[0])} ${f(can[1])}L${f(lupX - 40)} ${f(lupY + 50)}`, '#fffdf6', 36) + net(`M${f(can[0])} ${f(can[1])}L${f(lupX - 40)} ${f(lupY + 50)}`, '#8a5a30', 24)
          o += cham(f(lupX), f(lupY), 66, 'rgba(190,230,255,0.4)', 'stroke="#fffdf6" stroke-width="26"') + cham(f(lupX), f(lupY), 66, 'none', 'stroke="#3b3540" stroke-width="15"') + net(`M${f(lupX - 40)} ${f(lupY - 14)}Q${f(lupX - 30)} ${f(lupY - 40)} ${f(lupX - 6)} ${f(lupY - 44)}`, '#fffdf6', 9) + cuon(tron(can[0], lupX - 40, 0.3), tron(can[1], lupY + 50, 0.3), 52, Mm, 0.85)
        }
        // Mũ thám tử.
        const mu = `<path d="M-30 -92C-30 -122 30 -122 30 -92Z" fill="#a8743c" stroke="#fffdf6" stroke-width="2.2" stroke-linejoin="round"/><path d="M-30 -92Q-48 -90 -44 -82Q-30 -86 -24 -90ZM30 -92Q48 -90 44 -82Q30 -86 24 -90Z" fill="#8a5a2a" stroke="#fffdf6" stroke-width="1.8" stroke-linejoin="round"/>` + net('M-28 -95Q0 -100 28 -95', '#5a3418', 4.5) + net('M-12 -112V-97M12 -112V-97', '#8a5a2a', 2.2) + cham(0, -117, 4.4, '#8a5a2a')
        o += theo(Mm, p, mu)
        const bn = nay((ta - 4.9) / 0.4)
        if (bn > 0.02) {
          const banh = hop(-112, -2, 40, 70, 10, '#f6d28a', 'stroke="#c98a3a" stroke-width="7"') + mien('M-112 8Q-93 40 -74 12T-36 12T2 12T40 8V0H-112Z', '#ff8fae') + hop(-86, -50, 14, 0, 8, '#f6d28a', 'stroke="#c98a3a" stroke-width="7"') + mien('M-86 -42Q-68 -18 -52 -40T-20 -40T14 -42V-50H-86Z', '#ff8fae') + hop(-42, -82, -30, -52, 3, '#4f9be8') + mien('M-36 -106C-20 -86 -28 -82 -36 -82C-44 -82 -52 -86 -36 -106Z', '#ffb31a')
          const hoi = net('M70 -36C70 -82 136 -82 136 -38C136 -10 104 -14 104 14', '#d9342b', 20) + cham(104, 50, 14, '#d9342b')
          o += bongNghi(330, 260, 380, 240, bn, banh + hoi, [-70, 230])
        }
        o_(mo(h, o))
      }
    },
  }
}
