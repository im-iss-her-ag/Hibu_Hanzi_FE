/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 8: 以 把 被 于 所 朝 依 及 将 即. Hàm nhỏ ở đầu chép từ tt-50d.js. */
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

  /* ================= 以: không có cốc, lấy mũ múc nước suối uống ================= */
  // 0.3–1.2 mực khát đi tới suối · 1.4–2.5 nghĩ tới cái cốc, không có · 2.5–3.1 ngước nhìn mũ · 3.1–3.8 gỡ mũ lật ngửa
  // 3.8–4.6 hứng đầy nước · 4.8–6.4 uống bằng mũ (mũ nháy đỏ) · 6.4–7.8 cười, bong bóng "mũ = cốc".
  NHAN_VAT.da51h = vat49('Vách đá', 330, 540, 'M-150 0L-165 -130C-175 -200 -130 -230 -138 -310C-146 -400 -110 -470 -30 -480L60 -540C130 -540 165 -500 165 -430L165 0Z', '#8f97a3')
  const DAT_Y = 940
  /** Cái mũ, gốc ở giữa vành; xoay 180 độ thì thành cái bát. */
  const muVe = (nuoc) => {
    let s = ha('M-68 -2C-68 -86 -46 -122 0 -122C46 -122 68 -86 68 -2Z', '#e8562f')
    s += mien('M-67 -30Q0 -44 67 -30L68 -8Q0 -20 -68 -8Z', '#ffd34d')
    s += ha('M-108 0C-80 -30 80 -30 108 0C80 28 -80 28 -108 0Z', '#e8562f')
    if (nuoc > 0.02) s += `<ellipse cx="0" cy="-1" rx="${f(86 * Math.min(1, nuoc * 1.4))}" ry="${f(15 * nuoc)}" fill="#3fa9e8" stroke="#fffdf6" stroke-width="6"/>`
    else s += `<ellipse cx="0" cy="0" rx="72" ry="11" fill="#9e3a1e"/>`
    return s
  }
  CANH.以 = {
    lon: 1, dat: DAT_Y, D: 7.8,
    vai: { da: { ai: 'da51h', x: 848, y: DAT_Y - 20 }, muc: { ai: 'muctinh', x: 130, y: DAT_Y, lon: 3.3, them: ['mieng 0 ha 1.4 ngang 2.6 ha 3.1 cuoi 5.0 ngang 6.4 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.da.dat = 0
      let X = 130
      const u1 = tron1((ta - 0.3) / 0.9), u2 = tron1((ta - 3.0) / 0.5), u3 = tron1((ta - 4.6) / 0.4)
      X = tron(tron(tron(130, 330, u1), 440, u2), 400, u3)
      toiCho(p, vai.muc.m, X, DAT_Y)
      if ((u1 > 0 && u1 < 1) || (u2 > 0 && u2 < 1)) { chanChay(p, ta * 2.3, 1); p.dy -= 7 * Math.abs(S(ta * 11)) }
      if (ta < 1.4) { p.gx = 0.8; p.rot += 4; p.q += 0.04 * S(ta * 12) }
      else if (ta < 2.5) { p.gx = -0.6; p.gy = -0.9 }
      else if (ta < 3.1) { p.gy = -1 }
      else if (ta < 4.7) { p.gx = 0.9; p.gy = 0.1 }
      else if (ta < 6.4) p.mat = 'vui'
      else { p.mat = 'vui'; p.rot += 4 * S(ta * 5) }
      p.q += 0.05 * S(ta * 9) * (ta > 5.0 && ta < 6.4 ? 1 : 0) - 0.06 * xung(ta, 2.55, 2.9)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mr = x.vai.da.m, sau = lop(x, x.sau), da = lop(x), T = [tay2(x), tay2(x)], mu = lop(x), dayMu = lop(x), o_ = lop(x)
      const ve = rieng(x, 'da')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d6f0ff') + may(200, 170, 0.8) + may(520, 120, 0.6) + hop(-20, DAT_Y - 50, 1044, 1044, 0, '#a9d97a') + net(`M-20 ${DAT_Y - 50}H1044`, '#6fa844', 11)
        sau(mo(h, s))
        // Vũng suối, vách đá, dòng nước đổ từ khe đá.
        let r = `<ellipse cx="700" cy="${DAT_Y - 6}" rx="190" ry="44" fill="#5cc0f2" stroke="#fffdf6" stroke-width="9"/>`
        r += ve(the.da, mien('M-60 -460C-40 -300 -80 -180 -40 -60', 'none', 'stroke="#767e8a" stroke-width="16" stroke-linecap="round"') + net('M60 -380q30 60 0 120M90 -170q-20 50 10 100', '#767e8a', 14) + mien('M-120 -500Q-60 -520 -20 -492L-40 -456Q-90 -470 -132 -462Z', '#6fa844', VT))
        const dong = 'M760 462C690 452 662 500 658 580L654 920'
        r += net(dong, '#fffdf6', 66) + net(dong, '#5cc0f2', 48) + `<path d="${dong}" fill="none" stroke="#d8f2ff" stroke-width="12" stroke-linecap="round" stroke-dasharray="38 66" stroke-dashoffset="${f(-ta * 260)}"/>`
        r += [-60, -20, 30, 70].map((d, i) => cham(f(654 + d), f(DAT_Y - 22 - 16 * Math.abs(S(ta * 7 + i))), 12, '#d8f2ff')).join('')
        da(mo(h, r))
        // Mũ: trên đầu, gỡ xuống hứng nước, đưa lên miệng.
        const go = tron1((ta - 3.1) / 0.6), dua = tron1((ta - 4.6) / 0.45), cat = tron1((ta - 6.4) / 0.4)
        const dau = Mm.raSan(p, [0, -97]), hung = [650, 735], uongC = [Mm.raSan(p, [0, -40])[0] + 138, 800], cam = [Mm.raSan(p, [0, 0])[0] + 190, 790]
        let C_ = tron2(dau, hung, go), g = tron(p.rot + 7 * xung(ta, 2.55, 3.1) * S(ta * 30), 180, go), k = 1
        C_ = [C_[0], C_[1] - 130 * S(PI * go)]
        C_ = tron2(C_, uongC, dua); g = tron(g, 152, dua)
        C_ = tron2(C_, cam, cat); g = tron(g, 180, cat)
        const nuoc = kep((ta - 3.75) / 0.8) * (1 - kep((ta - 5.1) / 1.2))
        const hinh = `<g transform="translate(${f(C_[0])} ${f(C_[1])}) rotate(${f(g)}) scale(1.08)">${muVe(nuoc)}${(ta > 2.5 && ta < 3.1) || (ta > 4.95 && ta < 6.5) ? mo(chop3(ta) ? 1 : 0.2, `<path d="M-108 0C-80 -30 -74 -16 -68 -2C-68 -86 -46 -122 0 -122C46 -122 68 -86 68 -2C74 -16 80 -30 108 0C80 28 -80 28 -108 0Z" fill="none" stroke="#e2231a" stroke-width="16" stroke-linejoin="round"/>`) : ''}</g>`
        mu(mo(h, hinh))
        // Tua phải đỡ mũ (mũ ngửa thì đáy quay xuống, chót tua đỡ dưới đáy).
        const am = tron1((ta - 3.0) / 0.3)
        if (am > 0.01) {
          const a = (g * PI) / 180, day = [C_[0] + 118 * S(a), C_[1] - 118 * C(a)]
          const tip = tron2([C_[0] + 76, C_[1] + 14], [day[0] - 20, day[1] - 6], tron1((ta - 3.4) / 0.35))
          const [X0] = Mm.raSan(p, [0, 0])
          const uo = dua * (1 - cat)
          chuyen(T[1], Mm, p, 1, am, tron2([X0 + 196, 850], [X0 + 150, 946], uo), tip)
        } else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Chót tua vắt dưới đáy mũ.
        if (ta > 3.75) { const a = (g * PI) / 180; dayMu(mo(h, cuon(C_[0] + 116 * S(a), C_[1] - 116 * C(a), g + 160, Mm))) } else dayMu('')
        let o = ''
        // Mồ hôi vì khát.
        if (ta < 2.4) o += giot(Mm.raSan(p, [-30, -70])[0] - 24, Mm.raSan(p, [-30, -70])[1] + 30 * ((ta * 1.4) % 1), 1.2, '#4aa3df')
        // Nghĩ tới cái cốc, rồi gạch đi.
        const bn = nay((ta - 1.45) / 0.3) * (1 - tron1((ta - 2.4) / 0.2))
        const coc = (c) => ha('M-46 -52H40L30 56Q28 64 20 64H-28Q-36 64 -38 56Z', c) + net('M40 -28C76 -30 74 30 34 30', c, 16)
        o += bongNghi(230, 300, 270, 230, bn, coc('#4aa3df') + (ta > 1.95 ? G(70, 52, 0, 0.75 * nay((ta - 1.95) / 0.25), cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18)) : ''), [130, 210])
        // Mũ cũng là cốc.
        const bn2 = nay((ta - 6.5) / 0.35)
        o += bongNghi(256, 250, 420, 220, bn2, G(-105, -10, 180, 0.8, muVe(0.9)) + net('M-12 -16H36M-12 18H36', M.muc, 16) + G(122, 0, 0, 0.9, coc('#4aa3df') + `<ellipse cx="-3" cy="-50" rx="40" ry="10" fill="#3fa9e8" stroke="#fffdf6" stroke-width="5"/>`), [110, 270])
        if (ta > 2.55 && ta < 3.1) o += chamThan(590, 470, nay((ta - 2.55) / 0.2))
        if (ta > 4.0 && ta < 4.6) o += chumSao([[560, 640, 24], [760, 660, 28]], ta, 1, '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 把: chộp lấy cái bánh, đem bỏ cả vào miệng ================= */
  // 0.3–1.5 mực tới bàn, mắt sáng · 1.6–2.0 tua chộp bánh · 2.0–3.5 giơ bánh, tua nháy đỏ · 3.6–4.3 bỏ cả vào miệng · 4.3–5.6 nhai · 5.7–hết sướng.
  NHAN_VAT.banh51h = vat49('Bánh kem', 210, 150, 'M-105 -18L-105 -100C-105 -135 -60 -150 0 -150C60 -150 105 -135 105 -100L105 -18C105 -6 92 0 80 0L-80 0C-92 0 -105 -6 -105 -18Z', '#ffb3c8')
  const congVien = () => nen('#d6ecff') + may(220, 160, 0.8) + may(800, 110, 0.6) + hop(-20, 720, 1044, 1044, 0, '#a9d97a') + net('M-20 720H1044', '#6fa844', 11) + [80, 420, 900].map((X) => cham(X, 694, 64, '#7fbf5a') + cham(X + 66, 708, 46, '#7fbf5a')).join('')
  CANH.把 = {
    lon: 1, dat: 940, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 190, y: 940, lon: 3.4, them: ['mieng 0 cuoi 1.6 cuoito 3.5 ha 4.4 cuoi 5.7 cuoito'] }, banh: { ai: 'banh51h', x: 710, y: 722 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.banh; anTay(p, 'T'); anTay(p, 'P'); b.dat = 0
      diBo(p, vai.muc.m, ta, 0.4, 1.4, 190, 458, 940)
      p.q += -0.08 * xung(ta, 1.6, 1.9) + 0.1 * xung(ta, 1.9, 2.2) + 0.03 * S(ta * 14) * (ta > 4.3 && ta < 5.6 ? 1 : 0) - 0.05 * xung(ta, 3.6, 4.2) + 0.1 * (tron1((ta - 4.2) / 0.2) - tron1((ta - 5.6) / 0.3))
      if (ta < 1.6) { p.gx = 0.9; p.gy = -0.3; if (ta > 1.0) p.mat = 'sao' } else if (ta < 3.6) { p.gx = 0.9; p.gy = -0.7 } else if (ta < 5.6) p.mat = 'vui'; else { p.mat = 'vui'; p.rot += 4 * S(ta * 5) }
      // Bánh: ở bàn, bị chộp giơ cao, chui vào miệng.
      const chop_ = tron1((ta - 2.0) / 0.45), an = tron1((ta - 3.6) / 0.6)
      const [mx, my] = vai.muc.m.raSan(p, [0, -30])
      let X = tron(710, 668, chop_), Y = tron(722, 610, chop_) - 60 * S(PI * chop_)
      X = tron(X, mx, an); Y = tron(Y, my + 30, an)
      toiCho(b, vai.banh.m, X, Y)
      b.hien = tron(1, 0.2, an) * (ta > 4.2 ? 0.001 : 1)
      b.rot += 5 * S(ta * 24) * (ta > 2.4 && ta < 3.5 ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x, x.sau), mieng = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x)], Td = tuaMau(x), o_ = lop(x)
      x.vai.banh.m.g.before(mieng)
      const vb = rieng(x, 'banh')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.banh
        sau(mo(h, congVien()))
        ban(mo(h, net('M630 790V934M800 790V934', '#8a5a30', 30) + hop(580, 750, 860, 800, 16, '#c98a4a', VD) + `<ellipse cx="710" cy="736" rx="140" ry="24" fill="#fffdf6" stroke="#9fc4e0" stroke-width="8"/>`))
        // Miệng há to nuốt bánh.
        const [mx, my] = Mm.raSan(p, [0, -30])
        const to = tron1((ta - 3.45) / 0.3) * (1 - tron1((ta - 4.15) / 0.2))
        sua1(mieng, to > 0.03 ? mo(h, `<ellipse cx="${f(mx)}" cy="${f(my + 24)}" rx="${f(92 * to)}" ry="${f(52 * to)}" fill="#8a1f2a" stroke="#fffdf6" stroke-width="10"/><ellipse cx="${f(mx)}" cy="${f(my + 24 + 30 * to)}" rx="${f(52 * to)}" ry="${f(18 * to)}" fill="#ef7a8a"/>`) : '')
        // Mặt bánh: kem trắng, dâu, mắt.
        const so_ = ta > 1.8 && ta < 3.6
        ve(mo(h, vb(b, mien('M-105 -100C-105 -135 -60 -150 0 -150C60 -150 105 -135 105 -100C92 -76 76 -96 60 -86C44 -70 30 -98 12 -92C-6 -84 -18 -104 -40 -92C-58 -80 -70 -102 -86 -90C-96 -82 -102 -88 -105 -100Z', '#fffdf6') + ha('M-24 -150C-44 -176 -14 -198 0 -180C14 -198 44 -176 24 -150C14 -136 -14 -136 -24 -150Z', '#e2402f', 6) + mien('M-12 -184L0 -172L12 -184L2 -190Z', '#3f8a3a') + mat2(0, -52, 34, 17, { gx: -0.8, gy: so_ ? 0.6 : 0.1, kieu: chop(ta, 0.4) }) + net(so_ ? 'M-12 -22Q0 -34 12 -22' : 'M-14 -28Q0 -14 14 -28', M.muc, 8))))
        // Tua chộp: vươn ra, ôm đáy bánh, nháy đỏ.
        const ra = tron1((ta - 1.6) / 0.35), ve_ = tron1((ta - 4.2) / 0.35)
        const [X0] = Mm.raSan(p, [0, 0])
        const [bx, by] = x.vai.banh.m.raSan(b, [0, -6])
        const nhay = ta > 2.0 && ta < 3.5
        const tha = [Mm.raSan(p, [42, -6]), Mm.raSan(p, [50, -30])]
        const u = ra * (1 - ve_)
        const tip = tron2(tha[0], [bx + 40 * b.hien, by + 4], u), khuyu = tron2(tha[1], [X0 + 215, 880 - 60 * tron1((ta - 2.0) / 0.45)], u)
        Td(Mm, p, vaiT(1), khuyu, tip, nhay && S(ta * 14) > -0.45 ? '#e2231a' : 'var(--muc)')
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (nhay) o += mo(chop3(ta) ? 1 : 0.15, net(`M${f(tip[0] + 74)} ${f(tip[1] - 6)}l48 -10M${f(tip[0] + 60)} ${f(tip[1] + 44)}l38 30M${f(tip[0] - 110)} ${f(tip[1] - 120)}l-36 -30M${f(tip[0] + 40)} ${f(tip[1] - 150)}l22 -40`, '#e2231a', 17))
        if (ta > 1.9 && ta < 2.4) o += chumSao([[830, 600, 40], [700, 500, 28]], ta, 1, '#f2a81a')
        if (ta > 4.4 && ta < 5.6) o += cham(f(mx - 62), f(my + 2), 22, '#e86a72') + cham(f(mx + 62), f(my + 2), 22, '#e86a72')
        if (ta > 5.8) for (let i = 0; i < 3; i++) { const w = ((ta - 5.8) * 0.8 + i / 3) % 1; o += tim(X0 + 180 + i * 34, 720 - w * 220, 0.8 * S(PI * w)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 被: đang đi thì bị chó nhảy lên giật mất xúc xích ================= */
  // 0.3–2.2 mực vui vẻ cầm xúc xích đi dạo · 1.2–2.6 chó lẻn tới · 2.7–3.2 chó nhảy giật · 3.2–4.2 chó tha đi
  // 3.4–7.0 mực đứng ngẩn, cả người nháy đỏ · 4.4–hết chó ngồi nhai.
  CANH.被 = {
    lon: 1, dat: 940, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 150, y: 940, lon: 3.4, them: ['mieng 0 cuoito 3.1 ha 6.6 meo'] }, cho: { ai: 'cho', x: 822, y: 940, lon: 4.5 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.cho; anTay(p, 'T'); anTay(p, 'P')
      diBo(p, vai.muc.m, ta, 0.3, 2.7, 150, 350, 940)
      if (ta < 2.9) { p.mat = 'vui'; p.rot += 3 * S(ta * 6) } else if (ta < 6.6) { p.mat = 'hoang' } else { p.mat = 'buon'; p.gx = 0.9 }
      p.rot += -12 * xung(ta, 3.05, 3.5); p.dy -= 30 * xung(ta, 3.08, 3.45); p.q += -0.09 * tron1((ta - 3.1) / 0.3) + 0.04 * tron1((ta - 6.6) / 0.5)
      // Chó: lẻn tới, rùn, nhảy, tha chạy.
      let X = tron(822, 764, tron1((ta - 1.3) / 1.2)), Y = 940
      const nhay = kep((ta - 2.75) / 0.75)
      X = tron(X, 650, muot(kep(nhay * 2))); X = tron(X, 752, tron1((ta - 3.2) / 0.9))
      Y -= 190 * S(PI * nhay) + 30 * Math.abs(S(ta * 12)) * (ta > 3.5 && ta < 4.1 ? 1 : 0) + 10 * Math.abs(S(ta * 10)) * (ta > 1.3 && ta < 2.5 ? 1 : 0)
      toiCho(c, vai.cho.m, X, Y)
      c.q += 0.14 * xung(ta, 2.45, 2.8) - 0.08 * xung(ta, 2.8, 3.3) + 0.04 * S(ta * 13) * (ta > 4.4 ? 1 : 0)
      c.lat = ta > 3.3 && ta < 4.3
      c.rot += -14 * xung(ta, 2.75, 3.25)
      if (ta < 0.4) c.hien = 1
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.cho.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      quayDuoc(Mc)
      const vc = rieng(x, 'cho')
      /** Xúc xích xiên que, gốc ở giữa que dưới. */
      const xucXich = (X, Y, g, k) => G(X, Y, g, k, net('M0 56V0', '#fffdf6', 24) + net('M0 56V0', '#d9a860', 14) + ha('M-32 -8C-42 -40 -38 -130 0 -136C38 -130 42 -40 32 -8C22 12 -22 12 -32 -8Z', '#b4492c') + net('M-18 -100l30 -12M-20 -68l34 -14M-18 -36l32 -13', '#8a2f1a', 9))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.cho
        sau(mo(h, congVien()))
        // Mực nháy đỏ khi bị giật mất.
        Mm.g.style.setProperty('--muc', h > 0.3 && ta > 3.3 && ta < 6.6 && chop3(ta * 0.8) ? '#d9342b' : '#1d1a16')
        const an = ta > 4.4
        let v = vc(c, mat2(-18, -54, 9.5, 5.6, { gx: ta < 3.3 ? -0.8 : -0.5, gy: ta < 2.7 ? -0.5 : 0.1, kieu: an ? 'vui' : 'tron' }))
        const tua_ = Mm.raSan(p, [62, -50])
        const lay = ta >= 3.05
        const mom = Mc.raSan(c, [-30, -30])
        v += lay ? xucXich(mom[0], mom[1], c.lat ? 80 : -80, ta > 4.6 ? Math.max(0.35, 1 - (ta - 4.6) * 0.3) : 1) : xucXich(tua_[0] + 8, tua_[1] - 18, 10 + 6 * S(ta * 6), 1)
        ve(mo(h, v))
        // Tua phải cầm que; bị giật rồi vẫn giơ nguyên.
        const [X0] = Mm.raSan(p, [0, 0])
        den(T[1], Mm, p, 1, [X0 + 170, 880], [tua_[0] + 4, tua_[1] + 14])
        if (!lay) v = ''
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (!lay) o += cuon(tua_[0] + 6, tua_[1] + 16, -10, Mm)
        if (ta > 2.8 && ta < 3.3) o += net('M760 600l50 -40M780 660h66M740 540l24 -52', '#8d8798', 14)
        if (ta > 3.6 && ta < 6.6) o += G(X0 + 10, 440, 0, nay((ta - 3.6) / 0.3), net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', '#fffdf6', 34) + net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', '#d9342b', 20) + cham(0, 50, 15, '#d9342b', 'stroke="#fffdf6" stroke-width="6"'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 于: đứng đúng vào hai dấu chân trên sàn ================= */
  // 0.3–1.2 ghim đỏ chỉ chỗ, mực tới · 1.4–2.4 đứng lệch, nhìn xuống · 2.5–3.0 nhảy đúng vào hai dấu · 3.1–hết dấu chân nháy đỏ.
  NHAN_VAT.ghim51h = vat49('Ghim chỗ', 160, 220, 'M0 0C-30 -60 -80 -92 -80 -140C-80 -184 -44 -220 0 -220C44 -220 80 -184 80 -140C80 -92 30 -60 0 0Z', '#e2402f')
  const CHO_X = 580, CHO_Y = 915
  CANH.于 = {
    lon: 1, dat: 940, D: 7.4,
    vai: { muc: { ai: 'muctinh', x: 170, y: 928, lon: 3.3, them: ['mieng 0 cuoi 1.5 ngang 2.3 ha 2.7 cuoi 3.3 cuoito'] }, ghim: { ai: 'ghim51h', x: CHO_X, y: 500 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ghim; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      diBo(p, vai.muc.m, ta, 0.4, 1.4, 170, 370, 928)
      const nhay = kep((ta - 2.5) / 0.55)
      if (ta >= 2.5) toiCho(p, vai.muc.m, tron(370, CHO_X, muot(nhay)), 928 - 150 * S(PI * nhay))
      p.q += 0.14 * xung(ta, 2.3, 2.55) - 0.08 * xung(ta, 2.55, 2.95) + 0.14 * rung(ta, 3.05, 22, 7)
      if (ta < 1.4) { p.gx = 0.8 } else if (ta < 1.9) { p.gx = 0.6; p.gy = 1 } else if (ta < 2.5) { p.gx = 0.9; p.gy = 0.9; p.mat = 'hoang' } else if (ta < 3.6) p.mat = 'vui'; else if (ta < 4.6) { p.gy = 1 } else p.mat = 'vui'
      q.dy -= 26 * Math.abs(S(ta * 4.5)) * (ta < 2.6 ? 1 : 0.35)
      q.q += 0.08 * rung(ta, 3.1, 20, 6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), dau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vg = rieng(x, 'ghim')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fdf0d8') + hop(120, 190, 340, 420, 16, '#bfe6ff', 'stroke="#fffdf6" stroke-width="16"') + net('M230 196V414M126 305H334', '#fffdf6', 10)
        s += hop(-20, 700, 1044, 1044, 0, '#d9a96a') + net('M-20 700H1044', '#a9733c', 12) + net('M-20 800H1044M160 704l-60 340M420 704l-20 340M680 704l30 340M930 704l70 340', '#c99456', 7)
        sau(mo(h, s))
        const dung_ = ta > 3.05, nhay = dung_ && chop3(ta * 0.7)
        const mau = dung_ ? (nhay ? '#e2231a' : '#ff8a7a') : '#8d8798'
        let d = ''
        for (const b of [-1, 1]) {
          const X = CHO_X + b * 110
          if (dung_) d += `<ellipse cx="${X}" cy="${CHO_Y}" rx="${nhay ? 116 : 106}" ry="${nhay ? 66 : 60}" fill="#ffe27a"/>`
          d += `<ellipse cx="${X}" cy="${CHO_Y}" rx="96" ry="50" fill="${mau}" stroke="#fffdf6" stroke-width="9"/>`
          d += [[-48, -6], [-18, -20], [20, -20], [50, -6], [0, 12]].map(([a, c]) => `<ellipse cx="${X + a}" cy="${CHO_Y + c}" rx="13" ry="8" fill="#fffdf6"/>`).join('')
        }
        dau(mo(h, d))
        ve(mo(h, vg(the.ghim, cham(0, -142, 38, '#fffdf6'))))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.9 && ta < 2.45) o += G(400, 470, 0, nay((ta - 1.9) / 0.25), net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', '#fffdf6', 34) + net('M-34 -36C-34 -84 36 -84 36 -40C36 -10 0 -16 0 14', '#4a3a5a', 20) + cham(0, 50, 15, '#4a3a5a', 'stroke="#fffdf6" stroke-width="6"'))
        if (dung_) o += mo(nhay ? 1 : 0.25, net(`M${CHO_X - 250} 866l-44 -22M${CHO_X - 254} 930h-52M${CHO_X + 250} 866l44 -22M${CHO_X + 254} 930h52`, '#e2231a', 17))
        if (ta > 3.1 && ta < 3.9) o += chumSao([[360, 560, 34], [810, 540, 40], [800, 700, 26]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 所: bản đồ khu phố, từng nơi lần lượt sáng ================= */
  // 0.3–1.0 mực tới xem bản đồ · 1.0 trạm y tế · 2.6 đồn công an · 4.2 nhà vệ sinh · 5.8–hết cả ba cùng sáng.
  NHAN_VAT.bando51h = vat49('Bản đồ phố', 960, 540, 'M-480 -514C-480 -530 -468 -540 -452 -540L452 -540C468 -540 480 -530 480 -514L480 -26C480 -10 468 0 452 0L-452 0C-468 0 -480 -10 -480 -26Z', '#e6efc8')
  const NOI = [200, 512, 824], BAT = [1.0, 2.6, 4.2]
  CANH.所 = {
    lon: 1, dat: 990, D: 8.0,
    vai: { bando: { ai: 'bando51h', x: 512, y: 590 }, muc: { ai: 'muctinh', x: 90 + 110, y: 990, lon: 3.2, them: ['mieng 0 cuoi 1.0 ha 1.6 cuoi 2.6 ha 3.2 cuoi 4.2 ha 4.8 cuoi 5.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.bando.dat = 0
      const u1 = tron1((ta - 1.9) / 0.6), u2 = tron1((ta - 3.5) / 0.6), u3 = tron1((ta - 5.3) / 0.6)
      toiCho(p, vai.muc.m, tron(tron(tron(200, 512, u1), 824, u2), 512, u3), 990)
      if ((u1 > 0 && u1 < 1) || (u2 > 0 && u2 < 1) || (u3 > 0 && u3 < 1)) { chanChay(p, ta * 2.3, 1); p.dy -= 7 * Math.abs(S(ta * 11)) }
      p.gy = -1; p.gx = ta < 0.9 ? 0.5 * S(ta * 5) : 0
      for (const t of BAT) p.dy -= 16 * xung(ta, t, t + 0.35)
      if (ta > 6.0) { p.mat = 'vui'; p.dy -= 12 * Math.abs(S(ta * 5)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vb = rieng(x, 'bando')
      const BIEU = [
        // Trạm y tế: chữ thập đỏ.
        { mai: '#2fa85a', ve: ha('M-16 -52H16V-20H48V12H16V44H-16V12H-48V-20H-16Z', '#e2402f', 6) },
        // Đồn công an: khiên xanh, sao trắng.
        { mai: '#2f5fc8', ve: ha('M0 -58L52 -40C52 10 34 40 0 56C-34 40 -52 10 -52 -40Z', '#2f5fc8', 6) + mien('M0 -36L9 -12L34 -11L14 5L21 29L0 15L-21 29L-14 5L-34 -11L-9 -12Z', '#fffdf6') },
        // Nhà vệ sinh: hai hình người.
        { mai: '#2a9d8f', ve: cham(-30, -40, 15, '#2a6fb0') + ha('M-50 -20H-10V14H-18V46H-27V18H-33V46H-42V14H-50Z', '#2a6fb0', 3) + cham(30, -40, 15, '#d9487a') + ha('M20 -20H40L56 20H40V46H33V20H27V46H20V20H4Z', '#d9487a', 3) + net('M0 -54V46', '#8d8798', 6) },
      ]
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fdf0d8') + net('M84 560V980M940 560V980', '#8a5a30', 28) + hop(-20, 955, 1044, 1044, 0, '#c9a474') + net('M-20 955H1044', '#a37f50', 10)
        sau(mo(h, s))
        // Đường phố, khu cỏ, sông trên bản đồ.
        let m = net('M-460 -110H460M-156 -520V-20M156 -520V-20M-460 -444H460', '#fffdf6', 40) + net('M-460 -56C-300 -96 -200 -24 -40 -60C120 -96 280 -30 460 -64', '#8fd0f2', 28)
        for (const [X, Y] of [[-410, -494], [-240, -494], [-60, -494], [90, -494], [260, -494], [400, -494], [-400, -170], [-200, -160], [100, -165], [380, -170]]) m += cham(X, Y, 24, '#8fc86a') + cham(X + 30, Y + 6, 18, '#8fc86a')
        let o = vb(the.bando, m)
        const ca = ta > 5.8
        NOI.forEach((X, i) => {
          const sang = ca || (ta > BAT[i] && ta < BAT[i] + 1.6), t = ca ? ta - 5.8 : ta - BAT[i]
          const k = sang ? 1 + 0.14 * nay(t / 0.3) + 0.03 * S(ta * 9) : 1
          let n = ''
          if (sang) n += cham(0, -10, 150, '#ffd34d') + cham(0, -10, 128, '#ffe98a')
          n += ha('M-96 -60H96V84Q96 96 84 96H-84Q-96 96 -96 84Z', sang ? '#fffdf6' : '#d9d6cc') + ha('M-116 -56L0 -138L116 -56Z', sang ? BIEU[i].mai : '#9a979f')
          n += G(0, 18, 0, 1, sang ? BIEU[i].ve : `<g opacity="0.45">${BIEU[i].ve}</g>`)
          o += G(X, 340, 0, k, n)
          if (sang) o += G(X, 176 - 16 * Math.abs(S(ta * 7)), 0, 0.42 * nay(t / 0.3), ha('M0 0C-30 -60 -80 -92 -80 -140C-80 -184 -44 -220 0 -220C44 -220 80 -184 80 -140C80 -92 30 -60 0 0Z', '#e2231a', 14) + cham(0, -142, 36, '#fffdf6'))
        })
        ve(mo(h, o))
        // Mực giơ chót tua chỉ lên nơi đang sáng.
        const chi = BAT.reduce((a, t) => Math.max(a, tron1((ta - t) / 0.3) * (1 - tron1((ta - t - 0.8) / 0.3))), 0)
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, Mm.raSan(p, [64, -42]), Mm.raSan(p, [56, -84])); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let q = ''
        if (ca) q += chumSao([[60, 200, 30], [360, 150, 36], [668, 500, 30], [966, 210, 34]], ta, tron1((ta - 5.8) / 0.3), '#f2a81a')
        o_(mo(h, q))
      }
    },
  }

  /* ================= 朝: ngôi nhà xoay tới khi cửa nhìn ra biển ================= */
  // 0.3–1.3 cửa nhìn vách đá, buồn · 1.3–1.9 quay sang phải · 2.1–2.7 lại quay trái · 3.0–3.6 quay phải, dừng
  // 3.8–hết mũi tên đỏ từ cửa chỉ ra biển.
  NHAN_VAT.nha51h = vat49('Nhà có mắt', 440, 500, 'M-190 0L-190 -300L-235 -290L-60 -500L90 -500L235 -290L190 -300L190 0Z', '#f4d9a6')
  const LAT_NHA = [1.3, 2.2, 3.1]
  CANH.朝 = {
    lon: 1, dat: 930, D: 7.8,
    vai: { nha: { ai: 'nha51h', x: 350, y: 930 }, muc: { ai: 'muctinh', x: 892, y: 886, lon: 2.0, them: ['mieng 0 cuoi 3.7 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const n = the.nha, p = the.muc; n.dat = 0; p.dat = 0; anTay(p, 'T'); anTay(p, 'P')
      // Xoay kiểu lật: bóp hẹp bề ngang, tới giữa thì đổi hướng, rồi nở ra.
      let huong = -1, hep = 1
      LAT_NHA.forEach((t0) => { const u = kep((ta - t0) / 0.55); if (u >= 0.5) huong = -huong; if (u > 0 && u < 1) hep = Math.max(0.1, Math.abs(C(PI * muot(u)))) })
      n.lat = huong < 0; n.hep = hep
      const xoay = LAT_NHA.some((t0) => ta > t0 && ta < t0 + 0.55)
      n.dy -= xoay ? 14 : 0
      n.q += 0.05 * rung(ta, 1.85, 20, 7) + 0.05 * rung(ta, 2.75, 20, 7) + 0.09 * rung(ta, 3.65, 22, 6)
      p.dy += 7 * S(ta * 3.2); p.rot += 4 * S(ta * 2.1); p.gx = -0.9
      if (ta > 3.9) p.mat = 'vui'
    },
    dung(x) {
      const Mn = x.vai.nha.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), phao = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      quayDuoc(Mn)
      const vn = rieng(x, 'nha')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, n = the.nha
        let s = nen('#d6ecff') + may(560, 130, 0.8) + cham(850, 190, 80, '#ffd34d', 'stroke="#fffdf6" stroke-width="10"')
        // Biển bên phải, đất bên trái, vách đá sát mép trái.
        s += hop(600, 640, 1044, 1044, 0, '#3f9fd9') + net('M600 640H1044', '#fffdf6', 10)
        for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const X = 660 + i * 150 + (j % 2) * 60 + 16 * S(ta * 1.8 + j), Y = 700 + j * 80; s += net(`M${f(X - 34)} ${Y}q17 -16 34 0t34 0`, '#bfe6ff', 9) }
        s += mien('M660 640L760 636L720 560Z', '#fffdf6') + mien('M640 644H790L770 662H662Z', '#e2402f')
        s += mien('M-20 340C40 350 50 420 80 470C110 530 96 620 130 700C150 770 130 860 160 930L-20 940Z', '#8f97a3', VT)
        s += mien('M-20 910H620C640 960 680 990 700 1044H-20Z', '#efd9a0') + net('M-20 910H618', '#c9a86a', 10)
        sau(mo(h, s))
        const ngon = ta > 3.7, chan_ = ta < 1.3 || (ta > 2.5 && ta < 3.1)
        // Nhà: hông tối bên trái, mặt tiền có cửa lớn bên phải (toạ độ lúc nhìn sang phải).
        let c = hop(-188, -298, -64, -2, 4, '#d9b77c') + hop(-158, -230, -96, -150, 8, '#8fc4e6', 'stroke="#fffdf6" stroke-width="7"')
        c += ha('M-235 -290L-60 -500L90 -500L235 -290Z', '#c4472c') + net('M-60 -494L-66 -292', '#9a2f1a', 10)
        c += net('M-64 -296V-4', '#c49a5a', 9)
        c += ha('M46 0V-150Q46 -186 108 -186Q170 -186 170 -150V0Z', '#8a5a30', 9) + cham(144, -82, 11, '#ffd34d') + net('M108 -180V-6', '#6b4224', 6)
        c += mat2(62, -244, 52, 30, { gx: 0.9, gy: chan_ ? 0.6 : 0, kieu: ngon && ta > 4.4 ? 'vui' : LAT_NHA.some((t0) => ta > t0 && ta < t0 + 0.55) ? 'nham' : chop(ta, 0.2) })
        c += net(chan_ ? 'M-18 -108Q4 -128 26 -108' : ngon ? 'M-24 -120Q4 -84 32 -120' : 'M-18 -112H26', M.muc, 11)
        ve(mo(h, vn(n, c)))
        // Phao bơi quanh mực.
        const [mx, my] = Mm.raSan(p, [0, -14])
        phao(mo(h, `<path d="M${f(mx - 92)} ${f(my)}C${f(mx - 92)} ${f(my + 62)} ${f(mx + 92)} ${f(my + 62)} ${f(mx + 92)} ${f(my)}" fill="none" stroke="#fffdf6" stroke-width="54" stroke-linecap="round"/><path d="M${f(mx - 92)} ${f(my)}C${f(mx - 92)} ${f(my + 62)} ${f(mx + 92)} ${f(my + 62)} ${f(mx + 92)} ${f(my)}" fill="none" stroke="#e2402f" stroke-width="40" stroke-linecap="round" stroke-dasharray="46 40"/>`))
        thaTua(T[0], Mm, p, -1)
        const vay = tron1((ta - 4.0) / 0.3)
        if (vay > 0.01) chuyen(T[1], Mm, p, 1, vay, Mm.raSan(p, [52, -50]), Mm.raSan(p, [46 + 8 * S(ta * 9), -92])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (LAT_NHA.some((t0) => ta > t0 && ta < t0 + 0.6)) { o += may(150, 920, 0.45, '#fdf0d0') + may(540, 930, 0.5, '#fdf0d0') + net('M110 440C200 372 500 372 590 440M590 440l-6 -44M590 440l-44 -2M590 960C500 1010 200 1010 110 960M110 960l6 34M110 960l44 -6', '#8d8798', 14) }
        const mt = tron1((ta - 3.8) / 0.5)
        if (mt > 0.02) { const nhay = chop3(ta * 0.7), x1 = tron(556, 762, mt); o += muiTen(`M548 850H${f(x1)}M${f(x1 - 46)} 806L${f(x1 + 4)} 850L${f(x1 - 46)} 894`, nhay ? '#e2231a' : '#ff8a7a', 34) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 依: gấu túi con ôm chặt lưng mẹ, mẹ đi đâu con theo đó ================= */
  // 0.4–2.2 mẹ đi sang phải · 2.2–3.0 dừng nhai lá · 3.0 quay đầu · 3.2–5.2 đi sang trái, nhảy qua đá · 5.4–hết ngồi ngủ, con vẫn ôm, tua con nháy đỏ.
  const GAU = 'M-210 -165C-210 -240 -130 -285 -30 -285C10 -285 40 -280 56 -268C50 -290 40 -300 36 -312C10 -350 40 -385 74 -378C102 -372 112 -352 108 -336C128 -342 154 -342 176 -336C172 -352 184 -376 214 -378C250 -382 276 -346 248 -310C244 -298 236 -296 236 -294C254 -272 248 -200 222 -170C200 -140 170 -132 150 -130C140 -70 80 -45 -30 -45C-130 -45 -210 -90 -210 -165Z'
  NHAN_VAT.gautui51h = vat49('Gấu túi mẹ', 480, 385, GAU, '#959fac')
  const DAT_G = 900
  CANH.依 = {
    lon: 1, dat: DAT_G, D: 8.0,
    vai: { me: { ai: 'gautui51h', x: 320, y: DAT_G } },
    dien: [],
    sua(the, ta, vai) {
      const q = the.me; q.dat = 0
      let X = tron(320, 610, tron1((ta - 0.4) / 1.8))
      X = tron(X, 380, tron1((ta - 3.3) / 1.9))
      const nhay = kep((ta - 4.0) / 0.6)
      toiCho(q, vai.me.m, X, DAT_G - 130 * S(PI * nhay))
      const di = (ta > 0.4 && ta < 2.2) || (ta > 3.3 && ta < 5.2 && !(nhay > 0 && nhay < 1))
      if (di) { q.dy -= (9 * Math.abs(S(ta * 9))) / vai.me.m.s; q.rot += 1.6 * S(ta * 9) }
      q.lat = ta > 3.1
      q.hep = ta > 2.9 && ta < 3.3 ? Math.max(0.15, Math.abs(C((PI * (ta - 2.9)) / 0.4))) : 1
      const ngoi = tron1((ta - 5.3) / 0.5)
      q.q += 0.09 * ngoi + 0.02 * S(ta * 2.4) * ngoi + 0.1 * xung(ta, 4.55, 4.85) - 0.05 * xung(ta, 4.05, 4.4)
    },
    dung(x) {
      const Mg = x.vai.me.m, sau = lop(x, x.sau), chan = el(x.truoc, 'g'), ve = lop(x), o_ = lop(x)
      Mg.g.before(chan); quayDuoc(Mg)
      const vg = rieng(x, 'me')
      const la = (X, Y, g, k = 1) => G(X, Y, g, k, ha('M0 0C-26 24 -30 70 0 108C30 70 26 24 0 0Z', '#4f9a62', 6) + net('M0 8V88', '#8fc88a', 6))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.me
        const di = (ta > 0.4 && ta < 2.2) || (ta > 3.3 && ta < 5.2)
        const ngoi = tron1((ta - 5.3) / 0.5)
        let s = nen('#dff2e6') + may(200, 140, 0.7)
        // Cây bạch đàn bên phải.
        s += mien('M936 910C926 700 940 460 920 120L1000 110C990 420 990 700 1004 910Z', '#c9a882', VT) + net('M934 300C880 330 870 360 862 392', '#a9855c', 20)
        s += [[960, 120, 30], [900, 100, -30], [1000, 190, -10], [930, 170, 20], [860, 392, 14], [884, 388, -22]].map(([a, b, g]) => la(a, b, g, ta > 2.55 && a === 860 ? 0.001 : 1)).join('')
        s += hop(-20, DAT_G - 30, 1044, 1044, 0, '#c9a474') + net(`M-20 ${DAT_G - 30}H1044`, '#8fb060', 26)
        s += mien('M420 884C420 830 460 810 500 816C546 806 574 840 570 884Z', '#9aa0ab', VT)
        sau(mo(h, s))
        // Bốn chân, bước luân phiên.
        const buoc = (i) => (di ? S(ta * 9 + i * PI) : 0)
        const chanVe = [[-150, 0], [-70, 1], [50, 1], [130, 0]].map(([a, i], k) => { const u = buoc(i), dx = 26 * u, dy = -Math.max(0, C(ta * 9 + i * PI)) * (di ? 22 : 0); const d = `M${a} -110L${f(a + dx + 14 * ngoi)} ${f(-24 + dy)}`; return net(d, '#fffdf6', 68) + net(d, k % 3 ? '#7d8794' : '#8a94a1', 56) }).join('')
        sua1(chan, mo(h, vg(q, chanVe)))
        // Mặt mẹ, rồi con bám trên lưng.
        const ngu = ta > 5.7, nhay = ta > 4.0 && ta < 4.7
        let c = mien('M-192 -148C-170 -90 -90 -58 -10 -62C-60 -80 -150 -100 -192 -148Z', '#e6e2dc')
        c += cham(74, -346, 22, '#e8b4bc') + cham(214, -346, 22, '#e8b4bc')
        c += mat2(146, -258, 44, 17, { gx: 0.7, gy: ta > 2.2 && ta < 3.0 ? 0.4 : 0, kieu: ngu || (ta > 2.3 && ta < 2.9) ? 'vui' : chop(ta, 0.3) })
        c += `<ellipse cx="150" cy="-214" rx="27" ry="37" fill="#35303a"/><ellipse cx="141" cy="-230" rx="8" ry="11" fill="#fffdf6" opacity="0.7"/>`
        c += net(ta > 2.3 && ta < 3.0 ? `M136 -160Q150 ${f(-150 + 10 * S(ta * 18))} 164 -160` : 'M128 -164Q150 -148 172 -164', M.muc, 8)
        const lac = di ? 4 * S(ta * 9 + 1) : 0
        let con = ha('M-166 -296C-166 -360 -120 -392 -80 -388C-30 -392 -2 -350 -6 -296C-10 -240 -60 -222 -92 -226C-140 -226 -166 -250 -166 -296Z', '#c3cad4')
        con += cham(-116, -440, 34, '#c3cad4', 'stroke="#fffdf6" stroke-width="7"') + cham(4, -440, 34, '#c3cad4', 'stroke="#fffdf6" stroke-width="7"') + cham(-116, -440, 16, '#e8b4bc') + cham(4, -440, 16, '#e8b4bc')
        con += cham(-56, -388, 70, '#c3cad4', 'stroke="#fffdf6" stroke-width="7"')
        con += mat2(-56, -402, 30, 14, { gx: 0.8, gy: nhay ? 0.5 : 0, kieu: nhay ? 'nham' : ngu ? 'vui' : chop(ta, 1.4) })
        con += `<ellipse cx="-54" cy="-372" rx="16" ry="21" fill="#35303a"/>`
        // Hai chi trước của con ôm vòng xuống lưng mẹ.
        const om = ta > 5.4 && chop3(ta * 0.7), mauOm = om ? '#e2231a' : '#aab3bf'
        for (const d of [`M-128 -316C-172 -290 -186 -250 -166 -206`, `M-24 -306C30 -306 42 -260 26 -222`]) con += net(d, '#fffdf6', 46) + net(d, mauOm, 34)
        c += `<g transform="rotate(${f(lac)} -80 -250)">${con}</g>`
        ve(mo(h, vg(q, c)))
        let o = ''
        const [mx, my] = Mg.raSan(q, [170, -160])
        if (ta > 2.35 && ta < 3.0) o += la(mx + 14, my - 6, -60 + 8 * S(ta * 16), 0.8)
        if (ta > 4.55 && ta < 5.0) o += may(Mg.raSan(q, [-150, 0])[0], DAT_G - 10, 0.4, '#fdf0d0') + may(Mg.raSan(q, [120, 0])[0], DAT_G - 10, 0.4, '#fdf0d0')
        if (ta > 5.8) { const [a, b] = Mg.raSan(q, [-60, -460]); for (let i = 0; i < 3; i++) { const w = ((ta - 5.8) * 0.7 + i / 3) % 1; o += tim(a - 40 + i * 50 + 18 * S(w * 7), b - 10 - w * 200, 0.9 * S(PI * w)) } }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 及: đỡ kịp cái cốc sát mặt đất ================= */
  // 0.3–1.2 mèo khều cốc trên bàn · 1.2–3.0 cốc rơi (chậm dần), mực lao tới · 3.0–5.3 đỡ kịp, cách đất chút xíu (vạch đỏ) · 5.4–hết đứng dậy, cười.
  NHAN_VAT.coc51h = vat49('Cốc có mắt', 170, 180, 'M-80 -180L80 -180L72 -22C70 -6 60 0 46 0L-46 0C-60 0 -70 -6 -72 -22Z', '#f2901f')
  const DAT_C = 940
  CANH.及 = {
    lon: 1, dat: DAT_C, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 860, y: DAT_C, lon: 3.3, them: ['mieng 0 cuoi 1.25 ha 3.1 ngang 4.4 ha 4.9 cuoi 5.6 cuoito'] }, coc: { ai: 'coc51h', x: 330, y: 562 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.coc; anTay(p, 'T'); anTay(p, 'P'); c.dat = 0
      const lao = tron1((ta - 1.8) / 1.15), day_ = tron1((ta - 5.3) / 0.5)
      toiCho(p, vai.muc.m, tron(tron(860, 712, lao), 742, day_), DAT_C - 60 * S(PI * kep((ta - 1.8) / 1.0)))
      p.rot += -20 * lao * (1 - day_); p.q += 0.22 * lao * (1 - day_) - 0.08 * xung(ta, 1.4, 1.8) + 0.08 * xung(ta, 5.75, 6.1)
      if (ta > 1.25 && ta < 3.0) { p.mat = 'hoang' } else if (ta < 1.25) { p.gx = -0.9; p.gy = -0.6 } else if (ta < 4.4) { p.gx = -0.9; p.gy = 0.6; p.mat = 'do' } else if (ta < 5.4) p.mat = 'buon'; else p.mat = 'vui'
      // Cốc: lắc trên mép bàn, lộn xuống, chậm lại khi sát đất, được đỡ.
      const roi = ta > 1.2
      let X = tron(330, 372, tron1((ta - 0.85) / 0.35)), Y = 562
      if (roi) { X = moc(ta, [[1.2, 372], [1.7, 430], [3.0, 450], [9, 450]]); Y = moc(ta, [[1.2, 562], [1.7, 630], [2.2, 772], [3.0, 850], [9, 850]]) }
      X = tron(X, 548, day_); Y = tron(Y, 770, day_)
      toiCho(c, vai.coc.m, X, Y)
      c.rot += roi ? moc(ta, [[1.2, 12], [1.7, 70], [2.3, 38], [3.0, 0], [9, 0]]) : 12 * tron1((ta - 1.0) / 0.2) + 6 * S(ta * 30) * xung(ta, 0.9, 1.2)
      c.q += 0.1 * rung(ta, 3.0, 24, 7)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.coc.m, sau = lop(x, x.sau), meo = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vc = rieng(x, 'coc')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.coc
        let s = nen('#fdf0d8') + hop(640, 170, 900, 420, 16, '#bfe6ff', 'stroke="#fffdf6" stroke-width="16"') + net('M770 176V414M646 295H894', '#fffdf6', 10)
        s += hop(-20, DAT_C - 8, 1044, 1044, 0, '#c9a474') + net(`M-20 ${DAT_C - 8}H1044`, '#8a6a44', 12)
        s += net(`M70 590V${DAT_C - 8}M270 590V${DAT_C - 8}`, '#8a5a30', 30) + hop(20, 562, 410, 606, 10, '#c98a4a', VD)
        sau(mo(h, s))
        // Mèo ngồi trên bàn, chìa chân khều cốc.
        const kheu = tron1((ta - 0.6) / 0.35) * (1 - tron1((ta - 1.5) / 0.4)) + 0.25 * xung(ta, 0.3, 0.55)
        const ngo = ta > 1.3
        let m = net(`M62 540C10 540 14 470 ${f(44 + 10 * S(ta * 3))} 440`, '#fffdf6', 40) + net(`M62 540C10 540 14 470 ${f(44 + 10 * S(ta * 3))} 440`, '#9a7ab8', 28)
        m += ha('M60 562C54 490 80 450 130 450C180 450 204 490 198 562Z', '#9a7ab8') + ha('M70 410L76 326L116 362Q130 358 144 362L184 326L190 410C190 450 164 472 130 472C96 472 70 450 70 410Z', '#9a7ab8')
        m += mat2(130, 402, 28, 15, { gx: ngo ? 0.8 : 0.9, gy: ngo ? 0.9 : 0.2, kieu: chop(ta, 0.8) }) + mien('M121 428H139L130 440Z', '#e8708a') + net('M112 448q9 9 18 0q9 9 18 0', M.muc, 5)
        const paw = `M172 516Q${f(196 + 20 * kheu)} 520 ${f(188 + 62 * kheu)} ${f(546 - 36 * kheu)}`
        m += net(paw, '#fffdf6', 46) + net(paw, '#b290d0', 34)
        meo(mo(h, m))
        const so_ = ta > 1.0 && ta < 3.0
        ve(mo(h, vc(c, net('M78 -142C132 -146 130 -54 72 -52', '#fffdf6', 38) + net('M78 -142C132 -146 130 -54 72 -52', '#f2901f', 24) + mien('M-79 -168H79L78 -146H-78Z', '#fffdf6') + mat2(0, -100, 32, 19, { gy: so_ ? 0.6 : 0.2, kieu: ta > 5.4 ? 'vui' : chop(ta, 0.2) }) + net(so_ ? 'M-14 -46Q0 -66 14 -46' : ta > 3.0 && ta < 4.6 ? 'M-16 -52H16' : 'M-20 -58Q0 -34 20 -58', M.muc, 10))))
        // Tua trái chìa ra đỡ dưới đáy cốc.
        const ra = tron1((ta - 2.1) / 0.75)
        const [cx, cy] = Mc.raSan(c, [0, 0]), [X0] = Mm.raSan(p, [0, 0])
        if (ra > 0.01) chuyen(T[0], Mm, p, -1, ra, [tron(X0 - 120, cx + 70, 0.5), cy + 84], [cx - 46, cy + 10]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        // Cốc bóng đổ và khoảng hở tí xíu tới đất: hai vạch đỏ, mũi tên hai đầu.
        const ke = tron1((ta - 3.0) / 0.25) * (1 - tron1((ta - 5.3) / 0.25))
        if (ta > 1.3 && ta < 5.3) o += bong(cx, DAT_C - 8, 40 + 40 * kep((cy - 560) / 312), '#000', 0.25)
        if (ke > 0.02) {
          const Xk = cx - 124, y0 = cy + 6, y1 = DAT_C - 10
          const d = `M${f(Xk - 46)} ${f(y0)}H${f(Xk + 46)}M${f(Xk - 46)} ${f(y1)}H${f(Xk + 46)}M${Xk} ${f(y0 + 8)}V${f(y1 - 8)}M${Xk - 14} ${f(y0 + 24)}L${Xk} ${f(y0 + 8)}L${Xk + 14} ${f(y0 + 24)}M${Xk - 14} ${f(y1 - 24)}L${Xk} ${f(y1 - 8)}L${Xk + 14} ${f(y1 - 24)}`
          o += mo(ke, net(d, '#fffdf6', 28) + net(d, chop3(ta * 0.7) ? '#e2231a' : '#ff8a7a', 15))
        }
        if (ta > 1.8 && ta < 2.8) { const [a, b] = Mm.raSan(p, [34, -50]); o += net(`M${f(a + 60)} ${f(b - 40)}h90M${f(a + 70)} ${f(b + 20)}h120M${f(a + 56)} ${f(b + 80)}h80`, '#b9a68a', 16) }
        if (ta > 3.1 && ta < 4.5) o += giot(Mm.raSan(p, [36, -80])[0] + 24, Mm.raSan(p, [36, -80])[1] + 24 * ((ta * 1.3) % 1), 1.3, '#4aa3df')
        if (ta > 4.4 && ta < 5.3) { const u = (ta - 4.4) / 0.9; o += mo(1 - u * u, may(Mm.raSan(p, [0, 0])[0] + 190 + 40 * u, 760 - 70 * u, 0.3 + 0.2 * u)) }
        if (ta > 5.8) o += tichXanh(820, 500, 0.9 * nay((ta - 5.8) / 0.3))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 将: tên lửa sắp phóng, còn trên bệ ================= */
  // 0.8 số 3 · 2.2 số 2 · 3.6 số 1 rồi giữ: khói phụt, tên lửa rung, mực bịt tai chờ. Không bay lên.
  NHAN_VAT.tenlua51h = vat49('Tên lửa', 300, 580, 'M-85 -40L-85 -150L-150 -90L-150 0L-85 -40L-85 -400C-85 -480 -50 -540 0 -580C50 -540 85 -480 85 -400L85 -40L150 0L150 -90L85 -150L85 -40Z', '#f6f2e8')
  const TL_X = 660, TL_Y = 852
  CANH.将 = {
    lon: 1, dat: 940, D: 7.8,
    vai: { ten: { ai: 'tenlua51h', x: TL_X, y: TL_Y }, muc: { ai: 'muctinh', x: 230, y: 940, lon: 3.3, them: ['mieng 0 cuoi 2.3 ha 3.6 meo'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, r = the.ten; anTay(p, 'T'); anTay(p, 'P'); r.dat = 0
      const no = tron1((ta - 3.6) / 2.2)
      r.dx += 7 * S(ta * 47) * no; r.q += 0.012 * S(ta * 31) * no
      if (ta < 3.6) { p.gx = ta < 0.8 ? 0.9 : ta % 1.4 < 0.9 ? 0.9 : -0.2; p.gy = -0.6 } else p.mat = 'chat'
      p.q += 0.11 * tron1((ta - 3.2) / 0.6) + 0.015 * S(ta * 25) * no
      p.dx += 3 * S(ta * 30) * no; p.rot += -4 * tron1((ta - 3.4) / 0.5)
      for (const t of [0.8, 2.2, 3.6]) p.dy -= 10 * xung(ta, t, t + 0.3)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), lua = el(x.truoc, 'g'), ve = lop(x), khoi = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.ten.m.g.before(lua)
      const vr = rieng(x, 'ten')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, r = the.ten
        const no = tron1((ta - 3.6) / 2.2)
        let s = nen('#cfe4ff') + may(560, 130, 0.6) + hop(-20, 910, 1044, 1044, 0, '#c9b08a') + net('M-20 910H1044', '#8a7454', 11)
        // Tháp đỡ và bệ phóng.
        s += net('M880 900V250M960 900V250', '#c4572c', 20) + net('M880 270L960 370L880 470L960 570L880 670L960 770L880 870', '#c4572c', 13) + net('M880 420H752M880 640H752', '#8d8798', 22)
        s += hop(480, 856, 860, 920, 12, '#8d8798', VD)
        sau(mo(h, s))
        // Lửa nhỏ mới nhen dưới đáy.
        const lv = tron1((ta - 4.4) / 0.6)
        sua1(lua, lv > 0.02 ? mo(h, `<g transform="translate(${f(TL_X)} ${TL_Y - 36})">${ha(`M-50 0C-60 ${f(30 + 20 * S(ta * 23))} -20 ${f(40 * lv)} 0 ${f(64 * lv + 8 * S(ta * 31))}C20 ${f(40 * lv)} 60 ${f(30 - 20 * S(ta * 23))} 50 0Z`, '#f2801f', 7)}</g>`) : '')
        const nhay = ta > 3.6
        let c = ha('M-85 -400C-85 -480 -50 -540 0 -580C50 -540 85 -480 85 -400Q0 -424 -85 -400Z', '#e2402f')
        c += ha('M-85 -150L-150 -90L-150 0L-85 -40Z', '#e2402f') + ha('M85 -150L150 -90L150 0L85 -40Z', '#e2402f') + hop(-85, -100, 85, -70, 0, '#e2402f')
        c += mat2(0, -340, 38, 26, { gx: ta < 3.6 ? -0.8 : 0, gy: ta < 3.6 ? 0.2 : -0.8, kieu: ta > 5.4 ? 'nham' : chop(ta, 0.3) })
        c += ta > 3.6 ? net('M-20 -288q10 -10 20 0t20 0', M.muc, 8) : net('M-18 -292Q0 -276 18 -292', M.muc, 9)
        c += cham(0, -200, 46, '#8fd0f2', 'stroke="#c4572c" stroke-width="12"') + net('M-18 -214q8 -12 22 -10', '#fffdf6', 9)
        ve(mo(h, vr(r, c)))
        // Khói phụt ra hai bên bệ.
        let k = ''
        if (ta > 3.6) for (let i = 0; i < 9; i++) {
          const b = i % 2 ? 1 : -1, w = ((ta - 3.6) * 0.75 + i / 9) % 1
          const manh = tron(0.55, 1, no)
          k += mo(Math.min(1, (1 - w) * 2) * tron1((ta - 3.6) / 0.25), may(TL_X + b * (50 + w * 180 * manh), 868 - 44 * S(w * PI) + (i % 3) * 14, (0.4 + 0.6 * w) * manh, i % 3 ? '#fffdf6' : '#e3e0e8'))
        }
        khoi(mo(h, k))
        // Hai tua bịt hai bên đầu.
        const bit = tron1((ta - 3.0) / 0.45)
        for (const b of [-1, 1]) {
          const Tn = T[(b + 1) / 2]
          if (bit > 0.01) chuyen(Tn, Mm, p, b, bit, Mm.raSan(p, [b * 62, -34]), Mm.raSan(p, [b * 27, -63])); else thaTua(Tn, Mm, p, b)
        }
        // Bảng đếm ngược trên cọc.
        const so_ = ta < 2.2 ? '3' : ta < 3.6 ? '2' : '1'
        const t0 = ta < 2.2 ? 0.8 : ta < 3.6 ? 2.2 : 3.6
        const kn = 1 + 0.16 * xung(ta, t0, t0 + 0.3) + (ta > 4.0 ? 0.05 * Math.max(0, S(ta * 9)) : 0)
        let o = net('M420 330V906', '#6d6872', 22) + G(330, 230, 0, kn, hop(-118, -128, 118, 128, 30, '#fffdf6', `stroke="${so_ === '1' && chop3(ta * 0.7) ? '#e2231a' : '#3b3540'}" stroke-width="18"`) + (so_ ? so(0, 4, so_, 186) : ''))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 即: đổ nước sôi, "ting" là chín, ăn ngay ================= */
  // 0.3–0.9 nhấc ấm · 0.9–1.7 rót · 1.7 "ting" chín, kim đồng hồ mới nhích một nấc · 2.4–5.8 ăn ngay · 6.0–hết sướng.
  NHAN_VAT.tomi51h = vat49('Cốc mì', 260, 230, 'M-130 -230L130 -230L102 -20C100 -6 90 0 76 0L-76 0C-90 0 -100 -6 -102 -20Z', '#f6f2e8')
  const MI_X = 700, MI_Y = 940
  CANH.即 = {
    lon: 1, dat: MI_Y, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 340, y: MI_Y, lon: 3.3, them: ['mieng 0 cuoi 1.75 ha 2.6 ngang 3.0 cuoito 6.0 cuoito'] }, mi: { ai: 'tomi51h', x: MI_X, y: MI_Y } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.mi; anTay(p, 'T'); anTay(p, 'P'); c.dat = 0
      const toi_ = tron1((ta - 2.1) / 0.45)
      toiCho(p, vai.muc.m, tron(340, 420, toi_), MI_Y)
      if (ta < 1.7) { p.gx = 0.9; p.gy = 0.1 } else if (ta < 2.3) { p.mat = 'sao' } else if (ta < 6.0) p.mat = ta % 1.0 < 0.55 ? 'vui' : null; else p.mat = 'vui'
      if (ta > 2.3 && ta < 2.6) p.gx = 0.9
      p.q += 0.04 * S(ta * 13) * (ta > 2.9 && ta < 5.9 ? 1 : 0) + 0.05 * rung(ta, 6.0, 20, 6)
      if (ta > 6.0) p.rot += 5 * S(ta * 5)
      c.q += 0.13 * rung(ta, 1.7, 24, 7)
      c.dy -= (22 * xung(ta, 1.7, 2.0)) / vai.mi.m.s
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), nap = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const vc = rieng(x, 'mi')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.mi
        const ting = ta > 1.7
        let s = nen('#ffe9c9') + hop(-20, MI_Y - 20, 1044, 1044, 0, '#c9a474') + net(`M-20 ${MI_Y - 20}H1044`, '#a37f50', 11)
        // Đồng hồ treo tường: kim mới nhích một nấc.
        const kim = tron1((ta - 0.9) / 0.8) * (PI / 6)
        const CX = 800, CY = 250
        s += net(`M${CX} ${CY - 178}V${CY - 140}`, '#6d6872', 10) + cham(CX, CY - 180, 14, '#8a5a30')
        s += cham(CX, CY, 140, '#fffdf6', 'stroke="#3b3540" stroke-width="20"') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = (i * PI) / 6; return cham(f(CX + 108 * C(a)), f(CY + 108 * S(a)), i % 3 ? 6 : 10, '#3b3540') }).join('')
        const nhay = ta > 1.7 && ta < 3.4 && chop3(ta * 0.7)
        if (kim > 0.01) s += mien(`M${CX} ${CY}L${CX} ${CY - 122}A122 122 0 0 1 ${f(CX + 122 * S(kim))} ${f(CY - 122 * C(kim))}Z`, nhay ? '#e2231a' : '#ff8a7a')
        s += net(`M${CX} ${CY}L${f(CX + 118 * S(kim))} ${f(CY - 118 * C(kim))}`, M.muc, 14) + cham(CX, CY, 14, M.muc)
        sau(mo(h, s))
        // Nắp cốc: đậy hờ, bật ra khi chín.
        const bat = tron1((ta - 1.7) / 0.3)
        const [lx, ly] = [MI_X + 130 + 40 * bat, MI_Y - 232 - 6 * bat]
        nap(mo(h, G(lx, ly, tron(0, 62, bat), 1, ha('M-268 -8C-268 -30 8 -30 8 -8L8 4L-268 4Z', '#e2402f'))))
        // Cốc mì: vành đỏ, mắt, sợi mì.
        const day_ = kep((ta - 1.0) / 0.7), con = 1 - kep((ta - 2.9) / 2.9)
        let m = ''
        if (ting && con > 0.05) m += [-80, -40, 0, 40, 80].map((X, i) => net(`M${X - 30} -230C${X - 30} ${f(-230 - 90 * con)} ${X + 30} ${f(-230 - 90 * con)} ${X + 30} -230`, '#f2c23c', 17)).join('') + (ta < 5.4 ? cham(-50, f(-236 - 40 * con), 30, '#fffdf6') + cham(-50, f(-236 - 40 * con), 14, '#f2a81a') + mien(`M30 ${f(-250 - 40 * con)}h46v24h-46Z`, '#6fb04a') : '')
        m += hop(-136, -238, 136, -212, 12, '#e2402f', 'stroke="#fffdf6" stroke-width="7"')
        m += mien('M-116 -128H116L108 -66H-108Z', '#e2402f')
        m += mat2(0, -174, 40, 23, { gx: ta < 1.7 ? -0.6 : -0.8, gy: ta < 1.7 ? -0.8 : 0, kieu: ting && ta < 2.6 ? 'vui' : ta > 6.0 ? 'vui' : chop(ta, 0.6) })
        m += net(ting ? 'M-26 -46Q0 -16 26 -46' : 'M-18 -36H18', M.muc, 10)
        ve(mo(h, vc(c, m)))
        // Ấm nước và đũa.
        let o = ''
        const nhac = tron1((ta - 0.35) / 0.5), rot_ = tron1((ta - 0.8) / 0.25) * (1 - tron1((ta - 1.6) / 0.2)), dat = tron1((ta - 1.9) / 0.35)
        const AX = tron(tron(540, 560, nhac), 920, dat), AY = tron(tron(MI_Y - 90, 600, nhac), MI_Y - 84, dat) - 170 * S(PI * dat)
        const am = ha('M-80 -40C-80 -90 80 -90 80 -40L90 50C90 74 70 84 50 84H-50C-70 84 -90 74 -90 50Z', '#4aa3df') + net('M-50 -76C-52 -140 52 -140 50 -76', '#fffdf6', 34) + net('M-50 -76C-52 -140 52 -140 50 -76', '#3b3540', 20) + ha('M74 -20L140 -52L150 -34L86 26Z', '#4aa3df') + cham(0, -80, 16, '#3b3540')
        const goc_ = 36 * rot_
        o += G(AX, AY, goc_, tron(1, 0.72, dat), am)
        if (ta > 1.0 && ta < 1.65) {
          const a = (goc_ * PI) / 180, voiX = AX + 145 * C(a) + 43 * S(a), voiY = AY + 145 * S(a) - 43 * C(a)
          const d = `M${f(voiX)} ${f(voiY)}Q${f(MI_X - 10)} ${f(voiY + 6)} ${MI_X} ${MI_Y - 236}`
          o += net(d, '#fffdf6', 32) + net(d, '#8fd0f2', 18) + `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="7" stroke-linecap="round" stroke-dasharray="22 40" stroke-dashoffset="${f(-ta * 300)}"/>`
        }
        // Hơi bốc.
        if (ta > 1.2) for (let i = 0; i < 3; i++) { const w = (ta * 0.8 + i / 3) % 1; o += mo(S(PI * w) * (ta > 6.2 ? 0 : 1), net(`M${590 + i * 70} ${f(640 - w * 110)}q-22 -26 0 -50t0 -50`, '#fffdf6', 16)) }
        // Đũa kẹp sợi mì đưa lên miệng.
        const dua = tron1((ta - 2.45) / 0.35) * (1 - tron1((ta - 5.85) / 0.25))
        const [mx, my] = Mm.raSan(p, [6, -39])
        const hut = (ta * 1.35) % 1, KX = tron(MI_X - 70, mx + 78, muot(Math.min(1, hut * 1.8))), KY = tron(MI_Y - 290, my - 6, muot(Math.min(1, hut * 1.8)))
        if (dua > 0.02) {
          o += mo(dua, net(`M${f(mx + 4)} ${f(my + 4)}Q${f((mx + KX) / 2)} ${f(Math.max(my, KY) + 40)} ${f(KX)} ${f(KY + 6)}Q${f(KX + 56)} ${f(KY + 26)} ${MI_X - 30} ${MI_Y - 244}`, '#f2c23c', 15))
          o += mo(dua, net(`M${f(KX - 8)} ${f(KY - 6)}L${f(KX + 96)} ${f(KY - 92)}M${f(KX + 4)} ${f(KY + 14)}L${f(KX + 116)} ${f(KY - 62)}`, '#fffdf6', 24) + net(`M${f(KX - 8)} ${f(KY - 6)}L${f(KX + 96)} ${f(KY - 92)}M${f(KX + 4)} ${f(KY + 14)}L${f(KX + 116)} ${f(KY - 62)}`, '#8a5a30', 13))
        }
        const [X0] = Mm.raSan(p, [0, 0])
        const cam = tron1((ta - 0.3) / 0.3) * (1 - tron1((ta - 2.0) / 0.3))
        let tip = null, khuyu = null, u = 0
        if (cam > 0.01) { u = cam; tip = [AX - 40, AY - 96]; khuyu = [X0 + 170, 800] }
        else if (dua > 0.01) { u = dua; tip = [KX + 98, KY - 70]; khuyu = [X0 + 190, KY + 40] }
        if (tip) chuyen(T[1], Mm, p, 1, u, khuyu, tip); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        if (cam > 0.9) o += cuon(tip[0], tip[1], -12, Mm)
        if (dua > 0.9) o += cuon(tip[0], tip[1], -40, Mm, 0.9)
        // "Ting": chuông lóe.
        if (ta > 1.7 && ta < 3.0) {
          const k = nay((ta - 1.7) / 0.25)
          o += G(480, 300, 10 * S(ta * 20) * (ta < 2.3 ? 1 : 0), k, ha('M0 -90C46 -90 62 -50 62 -10C62 22 74 36 86 50H-86C-74 36 -62 22 -62 -10C-62 -50 -46 -90 0 -90Z', '#f2b632', 9) + cham(0, 68, 20, '#f2b632', 'stroke="#fffdf6" stroke-width="7"') + cham(0, -96, 13, '#f2b632')) + net('M380 250l-40 -24M376 320h-50M580 250l40 -24M584 320h50', '#f2801f', 16)
        }
        if (ta > 1.7 && ta < 2.6) o += chumSao([[520, 560, 40], [830, 590, 36], [660, 500, 30]], ta, 1, '#f2a81a')
        if (ta > 6.1) for (let i = 0; i < 3; i++) { const w = ((ta - 6.1) * 0.8 + i / 3) % 1; o += tim(X0 + 200 + i * 40, 640 - w * 220, 0.8 * S(PI * w)) }
        o_(mo(h, o))
      }
    },
  }
}
