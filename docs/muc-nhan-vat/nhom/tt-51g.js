/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 7: 甚 较 稍 特 如 似 然 因 由 为. Hàm nhỏ ở đầu chép từ tt-51h.js. */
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

  /** Bong bóng chữ ngắn: tâm (x, y), đuôi chỉ về phía (dx, dy). */
  const chu = (s, co, mau = M.muc) => `<text x="0" y="2" text-anchor="middle" dominant-baseline="central" font-size="${co}" font-weight="800" font-family="system-ui, sans-serif" fill="${mau}">${s}</text>`
  const dauHoi = (x, y, k, mau = '#d9342b') => G(x, y, 0, k, net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', '#fffdf6', 34) + net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', mau, 20) + cham(0, 50, 15, mau, 'stroke="#fffdf6" stroke-width="6"'))

  /* ================= 甚: nóng tới mức trứng chín xèo xèo ngay trên mặt đường ================= */
  // 0.3–1.2 nắng gắt, mực lè lưỡi · 1.2–1.9 giơ quả trứng · 1.9–2.3 đập xuống đường · 2.4 xèo xèo, chín ngay
  // 2.6 nhiệt kế vọt kịch đỉnh, nháy đỏ · 3.0–hết mực tròn mắt.
  NHAN_VAT.nhiet51g = vat49('Nhiệt kế', 130, 520, 'M-34 -500C-34 -526 34 -526 34 -500L34 -112C66 -96 70 -36 36 -12C16 4 -16 4 -36 -12C-70 -36 -66 -96 -34 -112Z', '#f4f8fb')
  const DAT_GA = 940
  CANH.甚 = {
    lon: 1, dat: DAT_GA, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 210, y: DAT_GA, lon: 3.4, them: ['mieng 0 ha 1.2 cuoi 2.4 ha'] }, nhiet: { ai: 'nhiet51g', x: 920, y: 930 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.nhiet.dat = 0
      const tho = ta < 1.2 || ta > 3.2 ? 1 : 0
      p.q += 0.05 * S(ta * 13) * tho + 0.06 * (ta < 1.2 ? 1 : 0) - 0.09 * xung(ta, 1.7, 2.0) + 0.1 * xung(ta, 2.0, 2.3)
      if (ta < 1.2) { p.mat = 'buon'; p.rot += 5 * S(ta * 2.6) } else if (ta < 2.3) { p.gx = 0.9; p.gy = ta < 1.9 ? -0.4 : 0.8 } else if (ta < 4.4) { p.gx = 0.9; p.gy = 0.8; p.mat = 'hoang' } else { p.mat = 'do'; p.rot += 4 * S(ta * 2.2) }
      p.dy -= 20 * xung(ta, 2.45, 2.8)
      the.nhiet.q += 0.06 * rung(ta, 3.2, 26, 6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), trung = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vn = rieng(x, 'nhiet')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#ffd59a')
        // Mặt trời gắt: tia toả hết khung.
        const SX = 620, SY = 180
        s += Array.from({ length: 14 }, (_, i) => { const a = (i * PI) / 7 + ta * 0.08, b = a + 0.16; return mien(`M${SX} ${SY}L${f(SX + 1500 * C(a))} ${f(SY + 1500 * S(a))}L${f(SX + 1500 * C(b))} ${f(SY + 1500 * S(b))}Z`, '#ffe3ae') }).join('')
        s += cham(SX, SY, f(112 + 8 * S(ta * 5)), '#ff9a2a', 'stroke="#ffe27a" stroke-width="26"') + mat2(SX, SY - 12, 38, 17, { gy: 0.8, kieu: 'tron' }) + net(`M${SX - 52} ${SY - 52}l34 14M${SX + 52} ${SY - 52}l-34 14`, '#8a3a0a', 11) + net(`M${SX - 32} ${SY + 46}Q${SX} ${SY + 24} ${SX + 32} ${SY + 46}`, '#8a3a0a', 11)
        // Đường nhựa, hơi nóng bốc.
        s += hop(-20, 660, 1044, 1044, 0, '#6d6972') + net('M-20 660H1044', '#4a4650', 14) + [20, 280, 540, 800].map((X) => hop(X, 696, X + 130, 718, 8, '#fdf3d0')).join('')
        for (let i = 0; i < 6; i++) { const X = 90 + i * 172, w = (ta * 0.55 + i * 0.37) % 1; s += mo(S(PI * w), net(`M${X} ${f(650 - w * 150)}q-26 -30 0 -60t0 -60`, '#fff6e0', 14)) }
        sau(mo(h, s))
        // Nhiệt kế: cột đỏ vọt kịch đỉnh.
        const dang = tron1((ta - 0.4) / 0.8) * 0.45 + tron1((ta - 2.55) / 0.6) * 0.55, nong = ta > 3.1
        const cao = tron(-140, -492, dang)
        let n = cham(0, -58, 36, '#e2231a') + hop(-15, cao, 15, -60, 14, '#e2231a') + [-430, -370, -310, -250, -190].map((Y) => net(`M16 ${Y}h16`, '#6d6872', 7)).join('')
        if (nong) n += mo(chop3(ta * 0.7) ? 1 : 0.2, `<path d="M-34 -500C-34 -526 34 -526 34 -500L34 -112C66 -96 70 -36 36 -12C16 4 -16 4 -36 -12C-70 -36 -66 -96 -34 -112Z" fill="none" stroke="#e2231a" stroke-width="18" stroke-linejoin="round"/>`)
        ve(mo(h, vn(the.nhiet, n)))
        // Quả trứng: cầm, đập xuống, thành trứng ốp chín ngay.
        const [X0] = Mm.raSan(p, [0, 0])
        const cam = tron1((ta - 1.2) / 0.35), nem = kep((ta - 1.95) / 0.4), vo = ta >= 2.35
        const tayC = [X0 + 196, 650 - 60 * xung(ta, 1.6, 1.95)]
        let t = ''
        const trungSong = (X, Y, g) => G(X, Y, g, 1, `<path d="M0 -58C30 -58 46 -14 46 8C46 38 26 52 0 52C-26 52 -46 38 -46 8C-46 -14 -30 -58 0 -58Z" fill="#fff6e0" stroke="#fffdf6" stroke-width="7"/><path d="M0 -58C30 -58 46 -14 46 8C46 38 26 52 0 52C-26 52 -46 38 -46 8C-46 -14 -30 -58 0 -58Z" fill="#f6dcae" stroke="#c9a268" stroke-width="5"/>` + cham(-16, -20, 9, '#fffdf6'))
        const RX = 590, RY = 880
        if (!vo) {
          if (ta > 0.01) {
            const X = nem > 0 ? tron(tayC[0], RX, nem) : tron(540, tayC[0], cam), Y = nem > 0 ? tron(tayC[1], RY - 20, nem * nem) : tron(890, tayC[1] - 44, cam) - 60 * S(PI * cam)
            t += trungSong(X, Y, nem * 200)
          }
        } else {
          const k = nay((ta - 2.35) / 0.35), chin = tron1((ta - 2.6) / 0.6)
          let e = `<path d="M-200 0C-210 -46 -140 -40 -110 -62C-60 -96 0 -60 50 -74C110 -92 150 -48 190 -36C230 -10 180 34 130 34C100 72 20 56 -30 64C-100 76 -130 40 -170 36C-200 30 -196 18 -200 0Z" fill="${pha('#f3ead0', '#fffdf6', chin)}" stroke="${pha('#e8d9a8', '#c4792c', chin)}" stroke-width="14" stroke-linejoin="round"/>`
          e += `<ellipse cx="0" cy="-16" rx="92" ry="60" fill="#ffb81f" stroke="#fffdf6" stroke-width="7"/>` + mat2(0, -30, 34, 17, { gy: 0.5, kieu: ta > 4.6 && ta < 5.0 ? 'nham' : 'tron' }) + net('M-22 16q11 -12 22 0t22 0', '#8a3a0a', 8)
          t += G(RX, RY, 0, 0.92 * k, e)
          // Xèo xèo: bọt nổ quanh mép, khói bốc.
          for (let i = 0; i < 9; i++) { const w = (ta * 2.2 + i * 0.29) % 1, X = RX - 180 + i * 45, Y = RY + 40 - (i % 3) * 16; t += mo(1 - w, cham(X, Y, f(6 + 16 * w), 'none', 'stroke="#fffdf6" stroke-width="7"')) }
          for (let i = 0; i < 3; i++) { const w = (ta * 0.9 + i / 3) % 1; t += mo(S(PI * w), net(`M${RX - 90 + i * 90} ${f(790 - w * 120)}q-22 -26 0 -52t0 -52`, '#fffdf6', 17)) }
          if (ta < 4.2) t += net(`M${RX - 222} 850l-46 -26M${RX - 228} 900h-52M${RX + 224} 846l46 -26M${RX + 230} 896h46`, '#ffd34d', 17)
        }
        trung(mo(h, t))
        // Tua phải giơ trứng rồi quăng.
        const rut = tron1((ta - 2.15) / 0.35)
        if (cam * (1 - rut) > 0.01) chuyen(T[1], Mm, p, 1, cam * (1 - rut), [X0 + 170, 830], [tayC[0] - 14, tayC[1]]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        // Lưỡi thè, mồ hôi.
        const luoi = ta < 1.15 || (ta > 3.3)
        const [mx, my] = Mm.raSan(p, [0, -37])
        if (luoi) o += G(mx, my + 4, 6 * S(ta * 13), 1, mien(`M-20 0C-22 ${f(44 + 6 * S(ta * 13))} 22 ${f(44 + 6 * S(ta * 13))} 20 0Z`, '#ff7d92', 'stroke="#fffdf6" stroke-width="5"') + net('M0 4V28', '#d94f6a', 6))
        for (const [dx, dy, w0] of [[-44, -76, 0], [46, -66, 0.5]]) { const w = (ta * 0.9 + w0) % 1, [a, b] = Mm.raSan(p, [dx, dy]); o += giot(a + (dx < 0 ? -16 : 16), b + w * 90, 1.4 * S(PI * Math.min(1, w * 1.2) * 0.9 + 0.2), '#4aa3df') }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 较: đĩa bên phải chỉ trĩu hơn một chút ================= */
  // 0.4–1.2 dưa trái nhảy lên đĩa · 1.5–2.3 dưa phải nhảy lên · 3.0 cân đứng yên, hơi lệch · 3.2–hết dưa phải nháy đỏ, vạch so mức.
  NHAN_VAT.can51g = vat49('Trụ cân', 300, 590, 'M-150 0L-140 -50L-40 -70L-22 -560C-22 -590 22 -590 22 -560L40 -70L140 -50L150 0Z', '#b7802f')
  NHAN_VAT.dua51g = vat49('Dưa hấu nhỏ', 200, 200, hinhTron(0, -100, 100), '#3f9a4a')
  NHAN_VAT.duato51g = vat49('Dưa hấu to', 228, 228, hinhTron(0, -114, 114), '#3f9a4a')
  const TR_X = 620, TR_Y = 380, TAY_C = 244, DAY_D = 290
  const theCan = (ta) => moc(ta, [[0, 0], [1.1, 0], [1.3, -13], [1.5, -10], [2.2, -10], [2.4, 11], [2.65, 2], [2.85, 8], [3.05, 5.6], [9, 5.6]])
  CANH.较 = {
    lon: 1, dat: 970, D: 7.6,
    vai: { can: { ai: 'can51g', x: TR_X, y: 970 }, muc: { ai: 'muctinh', x: 145, y: 970, lon: 3.1, them: ['mieng 0 cuoi 2.3 ha 3.3 cuoi 4.6 cuoito'] }, a: { ai: 'dua51g', x: 330, y: 970 }, b: { ai: 'duato51g', x: 900, y: 970 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.can.dat = 0
      p.gx = 0.9; p.gy = ta < 1.2 ? -0.2 : ta < 2.3 ? -0.5 : -0.6
      if (ta > 4.6) { p.mat = 'vui'; p.dy += 8 * Math.abs(S(ta * 4.5)) }
      p.rot += 6 * tron1((ta - 3.3) / 0.4)
      const g = (theCan(ta) * PI) / 180
      for (const [k, b, t0, r] of [['a', -1, 0.45, 100], ['b', 1, 1.55, 114]]) {
        const q = the[k], u = kep((ta - t0) / 0.7), dx = TR_X + b * TAY_C * C(g), dy = TR_Y + b * TAY_C * S(g) + DAY_D - 6
        const x0 = b < 0 ? 330 : 900
        q.dat = u > 0.05 ? 0 : 1
        toiCho(q, vai[k].m, tron(x0, dx, u), u < 1 ? tron(970, dy, u) - 260 * S(PI * u) : dy)
        q.q += 0.14 * rung(ta, t0 + 0.72, 22, 7)
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), can = el(x.truoc, 'g'), mat_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.can.m.g.after(can)
      const vc = rieng(x, 'can'), va = rieng(x, 'a'), vb = rieng(x, 'b')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fdf0d8') + hop(-20, 940, 1044, 1044, 0, '#c9a474') + net('M-20 940H1044', '#a37f50', 11)
        sau(mo(h, s))
        // Đòn cân, dây treo, đĩa.
        const g = theCan(ta), a = (g * PI) / 180
        const dau = [-1, 1].map((b) => [TR_X + b * TAY_C * C(a), TR_Y + b * TAY_C * S(a)])
        let c = ''
        dau.forEach(([X, Y]) => { const d = `M${f(X)} ${f(Y)}L${f(X - 112)} ${f(Y + DAY_D - 14)}M${f(X)} ${f(Y)}L${f(X + 112)} ${f(Y + DAY_D - 14)}`; c += net(d, '#fffdf6', 16) + net(d, '#8a5a1a', 8) })
        c += net(`M${f(dau[0][0])} ${f(dau[0][1])}L${f(dau[1][0])} ${f(dau[1][1])}`, '#fffdf6', 38) + net(`M${f(dau[0][0])} ${f(dau[0][1])}L${f(dau[1][0])} ${f(dau[1][1])}`, '#d29a3a', 26) + cham(TR_X, TR_Y, 30, '#f2c94c', 'stroke="#fffdf6" stroke-width="8"')
        dau.forEach(([X, Y]) => { c += cham(f(X), f(Y), 13, '#f2c94c', 'stroke="#fffdf6" stroke-width="6"') + ha(`M${f(X - 128)} ${f(Y + DAY_D - 16)}H${f(X + 128)}C${f(X + 112)} ${f(Y + DAY_D + 34)} ${f(X - 112)} ${f(Y + DAY_D + 34)} ${f(X - 128)} ${f(Y + DAY_D - 16)}Z`, '#d29a3a', 7) })
        sua1(can, mo(h, c))
        // Vỏ dưa: sọc, mắt, miệng.
        const nhay = ta > 3.2 && chop3(ta * 0.7)
        const soc = (r) => [-0.66, -0.22, 0.22, 0.66].map((k) => net(`M${f(k * r * 0.5)} ${f(-r - r * Math.sqrt(1 - k * k * 0.3) * 0.94)}Q${f(k * r * 1.5)} ${-r} ${f(k * r * 0.5)} ${f(-r + r * Math.sqrt(1 - k * k * 0.3) * 0.94)}`, '#23662f', r * 0.13)).join('')
        const mat = (r, lon) => `<ellipse cx="0" cy="${f(-r * 0.96)}" rx="${f(r * 0.66)}" ry="${f(r * 0.46)}" fill="#8fd06a"/>` + mat2(0, -r * 1.08, r * 0.27, r * 0.15, { gx: lon ? -0.6 : 0.6, gy: ta < 2.3 ? -0.4 : 0.2, kieu: lon && ta > 3.2 ? 'vui' : chop(ta, lon ? 0.4 : 1.3) }) + net(`M${f(-r * 0.16)} ${f(-r * 0.82)}Q0 ${f(-r * 0.66)} ${f(r * 0.16)} ${f(-r * 0.82)}`, M.muc, 8) + net(`M0 ${f(-2 * r)}q4 -24 26 -28`, '#6b4a1a', 13)
        let d = va(the.a, soc(100) + mat(100, false)) + vb(the.b, soc(114) + mat(114, true))
        if (ta > 3.2) d += vb(the.b, mo(nhay ? 1 : 0.25, cham(0, -114, 118, 'none', 'stroke="#e2231a" stroke-width="20"')))
        mat_(mo(h, d + vc(the.can, '')))
        thaTua(T[0], Mm, p, -1)
        const chi = tron1((ta - 3.3) / 0.35)
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, Mm.raSan(p, [62, -34]), Mm.raSan(p, [66, -66])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        // Vạch mức đĩa trái kéo sang bên phải: đĩa phải thấp hơn một chút.
        const so_ = tron1((ta - 3.2) / 0.3)
        if (so_ > 0.01) {
          const yT = dau[0][1] + DAY_D + 30, yP = dau[1][1] + DAY_D + 30, x1 = tron(dau[0][0] + 140, dau[1][0] + 134, so_)
          o += mo(so_, net(`M${f(dau[0][0] - 120)} ${f(yT)}H${f(x1)}`, '#fffdf6', 18) + net(`M${f(dau[0][0] - 120)} ${f(yT)}H${f(x1)}`, '#e2231a', 10))
          const Xm = dau[1][0], d2 = `M${f(Xm - 120)} ${f(yP)}H${f(Xm + 134)}M${f(Xm)} ${f(yT + 4)}V${f(yP - 4)}M${f(Xm - 16)} ${f(yP - 22)}L${f(Xm)} ${f(yP - 4)}L${f(Xm + 16)} ${f(yP - 22)}`
          o += mo(so_, net(d2, '#fffdf6', 18) + net(d2, chop3(ta * 0.7) ? '#e2231a' : '#ff6a5a', 10))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 稍: cái ghế nhích đúng một chút xíu ================= */
  // 0.3–1.2 mực tới bên ghế · 1.5–2.3 đẩy nhẹ, ghế nhích một tí · 2.6 hai vạch đỏ sát nhau · 3.0 kính lúp phóng to khe · 4.4–hết gật đầu vừa ý.
  NHAN_VAT.ghe51g = vat49('Ghế gỗ', 240, 420, 'M-120 0L-120 -400C-120 -416 -108 -420 -96 -420L96 -420C108 -420 120 -416 120 -400L120 0L76 0L76 -140L-76 -140L-76 0Z', '#c98a4a')
  const GH_X = 560, GH_Y = 930, NHICH = 40
  CANH.稍 = {
    lon: 1, dat: GH_Y, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 904, y: GH_Y, lon: 3.2, them: ['mieng 0 cuoi 1.4 ngang 2.6 cuoi 4.4 cuoito'] }, ghe: { ai: 'ghe51g', x: GH_X, y: GH_Y } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ghe; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      const toi_ = tron1((ta - 0.4) / 0.8), day_ = tron1((ta - 1.6) / 0.7), ve = tron1((ta - 2.45) / 0.45)
      const X = tron(tron(904, 830, toi_) - NHICH * day_, 866, ve)
      toiCho(p, vai.muc.m, X, GH_Y)
      if ((toi_ > 0 && toi_ < 1) || (ve > 0 && ve < 1)) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 11)) }
      toiCho(q, vai.ghe.m, GH_X - NHICH * day_, GH_Y)
      q.rot += 0.8 * S(ta * 40) * (ta > 1.6 && ta < 2.3 ? 1 : 0)
      if (ta < 2.6) { p.gx = -0.9; p.gy = 0.3 } else if (ta < 4.4) { p.gx = -0.9; p.gy = ta < 3.2 ? 0.8 : -0.6 } else { p.mat = 'vui'; p.q += 0.09 * Math.max(0, S((ta - 4.4) * 7)) * (ta < 6.2 ? 1 : 0) }
      p.q += 0.06 * xung(ta, 1.5, 2.3)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vg = rieng(x, 'ghe')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ghe
        const moi = ta > 2.6
        let s = nen('#dcefe4') + hop(-20, GH_Y - 30, 1044, 1044, 0, '#c9a474') + net(`M-20 ${GH_Y - 30}H1044`, '#a37f50', 11)
        // Bóng chỗ cũ của ghế.
        if (ta > 1.7) s += mo(tron1((ta - 1.7) / 0.3), `<path transform="translate(${GH_X} ${GH_Y})" d="M-120 0L-120 -420L120 -420L120 0L76 0L76 -140L-76 -140L-76 0Z" fill="#a9c9b8"/>`)
        sau(mo(h, s))
        let c = hop(-92, -392, 92, -250, 16, '#e0a766') + hop(-134, -168, 134, -130, 12, '#a86a32', 'stroke="#fffdf6" stroke-width="7"')
        c += mat2(0, -340, 36, 19, { gx: 0.8, gy: ta > 3 ? -0.3 : 0.2, kieu: ta > 1.6 && ta < 2.3 ? 'nham' : ta > 4.6 ? 'vui' : chop(ta, 0.9) }) + net(ta > 1.6 && ta < 2.3 ? 'M-20 -288q10 -10 20 0t20 0' : 'M-24 -296Q0 -276 24 -296', M.muc, 9)
        ve(mo(h, vg(q, c)))
        // Tua đẩy nhẹ vào lưng ghế.
        const day2 = tron1((ta - 1.25) / 0.3) * (1 - tron1((ta - 2.4) / 0.3))
        const [gx, gy] = x.vai.ghe.m.raSan(q, [120, -215])
        if (day2 > 0.01) chuyen(T[0], Mm, p, -1, day2, [gx + 34, 900], [gx + 8, gy + 30]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.6 && ta < 2.3) o += net(`M${GH_X - 190} 700h-60M${GH_X - 184} 760h-44M${GH_X - 196} 820h-56`, '#6d8a7a', 14)
        // Hai vạch đỏ sát nhau: mép cũ và mép mới của ghế, cùng thước nhỏ.
        const ro = tron1((ta - 2.6) / 0.3)
        if (ro > 0.01) {
          const x0 = GH_X + 120, x1 = GH_X + 120 - NHICH, nhay = chop3(ta * 0.7) ? '#e2231a' : '#ff6a5a'
          let v = hop(x1 - 76, 944, x0 + 76, 990, 6, '#ffd34d', 'stroke="#fffdf6" stroke-width="6"')
          for (let i = -7; i <= 11; i++) v += net(`M${f(x1 + i * 10)} 946v${i % 5 ? 12 : 22}`, '#7a5a1a', 4)
          v += net(`M${x0} 690V986M${x1} 690V986`, '#fffdf6', 17) + net(`M${x0} 690V986M${x1} 690V986`, nhay, 9)
          o += mo(ro, v)
        }
        // Kính lúp phóng to khe hở.
        const lup = nay((ta - 3.0) / 0.4)
        if (lup > 0.02) {
          const CX = 750, CY = 250, nhay = chop3(ta * 0.7) ? '#e2231a' : '#ff6a5a'
          let k = net(`M${GH_X + 102} 700L${CX - 20} ${CY + 180}`, '#8d8798', 8)
          let r = cham(0, 0, 186, '#fffdf6') + hop(-150, -84, -46, 40, 4, '#c98a4a') + hop(-150, 50, 150, 112, 6, '#ffd34d')
          for (let i = -6; i <= 6; i++) r += net(`M${i * 23} 52v${i % 3 ? 16 : 30}`, '#7a5a1a', 6)
          r += net('M-46 -130V50M46 -130V50', nhay, 16) + net('M-118 -112H-58M-76 -130L-56 -112L-76 -94M118 -112H58M76 -130L56 -112L76 -94', nhay, 13)
          k += G(CX, CY, 0, lup, r + cham(0, 0, 186, 'none', 'stroke="#3b3540" stroke-width="26"') + net('M132 132L196 196', '#3b3540', 46))
          o += k
        }
        if (ta > 4.6) o += chumSao([[900, 430, 34], [700, 390, 28]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 特: giữa hàng cánh cụt giống hệt, một con đặc biệt ================= */
  // 0.3–2.2 cả hàng lắc lư y nhau · 2.2–2.9 con giữa khoác áo hoa, đeo kính râm · 3.0–hết nháy đỏ, mấy con kia quay nhìn.
  const CUT = 'M0 -320C62 -320 84 -270 82 -222C98 -176 96 -62 62 -22C42 2 -42 2 -62 -22C-96 -62 -98 -176 -82 -222C-84 -270 -62 -320 0 -320Z'
  NHAN_VAT.canhcut51g = vat49('Chim cánh cụt', 180, 320, CUT, '#2b2833')
  const HANG_CC = [126, 318, 512, 706, 898]
  CANH.特 = {
    lon: 1, dat: 860, D: 7.6,
    vai: Object.fromEntries(HANG_CC.map((X, i) => [`c${i}`, { ai: 'canhcut51g', x: X, y: 860 }])),
    dien: [],
    sua(the, ta) {
      HANG_CC.forEach((_, i) => {
        const q = the[`c${i}`]; q.dat = 1
        const deu = ta < 2.2 ? 1 : 0
        q.rot += 6 * S(ta * 6) * deu; q.dy -= 12 * Math.abs(S(ta * 6)) * deu
        q.q += 0.12 * rung(ta, 2.25, 22, 8)
        if (i === 2 && ta > 3.0) { q.dy -= 46 * Math.abs(S((ta - 3.0) * 4.2)); q.rot += 9 * S((ta - 3.0) * 4.2); q.q += 0.04 * C((ta - 3.0) * 8.4) }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), lops = HANG_CC.map((_, i) => { const g = el(x.truoc, 'g'); x.vai[`c${i}`].m.g.after(g); return g }), o_ = lop(x)
      const vs = HANG_CC.map((_, i) => rieng(x, `c${i}`))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#cfe8ff') + mien('M-20 640L110 420L220 560L330 470L440 640Z', '#eef7ff') + mien('M620 640L760 460L860 560L950 440L1044 600V640Z', '#eef7ff')
        s += hop(-20, 620, 1044, 1044, 0, '#f4faff') + net('M-20 622H1044', '#b9d6ee', 12) + net('M80 940q60 -18 120 0M700 960q70 -20 140 0M420 990q50 -14 100 0', '#cfe2f4', 12)
        sau(mo(h, s))
        const ao = tron1((ta - 2.2) / 0.45), kinh = tron1((ta - 2.45) / 0.45), dac = ta > 3.0, nhay = dac && chop3(ta * 0.7)
        HANG_CC.forEach((X, i) => {
          const q = the[`c${i}`], b = i < 2 ? 1 : i > 2 ? -1 : 0
          const chanV = ['M-52 -14C-82 -10 -82 14 -46 12L-14 10C-10 -4 -30 -18 -52 -14Z', 'M52 -14C82 -10 82 14 46 12L14 10C10 -4 30 -18 52 -14Z']
          let c = chanV.map((d) => ha(d, '#f2901f', 6)).join('')
          // Cánh: con giữa vẫy, các con khác khép.
          const vay = i === 2 && dac ? 40 * Math.abs(S(ta * 8)) : 0
          for (const sx of [-1, 1]) c += `<path transform="translate(${sx * 72} -190) rotate(${f(-sx * (8 + vay))})" d="M0 -12C${sx * 36} 16 ${sx * 42} 78 ${sx * 20} 116C${sx * 2} 96 ${-sx * 8} 44 0 -12Z" fill="#2b2833" stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"/>`
          c += mien('M0 -222C22 -264 66 -252 62 -208C74 -170 72 -80 42 -38C22 -14 -22 -14 -42 -38C-72 -80 -74 -170 -62 -208C-66 -252 -22 -264 0 -222Z', '#fffdf6')
          const nhin = dac && b
          c += mat2(0, -234, 27, 14, { gx: nhin ? b : 0, gy: nhin ? 0.3 : 0, kieu: chop(ta, 0.4) })
          c += ha('M-20 -206Q0 -220 20 -206L0 -176Z', '#f2901f', 5)
          if (i === 2 && ao > 0.01) {
            let a = ha('M-80 -168Q0 -138 80 -168C92 -120 90 -76 68 -40Q0 -14 -68 -40C-90 -76 -92 -120 -80 -168Z', '#e8467a', 6) + net('M0 -150V-32', '#fffdf6', 7)
            for (const [fx, fy, r] of [[-48, -128, 17], [40, -112, 19], [-30, -70, 15], [50, -62, 14], [28, -146, 11], [-62, -90, 11]]) a += [0, 1, 2, 3, 4].map((j) => cham(f(fx + r * 0.75 * C((j * PI * 2) / 5)), f(fy + r * 0.75 * S((j * PI * 2) / 5)), f(r * 0.6), '#fffdf6')).join('') + cham(fx, fy, f(r * 0.5), '#ffd34d')
            c += `<g transform="translate(0 ${f(-360 * (1 - ao))})">${a}</g>`
          }
          if (i === 2 && kinh > 0.01) c += `<g transform="translate(0 ${f(-320 * (1 - kinh))})">${net('M-56 -240L-78 -252M56 -240L78 -252M-10 -238H10', '#15131a', 8)}${ha('M-56 -252H-8C-6 -214 -18 -208 -32 -208C-48 -208 -58 -220 -56 -252Z', '#15131a', 6)}${ha('M56 -252H8C6 -214 18 -208 32 -208C48 -208 58 -220 56 -252Z', '#15131a', 6)}${net('M-46 -242l14 -2M18 -242l14 -2', '#fffdf6', 6)}</g>`
          let v = vs[i](q, c)
          if (i === 2 && dac) v += vs[i](q, mo(nhay ? 1 : 0.25, `<path d="${CUT}" fill="none" stroke="#e2231a" stroke-width="18" stroke-linejoin="round"/>`))
          sua1(lops[i], mo(h, v))
        })
        let o = ''
        if (dac) {
          o += mo(nhay ? 1 : 0.25, net('M430 440l-40 -46M512 416v-60M594 440l40 -46M382 500l-52 -20M642 500l52 -20', '#e2231a', 18))
          o += chumSao([[240, 300, 30], [780, 320, 36], [512, 250, 30]], ta, tron1((ta - 3.0) / 0.3), '#f2a81a')
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 如: bánh nướng tròn y như trăng rằm ================= */
  // 0.3–1.3 mực ngắm trăng · 1.4–2.6 bánh bay lên đặt cạnh trăng · 2.9–3.9 vòng đỏ từ trăng trượt sang bánh, khít · 4.0–hết "≈", mực chảy nước miếng.
  NHAN_VAT.trang51g = vat49('Trăng rằm', 300, 300, hinhTron(0, -150, 150), '#ffe9a0')
  NHAN_VAT.nuong51g = vat49('Bánh nướng', 300, 300, hinhTron(0, -150, 150), '#d9913a')
  const TRA = [262, 450], BNH = [762, 450]
  CANH.如 = {
    lon: 1, dat: 985, D: 8,
    vai: { trang: { ai: 'trang51g', x: TRA[0], y: TRA[1] }, banh: { ai: 'nuong51g', x: 860, y: 880 }, muc: { ai: 'muctinh', x: 470, y: 985, lon: 3.2, them: ['mieng 0 cuoi 1.5 ha 2.9 ngang 4.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, t = the.trang, b = the.banh; anTay(p, 'T'); anTay(p, 'P'); t.dat = 0; b.dat = 0
      const bay = tron1((ta - 1.4) / 1.2)
      b.hien = tron(0.4, 1, bay)
      toiCho(b, vai.banh.m, tron(860, BNH[0], bay), tron(880, BNH[1], bay) - 90 * S(PI * bay))
      b.q += 0.1 * rung(ta, 2.62, 22, 7)
      t.dy += (7 * S(ta * 1.8)) / vai.trang.m.s
      if (ta < 1.4) { p.gx = -0.8; p.gy = -1 } else if (ta < 2.7) { p.gx = 0.9; p.gy = -0.3 - 0.6 * bay } else if (ta < 4.0) { p.gx = ta < 3.3 ? -0.9 : 0.9; p.gy = -1 } else { p.mat = 'sao'; p.q += 0.03 * S(ta * 6) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vt = rieng(x, 'trang'), vb = rieng(x, 'banh')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#3d4a82') + [[90, 90, 9], [500, 130, 11], [930, 110, 9], [470, 560, 7], [80, 600, 8], [960, 540, 7], [330, 60, 7], [700, 70, 8]].map(([X, Y, r], i) => ngoiSao(X, Y, r * (1.3 + 0.5 * S(ta * 4 + i * 2)), '#fff6c0')).join('')
        s += cham(TRA[0], TRA[1] - 150, f(186 + 5 * S(ta * 2.4)), '#6a73a8')
        s += mien('M-20 850C200 790 380 860 560 840C760 816 880 850 1044 830V1044H-20Z', '#56795f') + net('M780 892V990M940 892V990', '#8a5a30', 24) + hop(740, 880, 984, 916, 12, '#c98a4a', VT) + `<ellipse cx="860" cy="882" rx="92" ry="18" fill="#fffdf6" stroke="#9fc4e0" stroke-width="7"/>`
        sau(mo(h, s))
        const hoi = ta > 4.0
        const trang = cham(-70, -206, 30, '#f2d47c') + cham(82, -110, 22, '#f2d47c') + cham(40, -240, 15, '#f2d47c') + cham(-86, -86, 17, '#f2d47c') + mat2(0, -170, 46, 24, { gx: ta > 2.6 ? 0.9 : 0.3, gy: ta > 1.4 && ta < 2.6 ? 0.5 : 0, kieu: hoi ? 'vui' : chop(ta, 0.3) }) + net('M-28 -110Q0 -84 28 -110', '#8a5a1a', 11)
        const banh = Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6; return cham(f(116 * C(a)), f(-150 + 116 * S(a)), 24, '#e8a84c') }).join('') + cham(0, -150, 106, '#d9913a', 'stroke="#a8641c" stroke-width="10"') + net('M-40 -214Q0 -236 40 -214M-40 -86Q0 -64 40 -86M-84 -176Q-100 -150 -84 -124M84 -176Q100 -150 84 -124', '#a8641c', 10) + mat2(0, -170, 46, 24, { gx: ta > 2.6 ? -0.9 : -0.3, gy: ta > 1.4 && ta < 2.6 ? -0.4 : 0, kieu: hoi ? 'vui' : chop(ta, 1.2) }) + net('M-28 -110Q0 -84 28 -110', '#6b3a0a', 11)
        ve(mo(h, vt(the.trang, trang) + vb(the.banh, banh)))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let o = ''
        // Vòng đỏ lấy từ trăng, trượt sang bánh, khít khịt.
        const hienV = tron1((ta - 2.85) / 0.25), truot = tron1((ta - 3.2) / 0.6)
        if (hienV > 0.01) {
          const X = tron(TRA[0], BNH[0], truot), Y = TRA[1] - 150, r = 160 + 4 * S(ta * 10) * (truot >= 1 ? 1 : 0)
          o += mo(hienV * (ta > 4.4 ? 0 : 1), cham(f(X), Y, r, 'none', 'stroke="#fffdf6" stroke-width="28"') + cham(f(X), Y, r, 'none', 'stroke="#e2231a" stroke-width="15"'))
          if (ta > 4.4) for (const Xv of [TRA[0], BNH[0]]) o += mo(chop3(ta * 0.7) ? 1 : 0.3, cham(Xv, Y, 162, 'none', 'stroke="#ff5a4a" stroke-width="16"'))
        }
        const bang = nay((ta - 3.9) / 0.35)
        if (bang > 0.02) o += G(512, 290, 0, bang, net('M-52 -22q26 -30 52 0t52 0M-52 30q26 -30 52 0t52 0', '#fffdf6', 24))
        // Nước miếng.
        if (ta > 4.3) { const [a, b] = Mm.raSan(p, [9, -37]), w = ((ta - 4.3) * 0.8) % 1; o += net(`M${f(a + 8)} ${f(b)}q8 ${f(14 + 22 * w)} 2 ${f(24 + 34 * w)}`, '#8fd0f2', 11) + giot(a + 10, b + 30 + 44 * w, 1 + 0.5 * w, '#8fd0f2') }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 似: trông như cá sấu, hoá ra khúc gỗ ================= */
  // 0.3–1.0 mực dạo bờ sông · 1.1–2.6 "cá sấu" trôi tới, mực hoảng · 2.6–3.8 rón rén lại gần · 3.9 hoá ra khúc gỗ · 4.6–hết mực cười, viền cá sấu nháy đỏ.
  const SAU = 'M-270 -40C-276 -62 -250 -74 -226 -68C-200 -62 -170 -62 -140 -66C-132 -100 -92 -112 -72 -82C-60 -92 -44 -92 -30 -80C-14 -112 10 -112 22 -82C36 -106 62 -106 74 -82C90 -102 116 -100 124 -78C170 -76 220 -60 270 -34C222 -30 180 -14 130 -6C80 4 -90 6 -150 -2C-196 -10 -262 -14 -270 -40Z'
  NHAN_VAT.go51g = vat49('Vật trôi sông', 540, 112, SAU, '#5e9a4a')
  CANH.似 = {
    lon: 1, dat: 930, D: 8,
    vai: { go: { ai: 'go51g', x: 830, y: 700 }, muc: { ai: 'muctinh', x: 236, y: 940, lon: 3.1, them: ['mieng 0 cuoi 1.2 ha 2.7 ngang 3.95 ha 4.7 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.go; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      const troi = tron1((ta - 0.3) / 2.4), gan = tron1((ta - 2.7) / 1.1)
      q.hien = tron(tron(0.68, 0.82, troi), 1.08, gan)
      toiCho(q, vai.go.m, tron(tron(815, 780, troi), 690, gan), tron(tron(640, 670, troi), 830, gan) + 7 * S(ta * 3))
      q.rot += 2 * S(ta * 2.2)
      const hoang = tron1((ta - 1.15) / 0.2), lai = tron1((ta - 2.7) / 0.9)
      toiCho(p, vai.muc.m, tron(tron(tron(236, 268, tron1((ta - 0.3) / 0.7)), 250, hoang), 272, lai), 940 - 90 * xung(ta, 1.15, 1.6))
      if ((ta > 0.3 && ta < 1.0) || (lai > 0 && lai < 1)) chanChay(p, ta * 2, 1)
      p.rot += -12 * hoang * (1 - lai) + 8 * lai * (1 - tron1((ta - 3.9) / 0.2)) + 1.6 * S(ta * 40) * hoang * (1 - lai)
      p.q += 0.08 * lai * (1 - tron1((ta - 3.9) / 0.2)) - 0.08 * xung(ta, 1.15, 1.5)
      p.gx = 0.9; p.gy = 0.1
      if (ta > 1.15 && ta < 2.7) p.mat = 'hoang'; else if (ta > 3.95 && ta < 4.6) p.mat = 'do'; else if (ta >= 4.6) p.mat = 'vui'
      if (ta > 4.6 && ta < 6) p.dy -= 9 * Math.abs(S(ta * 9))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.go.m, sau = lop(x, x.sau), ve = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vg = rieng(x, 'go')
      /** Cá sấu (u = 0) hoá khúc gỗ (u = 1), cùng một dáng. */
      const hinh = (u) => {
        let c = `<path d="${SAU}" fill="${pha('#5e9a4a', '#a8713c', u)}" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"/>`
        if (u < 0.99) {
          let a = [-106, -52, -4, 48, 99].map((X, i) => mien(`M${X - 20} -72L${X} -${102 + (i % 2) * 4}L${X + 20} -72Z`, '#3f7a34')).join('')
          a += net('M-262 -34L-140 -30L-110 -34', '#2f5a28', 8) + [-244, -220, -196, -172].map((X) => mien(`M${X} -34l8 16l8 -16Z`, '#fffdf6')).join('')
          a += cham(-106, -80, 24, '#ffd83a', 'stroke="#2f5a28" stroke-width="7"') + `<ellipse cx="-110" cy="-80" rx="6" ry="17" fill="#1d1a16"/>` + net('M-134 -108l46 14', '#2f5a28', 11)
          a += cham(-250, -60, 8, '#2f5a28') + cham(-228, -58, 8, '#2f5a28') + net('M-60 -36q20 16 44 2M20 -40q20 16 44 2M100 -38q18 14 36 2', '#47803a', 9)
          c += mo(1 - u, a)
        }
        if (u > 0.01) {
          let a = net('M-214 -40H-120M-70 -54H60M100 -40H190M-160 -20H-20M30 -22H150M-40 -72H24', '#7a4a20', 9)
          a += `<ellipse cx="-106" cy="-64" rx="30" ry="22" fill="#c9924e" stroke="#6b3f18" stroke-width="7"/><ellipse cx="-106" cy="-64" rx="12" ry="8" fill="#6b3f18"/>`
          a += `<ellipse cx="-248" cy="-40" rx="22" ry="29" fill="#e8c48a" stroke="#8a5a2a" stroke-width="7"/><ellipse cx="-248" cy="-40" rx="11" ry="16" fill="none" stroke="#b9854a" stroke-width="6"/>`
          a += net('M10 -90L-6 -138M74 -88L98 -126M-6 -138l-22 -14', '#fffdf6', 27) + net('M10 -90L-6 -138M74 -88L98 -126M-6 -138l-22 -14', '#8a5a2a', 17)
          a += ha('M98 -126C100 -170 134 -178 156 -168C154 -138 128 -120 98 -126Z', '#6fb04a', 5) + ha('M-6 -138C-2 -176 26 -188 46 -180C46 -152 22 -134 -6 -138Z', '#6fb04a', 5)
          c += mo(u, a)
        }
        return c
      }
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.go
        const u = tron1((ta - 3.9) / 0.35)
        let s = nen('#d6ecff') + may(240, 140, 0.8) + may(760, 200, 0.6)
        s += mien('M-20 560C100 500 200 540 330 520C470 480 600 540 740 506C860 480 940 520 1044 500V600H-20Z', '#8fc86a') + [120, 420, 700, 930].map((X) => cham(X, 500, 46, '#5f9a4a') + net(`M${X} 500v50`, '#6b4a1a', 12)).join('')
        s += hop(-20, 560, 1044, 1044, 0, '#4aa9e0') + net('M-20 562H1044', '#fffdf6', 10)
        for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const X = 100 + i * 290 + (j % 2) * 120 - ((ta * 46) % 120), Y = 610 + j * 82; s += net(`M${f(X - 30)} ${Y}q15 -14 30 0t30 0`, '#bfe6ff', 8) }
        s += mien('M-20 860C130 848 270 874 390 930C430 955 450 1000 462 1044H-20Z', '#efd9a0') + net('M-20 860C130 848 270 874 390 930C430 955 450 1000 462 1044', '#c9a86a', 10)
        sau(mo(h, s))
        ve(mo(h, vg(q, hinh(u))))
        // Mặt nước ôm phần dưới.
        const [gx, gy] = Mg.raSan(q, [0, -14]), w = 300 * q.hien
        let n = `<path d="M${f(gx - w)} ${f(gy + 6)}q${f(w / 8)} ${f(-16 * q.hien)} ${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0V${f(gy + 34 * q.hien)}Q${f(gx)} ${f(gy + 66 * q.hien)} ${f(gx - w)} ${f(gy + 34 * q.hien)}Z" fill="#4aa9e0"/>`
        n += net(`M${f(gx - w)} ${f(gy + 6)}q${f(w / 8)} ${f(-16 * q.hien)} ${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0t${f(w / 4)} 0`, '#fffdf6', 10)
        nuoc(mo(h, n))
        // Tua giơ lên khi hoảng, khép lại khi hết sợ.
        const so_ = tron1((ta - 1.15) / 0.25) * (1 - tron1((ta - 2.6) / 0.4))
        for (const b of [-1, 1]) { const Tn = T[(b + 1) / 2]; if (so_ > 0.01) chuyen(Tn, Mm, p, b, so_, Mm.raSan(p, [b * 60, -36]), Mm.raSan(p, [b * 56 + 4 * S(ta * 30), -74])); else thaTua(Tn, Mm, p, b) }
        let o = ''
        const [mx, my] = Mm.raSan(p, [0, 0])
        if (ta > 1.2 && ta < 2.6) o += chamThan(mx + 160, 470, nay((ta - 1.2) / 0.2)) + giot(mx - 120, 660 + 40 * ((ta * 1.5) % 1), 1.3, '#4aa3df')
        if (ta > 3.9 && ta < 4.5) { const k = (ta - 3.9) / 0.6; o += mo(1 - k, [[-230, -60], [-100, -130], [60, -110], [210, -70]].map(([a, b]) => { const [X, Y] = Mg.raSan(q, [a, b]); return may(X, Y, 0.35 + 0.35 * k) }).join('')) }
        // Viền dáng cá sấu nháy đỏ quanh khúc gỗ: chỉ là giống thôi.
        if (ta > 5.0) o += vg(q, mo(chop3(ta * 0.7) ? 1 : 0.2, `<path d="${SAU}" fill="none" stroke="#e2231a" stroke-width="15" stroke-linejoin="round"/>`))
        // Bong bóng: lúc nãy tưởng là cá sấu.
        const bn = nay((ta - 5.0) / 0.35)
        if (bn > 0.02) o += bongNghi(470, 380, 390, 210, bn, G(-14, 34, 0, 0.58, hinh(0)) + G(0, 0, 0, 1, net('M112 -62q14 -22 30 -10q10 14 -10 26v10M132 -10v2', '#d9342b', 14)), [-160, 220])
        if (ta > 4.7 && ta < 5.6) { const k = (ta - 4.7) / 0.9; o += mo(1 - k * k, may(mx + 180 + 40 * k, 760 - 60 * k, 0.3 + 0.2 * k)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 然: lật vải ra, thấy con thỏ — "à, ra thế" ================= */
  // 0.3–1.2 phủ khăn lên củ cà rốt · 1.4 mở khăn, cà rốt biến mất, mực không hiểu · 3.0–3.8 lật khăn bàn: thỏ trốn dưới gặm cà rốt · 4.3–hết mực gật gù.
  NHAN_VAT.ban51g = vat49('Bàn phủ khăn', 520, 310, 'M-260 -310L260 -310L252 -12C220 4 200 -20 170 -6C140 8 110 -20 80 -6C50 8 20 -20 -10 -6C-40 8 -70 -20 -100 -6C-130 8 -160 -20 -190 -6C-215 6 -235 -14 -252 -6Z', '#8a4fc8')
  const BAN_X = 680, BAN_Y = 935
  CANH.然 = {
    lon: 1, dat: 990, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 172, y: 975, lon: 3.1, them: ['mieng 0 cuoi 1.5 ha 3.0 ngang 3.7 ha 4.3 cuoito'] }, thay: { ai: 'muctinh', x: 760, y: 686, lon: 2.8, them: ['mieng 0 cuoi 3.7 cuoito'] }, ban: { ai: 'ban51g', x: BAN_X, y: BAN_Y } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, m = the.thay, b = the.ban; anTay(p, 'T'); anTay(p, 'P'); anTay(m, 'T'); anTay(m, 'P'); b.dat = 0; m.dat = 0
      if (ta < 1.4) { p.gx = 0.9; p.gy = -0.2 } else if (ta < 3.1) { p.gx = 0.9; p.gy = -0.1; p.rot += 9 * S((ta - 1.6) * 2.6) } else if (ta < 4.3) { p.gx = 0.9; p.gy = 0.6; p.mat = ta > 3.6 ? 'hoang' : null; p.rot += 9 * tron1((ta - 3.1) / 0.4) } else { p.mat = 'vui'; p.q += 0.1 * Math.max(0, S((ta - 4.3) * 6.5)) * (ta < 6.4 ? 1 : 0) }
      m.gx = -0.7; if (ta > 1.4 && ta < 2.2) m.mat = 'vui'; if (ta > 3.7) m.mat = 'vui'
      m.dy -= 18 * xung(ta, 1.4, 1.8)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mt = x.vai.thay.m, sau = lop(x, x.sau), ban = lop(x), mu = lop(x), T = [tay2(x), tay2(x)], Tt = [tay2(x), tay2(x)], o_ = lop(x)
      const vb = rieng(x, 'ban')
      const cot = (X, Y, g, k = 1) => G(X, Y, g, k, ha('M-58 0C-40 -30 30 -26 66 -4C30 16 -40 30 -58 0Z', '#f2801f', 6) + net('M-30 -10l10 16M2 -12l8 14', '#c45a0a', 6) + ha('M-54 -2C-90 -38 -104 -20 -90 -6C-112 -4 -104 18 -84 8C-92 30 -68 30 -56 6Z', '#3f9a4a', 5))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, m = the.thay
        let s = nen('#f6e3c8') + hop(-20, -20, 130, 900, 0, '#b8344a') + hop(894, -20, 1044, 900, 0, '#b8344a') + net('M40 0V880M84 0V880M940 0V880M984 0V880', '#962338', 14)
        s += hop(-20, 900, 1044, 1044, 0, '#c9a474') + net('M-20 900H1044', '#a37f50', 11)
        sau(mo(h, s))
        // Gầm bàn, con thỏ, khăn bàn kéo lên như tấm màn.
        const lat = tron1((ta - 3.1) / 0.6)
        const L = BAN_X - 260, R = BAN_X + 260, TOP = BAN_Y - 310
        let b = ''
        if (lat > 0.01) {
          b += net(`M${L + 34} ${TOP + 20}V${BAN_Y}M${R - 34} ${TOP + 20}V${BAN_Y}`, '#8a5a30', 30) + hop(L + 10, TOP + 8, R - 10, BAN_Y - 4, 0, '#6a4a3a')
          b += net(`M${L + 34} ${TOP + 20}V${BAN_Y}M${R - 34} ${TOP + 20}V${BAN_Y}`, '#a87040', 30)
          const nhai = 8 * S(ta * 17)
          let t = ha('M-44 -168C-70 -250 -56 -300 -34 -298C-12 -296 -10 -240 -12 -176Z', '#fffdf6', 6) + ha('M44 -168C70 -250 56 -300 34 -298C12 -296 10 -240 12 -176Z', '#fffdf6', 6)
          t += mien('M-38 -186C-50 -240 -46 -276 -34 -278C-24 -270 -22 -230 -24 -190Z', '#ffb3c8') + mien('M38 -186C50 -240 46 -276 34 -278C24 -270 22 -230 24 -190Z', '#ffb3c8')
          t += ha('M-84 0C-100 -60 -60 -90 0 -90C60 -90 100 -60 84 0Z', '#fffdf6', 6) + cham(0, -128, 68, '#fffdf6', 'stroke="#d9d2c4" stroke-width="6"')
          t += mat2(0, -142, 28, 16, { gx: -0.8, kieu: chop(ta, 0.7) }) + mien('M-10 -112H10L0 -101Z', '#ff7d92') + net(`M0 -101v8M-14 ${f(-86 + nhai * 0.3)}q14 -12 28 0`, '#6b4a4a', 6)
          t += cot(-20, -58 + nhai * 0.4, -14, 0.9) + cham(-40, -34, 22, '#fffdf6', 'stroke="#d9d2c4" stroke-width="5"') + cham(44, -30, 22, '#fffdf6', 'stroke="#d9d2c4" stroke-width="5"')
          b += `<g transform="translate(${BAN_X - 10} ${BAN_Y - 2})">${t}</g>`
        }
        // Khăn bàn: mép dưới cuộn lên.
        const day_ = tron(BAN_Y, TOP + 74, lat)
        const khan = `M${L} ${TOP}H${R}L${R - 8} ${f(day_ - 12)}` + Array.from({ length: 9 }, (_, i) => { const X = R - 8 - (i + 1) * 56; return `Q${X + 28} ${f(day_ + (i % 2 ? -20 : 16))} ${X} ${f(day_ - 8)}` }).join('') + 'Z'
        b += ha(khan, '#8a4fc8', 8) + [0, 1, 2, 3].map((i) => ngoiSao(L + 70 + i * 126, TOP + 46, 22, '#ffd34d')).join('')
        b += hop(L - 10, TOP - 16, R + 10, TOP + 8, 10, '#a870e0', 'stroke="#fffdf6" stroke-width="7"')
        ban(mo(h, vb(the.ban, '') + b))
        // Trên mặt bàn: cà rốt, rồi khăn nhỏ phủ lên, mở ra thì trống trơn.
        const phu = tron1((ta - 0.6) / 0.45), mo_ = tron1((ta - 1.4) / 0.35), CX = 520
        let k = ''
        if (ta < 1.4) k += cot(CX, TOP - 34, 0)
        const khanY = ta < 1.4 ? tron(TOP - 250, TOP - 8, phu) : tron(TOP - 8, TOP - 190, mo_), khanX = ta < 1.4 ? CX : tron(CX, CX + 110, mo_)
        if (ta > 0.35 && ta < 3.0) k += G(khanX, khanY, ta < 1.4 ? 0 : 20 * mo_, 1, ha(ta < 1.4 && phu > 0.9 ? 'M-100 0C-90 -30 -70 -84 0 -88C70 -84 90 -30 100 0Q50 -14 0 0Q-50 -14 -100 0Z' : 'M-70 -70Q0 -92 70 -70L84 26Q42 6 0 30Q-42 6 -84 26Z', '#e2402f', 7) + ngoiSao(0, -34, 20, '#ffd34d'))
        // Mũ ảo thuật của bạn.
        const [hx, hy] = Mt.raSan(m, [0, -102])
        k += G(hx, hy, m.rot + 6, 1, ha('M-52 0V-112H52V0Z', '#2b2833', 7) + mien('M-52 -30H52V-8H-52Z', '#e2402f') + ha('M-92 -4H92V16H-92Z', '#2b2833', 7))
        mu(mo(h, k))
        // Tua của bạn: cầm khăn nhỏ, rồi kéo khăn bàn lên.
        const cam = tron1((ta - 0.4) / 0.25) * (1 - tron1((ta - 2.3) / 0.3))
        const keo_ = tron1((ta - 2.8) / 0.3)
        const [tx] = Mt.raSan(m, [0, 0])
        if (cam > 0.01) chuyen(Tt[0], Mt, m, -1, cam, [tx - 130, khanY + 30], [khanX + 50, khanY - 50]); else thaTua(Tt[0], Mt, m, -1)
        if (keo_ > 0.01) chuyen(Tt[1], Mt, m, 1, keo_, [tron(tx + 130, tx + 150, lat), 640], [R - 20, day_ - 14]); else thaTua(Tt[1], Mt, m, 1)
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.45 && ta < 2.2) { const w = (ta - 1.45) / 0.75; o += mo(1 - w, may(CX - 40, TOP - 50, 0.5 + 0.4 * w) + may(CX + 50, TOP - 30, 0.4 + 0.3 * w)) }
        const [mx] = Mm.raSan(p, [0, 0])
        if (ta > 1.7 && ta < 3.6) o += dauHoi(mx - 10, 520, nay((ta - 1.7) / 0.25)) + (ta > 2.2 ? dauHoi(mx + 110, 560, 0.7 * nay((ta - 2.2) / 0.25)) : '')
        const bn = nay((ta - 4.4) / 0.35)
        if (bn > 0.02) o += bongNghi(300, 320, 400, 190, bn, chu('à, ra thế!', 72), [-110, 210])
        if (ta > 3.6 && ta < 4.4) o += chumSao([[420, 660, 30], [920, 640, 34]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 因: lần ngược dòng nước tới cái vòi hở ================= */
  // 0.3–1.2 sàn ngập, mực ngạc nhiên · 1.2–3.6 lội ngược dòng sang trái · 3.7 thấy cái vòi hở, vòi nháy đỏ · 5.0–5.8 vặn vòi, nước ngừng.
  NHAN_VAT.voi51g = vat49('Vòi nước', 250, 300, 'M-90 -300L-30 -300L-30 -200L60 -200C110 -200 140 -170 140 -110L140 -60L80 -60L80 -104C80 -124 70 -134 50 -134L-30 -134L-30 0L-90 0Z', '#e0a52e')
  const SAN_N = 900, VOI_X = 142, VOI_Y = 830
  CANH.因 = {
    lon: 1, dat: 950, D: 8,
    vai: { voi: { ai: 'voi51g', x: VOI_X, y: VOI_Y }, muc: { ai: 'muctinh', x: 850, y: 950, lon: 3.2, them: ['mieng 0 cuoi 0.5 ha 1.4 ngang 3.6 ha 4.7 ngang 5.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, v = the.voi; anTay(p, 'T'); anTay(p, 'P'); v.dat = 0; p.dat = 0
      const di = kep((ta - 1.4) / 2.2)
      toiCho(p, vai.muc.m, tron(850, 420, muot(di)), 950)
      if (di > 0 && di < 1) { chanChay(p, ta * 2, 1); p.dy -= 9 * Math.abs(S(ta * 9)); p.rot += -6 }
      if (ta < 1.4) { p.gx = ta < 0.9 ? 0 : -0.8; p.gy = 0.9 } else if (ta < 3.6) { p.gx = -0.9; p.gy = 0.8 } else if (ta < 4.9) { p.gx = -0.9; p.gy = -0.3; p.mat = 'hoang' } else if (ta < 5.9) { p.gx = -0.9; p.gy = -0.3 } else p.mat = 'vui'
      p.dy -= 26 * xung(ta, 3.7, 4.1)
      v.q += 0.02 * S(ta * 25) * (ta < 5.5 ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mv = x.vai.voi.m, sau = lop(x, x.sau), ve = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vv = rieng(x, 'voi')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const chay = 1 - tron1((ta - 5.3) / 0.45)
        let s = nen('#e3f2f0')
        for (let X = 40; X < 1044; X += 140) s += net(`M${X} -20V640`, '#c4e0dc', 7)
        for (let Y = 120; Y < 640; Y += 140) s += net(`M-20 ${Y}H1044`, '#c4e0dc', 7)
        s += hop(-20, 640, 1044, 1044, 0, '#c4a27a') + net('M-20 640H1044', '#8a6a44', 12) + net('M-20 740H1044M180 646l-40 400M440 646l-10 400M700 646l20 400M940 646l50 400', '#ad8a62', 7)
        // Tủ bếp nhỏ bên phải để rõ là trong nhà.
        s += hop(770, 420, 1010, 646, 14, '#f2c078', 'stroke="#fffdf6" stroke-width="10"') + net('M890 430V636', '#c4904a', 9) + cham(862, 532, 13, '#8a5a1a') + cham(918, 532, 13, '#8a5a1a')
        sau(mo(h, s))
        // Ống nước trên tường và vòi.
        const quay = tron1((ta - 4.9) / 0.8) * 360
        let v = ''
        const vo = net(`M${VOI_X - 60} -20V${VOI_Y - 290}`, '#fffdf6', 74) + net(`M${VOI_X - 60} -20V${VOI_Y - 290}`, '#8d8798', 58) + hop(VOI_X - 104, VOI_Y - 310, VOI_X - 16, VOI_Y - 280, 8, '#b7802f', 'stroke="#fffdf6" stroke-width="6"')
        const than = hop(72, -82, 148, -54, 8, '#b7802f', 'stroke="#fffdf6" stroke-width="6"') + net('M-78 -280V-40', '#f2c95a', 14)
        const tayVan = G(20, -228, quay, 1, net('M-58 0H58M0 -58V58', '#fffdf6', 30) + net('M-58 0H58M0 -58V58', '#e2402f', 18) + cham(0, 0, 62, 'none', 'stroke="#fffdf6" stroke-width="26"') + cham(0, 0, 62, 'none', 'stroke="#e2402f" stroke-width="16"') + cham(0, 0, 17, '#f2c95a'))
        v = vo + vv(the.voi, than + net('M20 -200V-226', '#8d8798', 22) + tayVan)
        const sang = ta > 3.7, nhay = sang && chop3(ta * 0.7)
        if (sang) v += vv(the.voi, mo(nhay ? 1 : 0.2, `<path d="M-90 -300L-30 -300L-30 -200L60 -200C110 -200 140 -170 140 -110L140 -60L80 -60L80 -104C80 -124 70 -134 50 -134L-30 -134L-30 0L-90 0Z" fill="none" stroke="#e2231a" stroke-width="20" stroke-linejoin="round"/>`))
        ve(mo(h, v))
        // Dòng nước đổ xuống, chảy lan sang phải.
        const [ox, oy] = Mv.raSan(the.voi, [110, -52])
        const dang = tron1((ta - 0.2) / 0.9)
        let n = ''
        const mep = 940 + 130 * dang
        n += `<path d="M-20 ${SAN_N - 30}C90 ${SAN_N - 46} 200 ${SAN_N - 10} 300 ${SAN_N - 26}C460 ${SAN_N - 50} 640 ${SAN_N - 6} ${f(mep - 160)} ${SAN_N - 24}C${f(mep)} ${SAN_N - 20} ${f(mep + 40)} 1000 ${f(mep)} 1044H-20Z" fill="#5cc0f2" stroke="#fffdf6" stroke-width="10"/>`
        // Mũi tên trên mặt nước cho thấy nước chảy từ phía vòi.
        for (let i = 0; i < 5; i++) { const X = 240 + ((i * 180 + ta * 130 * (0.25 + 0.75 * chay)) % 780), Y = 952 + (i % 2) * 44; n += net(`M${f(X - 50)} ${Y}H${f(X + 30)}M${f(X + 6)} ${Y - 22}L${f(X + 34)} ${Y}L${f(X + 6)} ${Y + 22}`, '#e6f7ff', 13) }
        if (chay > 0.02) {
          const d = `M${f(ox)} ${f(oy)}C${f(ox + 6)} ${f(oy + 70)} ${f(ox + 14)} ${f(oy + 100)} ${f(ox + 20)} ${SAN_N - 6}`
          n += net(d, '#fffdf6', 66 * chay + 6) + net(d, '#5cc0f2', 50 * chay) + `<path d="${d}" fill="none" stroke="#e6f7ff" stroke-width="${f(12 * chay)}" stroke-linecap="round" stroke-dasharray="40 62" stroke-dashoffset="${f(-ta * 300)}"/>`
          n += [-70, -34, 46, 84].map((d2, i) => cham(f(ox + 20 + d2), f(SAN_N - 24 - 34 * Math.abs(S(ta * 9 + i * 1.6))), f(13 * chay), '#bfe9ff')).join('')
        }
        // Gợn quanh chân mực.
        const [mx] = Mm.raSan(p, [0, 0])
        n += [0, 1].map((i) => { const w = (ta * 1.1 + i / 2) % 1; return mo(1 - w, `<ellipse cx="${f(mx)}" cy="936" rx="${f(120 + 70 * w)}" ry="${f(22 + 18 * w)}" fill="none" stroke="#fffdf6" stroke-width="9"/>`) }).join('')
        n += `<path d="M${f(mx - 130)} 924q33 -20 66 0t66 0t66 0t66 0V958Q${f(mx)} 984 ${f(mx - 130)} 958Z" fill="#5cc0f2"/>`
        nuoc(mo(h, n))
        const van = tron1((ta - 4.6) / 0.35) * (1 - tron1((ta - 5.75) / 0.3))
        const [wx, wy] = Mv.raSan(the.voi, [20, -228])
        if (van > 0.01) chuyen(T[0], Mm, p, -1, van, [mx - 160, 800], [wx + 56 + 10 * S(ta * 12), wy + 36 + 14 * C(ta * 12)]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 0.55 && ta < 1.4) o += chamThan(mx, 450, nay((ta - 0.55) / 0.2))
        if (ta > 3.7 && ta < 5.0) o += chamThan(mx + 20, 450, nay((ta - 3.7) / 0.2))
        if (sang) o += mo(nhay ? 1 : 0.2, net(`M${VOI_X + 150} ${VOI_Y - 290}l44 -34M${VOI_X + 190} ${VOI_Y - 220}l52 -10M${VOI_X + 60} ${VOI_Y - 330}l12 -50`, '#e2231a', 18))
        if (ta > 6.0) o += chumSao([[300, 300, 34], [470, 420, 26]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 由: lần theo vết chân bùn, thủ phạm là con chó ================= */
  // 0.3–1.0 mực thấy vết bùn · 1.0–3.8 lần theo từng vết sang phải · 3.9 gặp con chó bốn chân đầy bùn · 4.1–hết chó nháy đỏ, cười trừ.
  const VET = [[55, 978], [118, 900], [192, 968], [258, 890], [332, 962], [400, 888], [472, 956], [540, 906]]
  CANH.由 = {
    lon: 1, dat: 950, D: 8,
    vai: { muc: { ai: 'muctinh', x: 138, y: 880, lon: 3.2, them: ['mieng 0 cuoi 0.5 ha 1.2 ngang 3.9 ha 4.8 meo 6.2 cuoi'] }, cho: { ai: 'cho', x: 745, y: 862, lon: 4.0 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.cho; anTay(p, 'T'); anTay(p, 'P'); p.dat = 1
      const di = kep((ta - 1.1) / 2.7)
      toiCho(p, vai.muc.m, tron(138, 388, di), 880)
      if (di > 0 && di < 1) { chanChay(p, ta * 2.2, 1); p.dy -= 7 * Math.abs(S(ta * 10)); p.rot += 9 }
      if (ta < 1.1) { p.gx = -0.5; p.gy = 1 } else if (ta < 3.8) { p.gx = 0.8; p.gy = 1 } else if (ta < 4.8) { p.gx = 0.9; p.gy = 0.3; p.mat = 'hoang' } else { p.gx = 0.9; p.gy = 0.3; p.mat = ta > 6.2 ? 'vui' : null }
      p.dy -= 26 * xung(ta, 3.9, 4.3)
      c.q += 0.05 * S(ta * 3) + 0.14 * xung(ta, 4.3, 5.0) + 0.06 * tron1((ta - 4.4) / 0.4)
      c.rot += 4 * S(ta * 14) * xung(ta, 5.4, 6.2)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.cho.m, sau = lop(x, x.sau), vet = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vc = rieng(x, 'cho')
      /** Một vết chân chó: đệm to và bốn ngón. */
      const dauChan = (X, Y, k, mau) => `<g transform="translate(${X} ${Y}) rotate(78) scale(${r2(k)})">${mien('M0 -6C22 -8 36 18 24 30C14 40 8 26 0 26C-8 26 -14 40 -24 30C-36 18 -22 -8 0 -6Z', mau) + [[-30, -12], [-11, -30], [13, -30], [32, -12]].map(([a, b]) => cham(a, b, 11, mau)).join('')}</g>`
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.cho
        let s = nen('#f7dcb0') + hop(90, 170, 330, 420, 14, '#bfe6ff', 'stroke="#fffdf6" stroke-width="16"') + net('M210 176V414M96 295H324', '#fffdf6', 10)
        s += hop(470, 220, 640, 350, 10, '#fffdf6', 'stroke="#a8641c" stroke-width="14"') + mien('M482 338L532 270L570 312L596 286L628 338Z', '#6fb04a') + cham(600, 252, 16, '#f2a81a')
        s += hop(-20, 640, 1044, 1044, 0, '#c98a4a') + net('M-20 640H1044', '#8a5a2a', 14) + net('M-20 730H1044M-20 830H1044M-20 940H1044M200 646V730M560 730V830M330 830V940M760 940V1044', '#ad7238', 7)
        s += `<ellipse cx="750" cy="870" rx="230" ry="62" fill="#c4474a" stroke="#fffdf6" stroke-width="10"/><ellipse cx="750" cy="870" rx="178" ry="42" fill="none" stroke="#f2c078" stroke-width="12"/>`
        sau(mo(h, s))
        const [mx] = Mm.raSan(p, [0, 0])
        let d = ''
        VET.forEach(([X, Y], i) => {
          const qua = ta > 1.1 && mx + 70 > X, sang = qua && mx - 150 < X && ta < 3.9
          if (sang) d += `<ellipse cx="${X}" cy="${Y}" rx="54" ry="38" fill="#ffe27a"/>`
          d += dauChan(X, Y, 1.05, '#6b3f18')
        })
        vet(mo(h, d))
        // Con chó: mắt to, bốn bàn chân đầy bùn.
        let cn = mat2(-18, -54, 9.5, 5.6, { gx: ta < 3.9 ? 0 : -0.8, gy: ta > 4.6 && ta < 6.2 ? 0.7 : 0, kieu: ta < 3.6 || ta > 6.4 ? 'vui' : chop(ta, 0.2) })
        for (const [X, i] of [[-14.5, 0], [-1.5, 1], [18, 2], [32, 3]]) cn += `<path d="M${X - 6} ${-13 - (i % 2) * 2}Q${X - 3} ${-17 - (i % 2)} ${X} -13T${X + 6} ${-14 + (i % 2) * 2}L${X + 6.5} 0Q${X + 5} 3.4 ${X} 3.2Q${X - 8} 3.6 ${X - 8.5} -1Q${X - 8} -5 ${X - 6} -6Z" fill="#5a3010"/>` + cham(X + (i % 2 ? 3 : -2), -20, 1.8, '#5a3010')
        const sang = ta > 4.0, nhay = sang && chop3(ta * 0.7)
        let v = vc(c, cn)
        ve(mo(h, v))
        thaTua(T[0], Mm, p, -1)
        const chi = tron1((ta - 4.2) / 0.3) * (1 - tron1((ta - 6.2) / 0.4))
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, Mm.raSan(p, [62, -28]), Mm.raSan(p, [70, -54])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 0.55 && ta < 1.3) o += chamThan(mx + 30, 420, nay((ta - 0.55) / 0.2))
        const [cx, cy] = Mc.raSan(c, [0, -40])
        if (sang) {
          o += mo(nhay ? 1 : 0.2, `<ellipse cx="${f(cx)}" cy="${f(cy - 8)}" rx="252" ry="188" fill="none" stroke="#e2231a" stroke-width="18"/>`)
        }
        if (ta > 3.9 && ta < 4.8) o += chamThan(mx + 60, 420, nay((ta - 3.9) / 0.2))
        if (ta > 4.8 && ta < 6.4) o += giot(cx + 160, cy - 120 + 40 * ((ta * 1.2) % 1), 1.5, '#4aa3df')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 为: thức đêm đan khăn cho mực con ================= */
  // 0.3–2.8 đêm, mực đan khăn dài dần · 2.8–3.6 trời sáng, mực con tới · 3.9–4.8 quàng khăn lên cổ con · 5.0–hết mũi tên trái tim từ mực sang con.
  CANH.为 = {
    lon: 1, dat: 950, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 370, y: 950, lon: 3.8, them: ['mieng 0 cuoi 1.4 ha 2.0 cuoi 4.9 cuoito'] }, con: { ai: 'muctinh', x: 800, y: 950, lon: 2.9, them: ['mieng 0 cuoi 4.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.con; anTay(p, 'T'); anTay(p, 'P'); anTay(c, 'T'); anTay(c, 'P')
      const vao = tron1((ta - 3.0) / 0.8)
      c.dat = 1; if (ta < 2.9) { c.mat = 'ngu'; c.q += 0.025 * S(ta * 2.6) }
      toiCho(c, vai.con.m, tron(800, 668, vao), 950)
      if (vao > 0 && vao < 1) { chanChay(c, ta * 2.6, 1); c.dy -= 9 * Math.abs(S(ta * 12)) }
      if (ta < 1.4) { p.gx = 0; p.gy = 0.9 } else if (ta < 2.0) p.mat = 'ngu'; else if (ta < 3.0) { p.gy = 0.9 } else if (ta < 5.0) { p.gx = 0.9; p.gy = 0.4 } else p.mat = 'vui'
      p.rot += 1.8 * S(ta * 11) * (ta < 2.8 ? 1 : 0) + 6 * tron1((ta - 3.7) / 0.4) * (1 - tron1((ta - 4.9) / 0.4))
      c.gx = -0.9; c.gy = ta < 4.4 ? -0.4 : -0.2
      if (ta > 4.6) c.mat = 'vui'
      c.dy -= 24 * Math.abs(S((ta - 5.2) * 4.5)) * (ta > 5.2 && ta < 6.6 ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.con.m, sau = lop(x, x.sau), khan = lop(x), kim = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.con
        const sang = tron1((ta - 2.6) / 0.8)
        let s = nen(pha('#454a7c', '#ffe6c4', sang))
        s += hop(650, 120, 930, 400, 18, pha('#1f2650', '#bfe6ff', sang), 'stroke="#fffdf6" stroke-width="18"')
        if (sang < 0.98) s += mo(1 - sang, cham(740, 220, 46, '#ffe9a0') + cham(762, 204, 40, '#1f2650') + [[850, 180], [880, 300], [700, 330], [810, 350]].map(([X, Y], i) => ngoiSao(X, Y, 11 + 4 * S(ta * 5 + i), '#fff6c0')).join(''))
        if (sang > 0.02) s += mo(sang, cham(790, f(tron(440, 250, sang)), 52, '#ffc933') + tiaLoe(790, tron(440, 250, sang), 68, '#ffc933', 11))
        s += net('M790 130V390M660 260H920', '#fffdf6', 12)
        // Đèn bàn ban đêm.
        s += mo(1 - sang, `<path d="M70 560L190 560L330 930L-60 930Z" fill="#7a74a0"/>`) + net('M130 600V930M80 932H180', '#8a5a30', 18) + ha('M76 610L96 500H164L184 610Z', pha('#ffd34d', '#c9b88a', sang), 8)
        s += hop(-20, 930, 1044, 1044, 0, pha('#6a5a6a', '#c9a474', sang)) + net('M-20 930H1044', pha('#4a3f50', '#a37f50', sang), 11)
        sau(mo(h, s))
        const [mx] = Mm.raSan(p, [0, 0])
        const soc = (d, w) => net(d, '#fffdf6', w + 14) + net(d, '#2a9d8f', w) + `<path d="${d}" fill="none" stroke="#fdf0d8" stroke-width="${w}" stroke-dasharray="26 44"/>`
        const dan = tron1((ta - 0.3) / 2.4), nhac = tron1((ta - 3.7) / 0.6), quang = tron1((ta - 4.25) / 0.55)
        const KY = 862
        // Cổ mực con trên sân.
        const [nx, ny] = Mc.raSan(c, [0, -23])
        const s2 = Mc.s
        let k = ''
        if (quang < 1) {
          // Khăn đang đan: buông từ kim xuống rồi trải trên sàn.
          const z = 1 - quang, dai = (40 + 330 * dan) * z
          const x1 = tron(mx, nx - 31 * s2, nhac), y1 = tron(KY + 8, ny - 5 * s2, nhac)
          const roi = Math.min(dai, 90), trai = Math.max(0, dai - 90)
          const d = `M${f(x1)} ${f(y1)}C${f(x1 - 4)} ${f(y1 + roi * 0.7)} ${f(x1 - 20 * z)} ${f(Math.min(962, y1 + roi))} ${f(x1 - 40 * z - trai * 0.3)} ${f(Math.min(964, y1 + roi + trai * 0.05))}S${f(x1 - 60 * z - trai * 0.8)} ${f(Math.min(tron(968, 940, nhac), y1 + roi + trai * 0.05 + 8))} ${f(x1 - 40 * z - trai)} ${f(Math.min(970, y1 + roi + trai * 0.05))}`
          k += soc(d, 46)
        }
        if (quang > 0.01) {
          // Khăn cuốn dần quanh cổ, từ trái sang phải, đuôi khăn ngắn lại theo.
          const q = quang, d = `M${f(nx - 31 * s2)} ${f(ny - 5 * s2)}Q${f(nx - 31 * s2 * (1 - q))} ${f(ny + (-5 + 13 * q) * s2)} ${f(nx + (-31 + 62 * q) * s2)} ${f(ny + (-5 + 26 * q * (1 - q)) * s2)}`, ld = tron1((quang - 0.75) / 0.25)
          const duoi = `M${f(nx + 17 * s2)} ${f(ny + 1 * s2)}C${f(nx + 24 * s2)} ${f(ny + 10 * s2)} ${f(nx + 22 * s2)} ${f(ny + 14 * s2)} ${f(nx + 27 * s2 + 4 * S(ta * 4))} ${f(ny + 22 * s2)}`
          k += (ld > 0.02 ? mo(ld, soc(duoi, 14 * s2)) : '') + soc(d, 16 * s2)
        }
        khan(mo(h, k))
        // Hai cây kim đan bắt chéo trước bụng.
        const thoi = 1 - tron1((ta - 3.3) / 0.35), lach = 14 * S(ta * 14)
        const k1 = [mx - 92, KY + 36 + lach], k2 = [mx + 92, KY + 36 - lach]
        let n = ''
        if (thoi > 0.01) {
          for (const [a, b] of [[k1, [mx + 62, KY - 26 - lach * 0.5]], [k2, [mx - 62, KY - 26 + lach * 0.5]]]) { const d = `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`; n += net(d, '#fffdf6', 24) + net(d, '#a8713c', 13) + cham(f(b[0]), f(b[1]), 12, '#e2402f', 'stroke="#fffdf6" stroke-width="5"') }
          n = mo(thoi, n + hop(mx - 46, KY - 10, mx + 46, KY + 24, 8, '#2a9d8f', 'stroke="#fffdf6" stroke-width="6"') + net(`M${f(mx - 40)} ${KY + 7}H${f(mx + 40)}`, '#fdf0d8', 9))
        }
        kim(mo(h, n))
        // Tua: cầm kim; rồi cầm khăn quàng cho con.
        const cam = 1 - tron1((ta - 3.4) / 0.3), trao = tron1((ta - 3.6) / 0.35) * (1 - tron1((ta - 4.9) / 0.35))
        for (const b of [-1, 1]) {
          const Tn = T[(b + 1) / 2], a = b < 0 ? k1 : k2
          if (cam > 0.01) chuyen(Tn, Mm, p, b, cam, [mx + b * 150, 920], [a[0] + b * 6, a[1]])
          else if (b > 0 && trao > 0.01) chuyen(Tn, Mm, p, b, trao, [mx + 180, 940], [tron(mx + 110, nx - 30 * s2, nhac), tron(900, ny + 2, nhac)])
          else thaTua(Tn, Mm, p, b)
        }
        let o = ''
        if (cam > 0.9) o += cuon(k1[0], k1[1], 40, Mm) + cuon(k2[0], k2[1], -40, Mm)
        if (ta > 1.4 && ta < 2.1) o += G(mx + 170, 480 - 40 * (ta - 1.4), 0, nay((ta - 1.4) / 0.2), net('M-22 -16H12L-22 20H12M24 -50H46L24 -28H46', '#fffdf6', 13))
        // Mũi tên trái tim từ mực sang con.
        const di = tron1((ta - 5.0) / 0.8)
        if (di > 0.01) {
          const A = [mx + 40, 500], B = [(mx + nx) / 2 + 40, 360], Cc = [nx + 10, 580]
          const tai = (u) => [(1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * B[0] + u * u * Cc[0], (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * B[1] + u * u * Cc[1]]
          let d = `M${tai(0).map(f).join(' ')}`
          for (let i = 1; i <= 30; i++) d += `L${tai((di * i) / 30).map(f).join(' ')}`
          const [ex, ey] = tai(di), [px, py] = tai(Math.max(0, di - 0.06)), g = (Math.atan2(ey - py, ex - px) * 180) / PI
          const mau = chop3(ta * 0.7) ? '#e2231a' : '#ff6a5a'
          o += net(d, '#fffdf6', 38) + net(d, mau, 22) + G(ex, ey, g, 1, mien('M-8 -40L52 0L-8 40Z', mau, 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"'))
          const [hx, hy] = tai(Math.min(di, 0.45))
          o += G(hx, hy - 4, 0, 1.2 + 0.12 * S(ta * 9), tim(0, 0, 1, '#e2486a'))
        }
        if (ta > 5.8) for (let i = 0; i < 3; i++) { const w = ((ta - 5.8) * 0.75 + i / 3) % 1; o += tim(nx + 120 + i * 30, 800 - w * 220, 0.75 * S(PI * w)) }
        o_(mo(h, o))
      }
    },
  }
}
