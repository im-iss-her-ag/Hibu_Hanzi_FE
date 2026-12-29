/* CHỮ TRỪU TƯỢNG · 50. Di chuyển, được mất, biến hóa   (giao-viec-22.md)
   Mẻ 10: 巴 凭 容 参 复 效 益 反. Hàm nhỏ ở đầu chép từ tt-50c.js. */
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

  /* ================= 规: bảng nội quy bể bơi, đang chạy đọc xong thì đi chậm ================= */
  /** Mắt của đồ vật: ẩn mắt mặc định, vẽ bằng mat2 trong toạ độ riêng của món. */
  const matDo = (x, k, q, X, Y, d, r, o) => { const m = x.vai[k].m; m.matG.style.display = 'none'; return q.hien < 0.01 ? '' : theo(m, q, mat2(X, Y, d, r, o)) }
  const VD = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const giotLe = (x, y, k) => giot(x, y, k, '#4aa3df')
  const chamThan = (x, y, k) => G(x, y, 0, k, cham(0, 0, 58, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + net('M0 -30V8', '#8a1f16', 18) + cham(0, 32, 10, '#8a1f16'))
  /* ---------- Mực nhỏ vẽ tay (đám đông): giống hệt mực của engine, gốc ở chân ---------- */
  const THAN_M = mantle(NHAN_VAT.muctinh.than), W_CHAN = rongTay(5.3, 3.9, 0), W_TAY = rongTay(4.9, 3.9, 0.8)
  const mini = (x, y, k, { ao, gx = 0, gy = 0, mat = 'tron', lat = 1, pha_ = null, rot = 0 } = {}) => {
    const tua_ = [0, 1, 2, 3, 4].map((i) => { const j = i - 2, X = j * 8.4, b = pha_ === null ? 0 : S(pha_ + i * 2.2); return khucTua([X, -30], [X * 1.06 + b * 3, -14], [X * 1.3 + b * 7, -4.4 - Math.abs(j) * 0.8 - Math.max(0, b) * 6], W_CHAN) })
    tua_.push(khucTua([-22, -26], [-50, -30], [-42, -6], W_TAY), khucTua([22, -26], [50, -30], [42, -6], W_TAY), THAN_M)
    const vien = tua_.map((d) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${f(12 / k)}" stroke-linejoin="round"/>`).join('')
    const ruot = tua_.map((d) => `<path d="${d}" fill="#1d1a16"/>`).join('')
    const E = [-13, 13].map((X) => mat === 'vui' ? `<path d="M${X - 7} -50Q${X} -61 ${X + 7} -50" fill="none" stroke="#fffdf6" stroke-width="4" stroke-linecap="round"/>` : cham(X + gx * 3, -52 + gy * 3, 8.2, '#fffdf6') + cham(X + gx * 6, -52 + gy * 6, 3.8, '#1d1a16')).join('')
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${r2(k * lat)} ${r2(k)})">${vien}${ruot}${ao ? aoMau(ao) : ''}${E}</g>`
  }

  /* ================= 巴: giẫm phải kẹo cao su, kéo mãi không dứt ================= */
  NHAN_VAT.keo50 = vat49('Kẹo cao su', 280, 80, 'M-140 0C-150 -30 -110 -50 -80 -46C-70 -80 -20 -88 6 -68C34 -92 96 -80 92 -44C130 -48 152 -20 140 0Z', '#ff6fa8')
  const DAT_B = 940, KX = 540
  CANH.巴 = {
    lon: 1, dat: DAT_B, D: 7.6,
    vai: { keo: { ai: 'keo50', x: KX, y: DAT_B }, muc: { ai: 'muctinh', x: 220, y: DAT_B - 6, lon: 3.3, them: ['mieng 0 cuoi 1.3 o 2.3 ngang 2.8 meo 3.8 ngang 4.6 o 5.8 cuoi 6.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.keo; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      const di = tron1((ta - 0.45) / 0.75)
      const nang = moc(ta, [[0, 0], [1.6, 0], [2.0, 150], [2.2, 165], [2.32, 0], [2.8, 0], [3.35, 300], [3.6, 290], [3.8, 0], [9, 0]])
      const len_ = tron1((ta - 1.2) / 0.15)
      toiCho(p, vai.muc.m, tron(220, KX - 20, di), DAT_B - 6 - 40 * len_ - nang)
      if (di > 0 && di < 1) { chanChay(p, ta * 2.3, 1); p.dy -= 8 * Math.abs(S(ta * 11)) }
      p.dat = nang > 30 ? 0 : 1
      p.q += -0.0004 * nang + 0.16 * (rung(ta, 2.32, 24, 7) + rung(ta, 1.2, 20, 9))
      p.rot += 5 * S(ta * 17) * (nang > 100 ? 1 : 0)
      q.q += 0.18 * (rung(ta, 1.2, 22, 8) + rung(ta, 2.32, 24, 7) + rung(ta, 3.8, 24, 7)) - 0.0004 * nang
      if (ta < 1.2) p.gx = 0.8; else if (ta < 1.6) { p.gy = 0.9; p.mat = 'hoang' } else if (ta < 2.3) { p.gy = 0.9 } else if (ta < 2.8) { p.gy = 0.9; p.mat = null } else if (ta < 3.8) p.mat = 'chat'; else if (ta < 5.0) { p.gx = 0.8; p.gy = 0.7; if (ta > 4.4) p.mat = 'hoang' } else if (ta < 6.0) p.mat = 'do'; else p.mat = 'vui'
      if (ta > 5.0 && ta < 5.8) p.rot += 9 * S(ta * 13)
      if (ta > 6.4) p.rot += 5 * S(ta * 5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.keo.m, sau = lop(x, x.sau), day_ = el(x.truoc, 'g'), mat_ = lop(x), T = [tay2(x), tay2(x)], om_ = lop(x), o_ = lop(x)
      x.vai.keo.m.g.after(day_)
      const HONG = '#ff6fa8'
      /** Sợi kẹo dính liền hai đầu, thon ở giữa. */
      const soi = (A, B, w0, w1) => {
        const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, giua = Math.max(9, w0 * 0.55 - L * 0.06)
        const M_ = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 12]
        const d = `M${f(A[0] + nx * w0 / 2)} ${f(A[1] + ny * w0 / 2)}Q${f(M_[0] + nx * giua / 3)} ${f(M_[1] + ny * giua / 3)} ${f(B[0] + nx * w1 / 2)} ${f(B[1] + ny * w1 / 2)}L${f(B[0] - nx * w1 / 2)} ${f(B[1] - ny * w1 / 2)}Q${f(M_[0] - nx * giua / 3)} ${f(M_[1] - ny * giua / 3)} ${f(A[0] - nx * w0 / 2)} ${f(A[1] - ny * w0 / 2)}Z`
        return mien(d, HONG, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + cham(f(B[0]), f(B[1]), f(w1 * 0.55), HONG) + cham(f(A[0]), f(A[1]), f(w0 * 0.4), HONG) + `<path d="${d}" fill="${HONG}"/>`
      }
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.keo
        let s = nen('#d6ecff') + hop(-20, 560, 1044, DAT_B - 40, 0, '#e8c9a0') + net('M-20 560H1044', '#c9a474', 9) + [80, 330, 580, 830].map((X) => hop(X, 610, X + 150, 760, 10, '#bfe6ff', 'stroke="#fffdf6" stroke-width="10"')).join('')
        s += hop(-20, DAT_B - 40, 1044, 1044, 0, '#b9b4bf') + net(`M-20 ${DAT_B - 40}H1044`, '#8d8798', 11) + net([60, 300, 800].map((X) => `M${X} ${DAT_B - 36}l-40 100`).join(''), '#a39dab', 8)
        sau(mo(h, s))
        const nang = moc(ta, [[0, 0], [1.6, 0], [2.0, 150], [2.2, 165], [2.32, 0], [2.8, 0], [3.35, 300], [3.6, 290], [3.8, 0], [9, 0]])
        // Sợi từ kẹo lên chân mực.
        let d = ''
        const chan = Mm.raSan(p, [0, -14]), trai = [KX - 62, DAT_B - 36], phai = [KX + 56, DAT_B - 36]
        const bam = ta > 1.45 && ta < 5.85
        if (bam && nang > 8) d += soi(trai, [chan[0] - 34, chan[1]], 74, 40) + soi(phai, [chan[0] + 36, chan[1] + 4], 74, 40)
        // Gỡ bằng tua: dính luôn tua, rồi bốn dây.
        const go = tron1((ta - 3.85) / 0.3), keo_ = tron1((ta - 4.25) / 0.45), bon = tron1((ta - 4.95) / 0.3), het = tron1((ta - 5.75) / 0.25)
        const dauP = [tron(phai[0] + 30, KX + 190, keo_), tron(phai[1], 660, keo_)]
        const dauT = [tron(KX - 150, KX - 195, bon), tron(820, 690, bon)]
        if (go > 0.95 && het < 0.9) d += soi([phai[0] + 40, phai[1] + 6], [tron(dauP[0], chan[0] + 90, het), tron(dauP[1], chan[1], het)], 70, 30)
        if (bon > 0.01 && het < 0.9) {
          d += soi([trai[0] - 40, trai[1] + 6], [tron(tron(trai[0], dauT[0], bon), chan[0] - 60, het), tron(tron(trai[1], dauT[1], bon), chan[1], het)], 70, 30)
          const b1 = Mm.raSan(p, [-34, -92]), b2 = Mm.raSan(p, [34, -92])
          d += soi(trai, [tron(tron(trai[0], b1[0], bon), chan[0] - 30, het), tron(tron(trai[1], b1[1], bon), chan[1], het)], 56, 34) + soi(phai, [tron(tron(phai[0], b2[0], bon), chan[0] + 30, het), tron(tron(phai[1], b2[1], bon), chan[1], het)], 56, 34)
        }
        sua1(day_, mo(h, d))
        // Mắt kẹo.
        Mk.matG.style.display = 'none'
        mat_(mo(h, ta < 5.85 ? theo(Mk, q, mat2(-4, -40, 36, 15, { gx: ta < 1.2 ? -0.8 : 0, gy: -0.7, kieu: (ta > 1.2 && ta < 1.6) || (ta > 2.3 && ta < 2.7) ? 'nham' : ta > 4.9 ? 'vui' : chop(ta, 0.2) })) : ''))
        // Tua: gỡ kẹo thì dính luôn.
        if (go > 0.01 && het < 0.99) chuyen(T[1], Mm, p, 1, go * (1 - het), Mm.raSan(p, [78, -20]), dauP); else thaTua(T[1], Mm, p, 1)
        if (bon > 0.01 && het < 0.99) chuyen(T[0], Mm, p, -1, bon * (1 - het), Mm.raSan(p, [-78, -20]), dauT); else thaTua(T[0], Mm, p, -1)
        // Kẹo ôm chân.
        const om = nay((ta - 5.85) / 0.4)
        if (om > 0.01) {
          const [X, Y] = Mm.raSan(p, [0, 0])
          om_(mo(h, G(X, DAT_B, 0, 1, mien(`M-190 4C-200 -40 -150 ${f(-64 * om)} -112 ${f(-62 * om)}C-104 ${f(-118 * om)} -52 ${f(-108 * om)} -32 ${f(-80 * om)}C0 ${f(-66 * om)} 14 ${f(-66 * om)} 36 ${f(-82 * om)}C60 ${f(-112 * om)} 112 ${f(-112 * om)} 112 ${f(-62 * om)}C156 ${f(-66 * om)} 196 -36 190 4Z`, HONG, 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')) + G(X, DAT_B - 36, 0, om, mat2(0, 0, 38, 16, { kieu: 'vui' }) + net('M-24 16Q0 36 24 16', '#8a1f4a', 9) + cham(-66, 14, 11, '#ff9ec4') + cham(66, 14, 11, '#ff9ec4'))))
        } else om_('')
        let o = ''
        if (ta > 2.3 && ta < 2.75) o += net(`M${KX - 170} 880l-60 -24M${KX - 176} 920h-70M${KX + 170} 880l60 -24M${KX + 176} 920h70`, '#8a5a30', 14) + chumSao([[KX - 210, 790, 30], [KX + 210, 800, 34]], ta, 1, '#f2a81a')
        if (ta > 3.0 && ta < 3.75) o += net(`M${KX + 190} 420v70M${KX + 224} 450v70M${KX - 230} 440v70`, '#6d6872', 12)
        if (ta > 6.6) for (let i = 0; i < 3; i++) { const u = ((ta - 6.6) * 0.8 + i / 3) % 1; o += tim(KX + 190 + i * 40, 760 - u * 180, 0.75 * S(PI * u)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 凭: tựa lên lan can ban công ngắm hoàng hôn ================= */
  const LC = (() => { let d = 'M-440 -136L440 -136L440 -84L418 -84'; for (const X of [405, 324, 243, 162, 81, 0, -81, -162, -243, -324, -405]) d += `L${X + 13} -84L${X + 13} 0L${X - 13} 0L${X - 13} -84`; return d + 'L-440 -84Z' })()
  NHAN_VAT.lancan50 = vat49('Lan can', 880, 136, LC, '#8a5a38')
  const DAT_LC = 940
  CANH.凭 = {
    lon: 1, dat: DAT_LC, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 170, y: DAT_LC - 24, lon: 4.3, them: ['mieng 0 cuoi 1.55 o 2.1 cuoi 6.4 cuoito'] }, lan: { ai: 'lancan50', x: 512, y: DAT_LC } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, l = the.lan; anTay(p, 'T'); anTay(p, 'P'); l.dat = 0; p.dat = 0
      const ra = tron1((ta - 0.55) / 0.6), tua_ = tron1((ta - 1.15) / 0.4)
      toiCho(p, vai.muc.m, tron(170, 410, ra), DAT_LC - 24)
      if (ra > 0 && ra < 1) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 11)) }
      p.rot += 9 * tua_ + 1.2 * S(ta * 1.6) * tua_; p.dx += 9 * tua_
      p.gx = 0.85 * ra; p.gy = -0.15
      p.q += 0.07 * xung(ta, 1.55, 2.3)
      if (ta > 1.6 && ta < 2.2) p.mat = 'do'; else if (ta > 6.5) p.mat = 'vui'
      if (ta > 6.2) p.gy = -0.8
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ml = x.vai.lan.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const lan_ = tron1((ta - 2.0) / 4.0), toi_ = tron1((ta - 4.6) / 1.8)
        let s = nen(pha('#ffc98a', '#4a4f8a', toi_)) + hop(-20, 260, 1044, 520, 0, pha('#ffab72', '#6a5a98', toi_)) + hop(-20, 500, 1044, 960, 0, pha('#f78f70', '#8a6a98', toi_))
        s += cham(800, f(tron(330, 720, lan_)), 96, '#ffd34d', 'stroke="#fffdf6" stroke-width="10"')
        const trang = tron1((ta - 6.2) / 1.0)
        if (trang > 0.01) s += cham(884, f(tron(690, 180, trang)), 70, '#fdf1c0', 'stroke="#fffdf6" stroke-width="9"')
        const mau = pha('#a86a86', '#2f3360', toi_)
        let o_so = 0
        for (const [X, w, y] of [[-30, 150, 660], [120, 110, 560], [560, 130, 640], [690, 150, 520], [840, 100, 610], [940, 110, 700]]) {
          s += hop(X, y, X + w, DAT_LC, 10, mau, VT)
          for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) { const bat = ta > 2.0 + ((o_so++ * 7) % 36) * 0.11; s += hop(X + 20 + i * (w / 2), y + 28 + j * 66, X + 20 + i * (w / 2) + w / 2 - 40, y + 28 + j * 66 + 34, 6, bat ? '#ffe27a' : pha('#c98aa0', '#4a4f80', toi_)) }
        }
        // Cửa ban công bên trái.
        s += hop(30, 330, 250, DAT_LC, 16, '#ffe9b0', 'stroke="#8a5a38" stroke-width="22"')
        s += hop(-20, DAT_LC - 14, 1044, 1044, 0, '#c9a474') + net(`M-20 ${DAT_LC - 14}H1044`, '#8a6a44', 10)
        sau(mo(h, s))
        Ml.matG.style.display = 'none'
        let v = theo(Ml, the.lan, hop(-440, -40, 440, -16, 6, '#8a5a38', 'stroke="#fffdf6" stroke-width="6"') + net('M-428 -128H428', '#c08a5a', 10))
        const chop_ = xung(ta, 1.35, 1.95)
        if (chop_ > 0.02) v += theo(Ml, the.lan, mo(chop_, `<path d="M-440 -136H440V-84H-440Z" fill="none" stroke="#e2231a" stroke-width="18" stroke-linejoin="round"/>`))
        if (ta > 3.9) v += theo(Ml, the.lan, G(280, -110, 0, nay((ta - 3.9) / 0.3), mat2(0, 0, 30, 20, { gx: 0.7, gy: -0.3, kieu: ta > 6.6 ? 'vui' : chop(ta, 1.1) })))
        ve(mo(h, v))
        // Hai tua gác lên tay vịn, chót buông xuống trước.
        const tua_ = tron1((ta - 1.15) / 0.4)
        for (const b of [-1, 1]) { const Tn = T[(b + 1) / 2], [X] = Mm.raSan(p, [0, 0]); // Gốc tua đặt trên mức tay vịn để tua liền với thân, vắt qua tay vịn.
          if (tua_ > 0.01) voi(Tn, Mm, p, [b * tron(22, 21, tua_), tron(-26, -43, tua_)], tron2(Mm.raSan(p, [50 * b, -30]), [X + b * 160, 752], tua_), tron2(Mm.raSan(p, [42 * b, -6]), [X + b * 190, 852], tua_), 1); else thaTua(Tn, Mm, p, b) }
        let o = ''
        if (ta > 1.65 && ta < 2.7) { const u = (ta - 1.65) / 1.05; o += mo(1 - u * u, may(700 + 100 * u, 748 - 70 * u, 0.32 + 0.22 * u)) }
        for (let i = 0; i < 2; i++) { const u = (ta * 0.32 + i * 0.5) % 1; if (ta > 2.0) o += mo(S(PI * u), net(`M${f(-100 + u * 1100)} ${170 + i * 130}q50 -18 100 0t90 -6`, '#fffdf6', 12)) }
        o_(mo(h, o))
      }
    },
  }
  /* ================= 容: xe bé tí mà mực ra mãi không hết ================= */
  NHAN_VAT.xecon50 = vat49('Xe con', 350, 290, 'M-175 -60L-175 -230C-175 -274 -150 -290 -110 -290L110 -290C150 -290 175 -274 175 -230L175 -60C175 -44 162 -36 146 -36L-146 -36C-162 -36 -175 -44 -175 -60Z', '#ffb92e')
  const XE_Y = 700
  const O_DUNG = [[222, 810], [802, 810], [222, 975], [802, 975], [100, 810], [924, 810], [222, 650], [802, 650], [100, 975], [924, 975], [100, 650], [924, 650]]
  const GIO_RA = [0.85, 1.5, 2.1, 2.4, 2.65, 2.85, 3.1, 3.3, 3.5, 3.7, 3.9, 4.1]
  const AO_RA = ['#e2402f', '#2f7ac8', '#2fa85a', '#8a4fc8', '#f2801f', '#ff8ac0', '#2a9d8f', '#d9b12a', '#3f7fc9', '#c4572c', '#6fb04a', '#e2486a']
  CANH.容 = {
    lon: 1, dat: XE_Y, D: 7.8,
    vai: { xe: { ai: 'xecon50', x: 512, y: XE_Y }, voi: { ai: 'convoi', x: 512, y: 985, lon: 2.7 } },
    dien: [],
    sua(the, ta, vai) {
      const q = the.xe, v = the.voi; q.dat = 0
      for (const t of GIO_RA) q.q += -0.07 * xung(ta, t - 0.16, t + 0.02) + 0.06 * xung(ta, t, t + 0.18)
      q.q += -0.14 * xung(ta, 4.85, 5.3) + 0.1 * xung(ta, 5.25, 5.6) + (ta > 6.0 ? 0.035 * S((ta - 6.0) * 6.5) : 0)
      const ra = tron1((ta - 5.2) / 0.75)
      v.hien = ta < 5.2 ? 0.001 : tron(0.2, 1, ra)
      toiCho(v, vai.voi.m, 512, tron(664, 985, ra) - 130 * S(PI * ra))
      v.dat = ra > 0.95 ? 1 : 0
    },
    dung(x) {
      const Mx = x.vai.xe.m, sau = lop(x, x.sau), xe = el(x.truoc, 'g'), lu = el(x.truoc, 'g'), o_ = lop(x)
      x.vai.xe.m.g.after(xe); x.vai.voi.m.g.before(lu)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.xe
        let s = nen('#cdeaff') + may(190, 170, 0.9) + may(850, 130, 0.7) + hop(-20, 560, 1044, 1044, 0, '#a9d97a') + net('M-20 560H1044', '#6fa844', 11)
        s += `<ellipse cx="512" cy="${XE_Y + 4}" rx="210" ry="26" fill="#000" opacity="0.18"/>`
        sau(mo(h, s))
        Mx.matG.style.display = 'none'
        let c = ''
        for (const b of [-112, 112]) c += cham(b, -34, 42, '#322c30', 'stroke="#fffdf6" stroke-width="8"') + cham(b, -34, 17, '#d9dee6')
        c += hop(-142, -270, 142, -176, 26, '#cfeaff', 'stroke="#fffdf6" stroke-width="9"')
        const dem = GIO_RA.filter((t) => ta >= t).length
        c += mat2(0, -223, 58, 33, { gx: ta < 4.8 ? (dem % 2 ? -0.8 : 0.8) : 0, gy: ta < 4.8 ? 0.4 : ta < 6 ? 0.9 : -0.3, kieu: ta > 5.25 && ta < 5.55 ? 'nham' : ta > 6.6 ? 'vui' : chop(ta, 0.5) })
        c += hop(-168, -150, -128, -122, 9, '#fff3b0') + hop(128, -150, 168, -122, 9, '#fff3b0')
        // Cửa: đóng, mở, rồi bên trong sáng rộng mênh mông.
        const mo_ = tron1((ta - 0.55) / 0.25), sang = tron1((ta - 6.0) / 0.5)
        c += hop(-70, -164, 70, -40, 14, '#4a3220', 'stroke="#fffdf6" stroke-width="9"')
        // Khoang trong nới rộng gần hết thân xe: cả một vùng trời đất bên trong.
        const rong = tron(66, 160, sang), tr_ = tron(-160, -168, sang)
        if (sang > 0.01) c += mo(sang, hop(-rong, tr_, rong, -46, 14, '#bfe6ff', 'stroke="#fffdf6" stroke-width="9"') + mien(`M${f(-rong + 2)} -88Q${f(-rong * 0.5)} -122 0 -100Q${f(rong * 0.55)} -124 ${f(rong - 2)} -92V-48H${f(-rong + 2)}Z`, '#8fd06a') + mien(`M-9 -100L9 -100L${f(rong * 0.5)} -48H${f(-rong * 0.5)}Z`, '#f3d38c') + cham(f(rong * 0.66), -138, 15, '#ffd34d') + [[-0.62, -140, 0.2], [0.04, -150, 0.13], [-0.12, -122, 0.08]].map(([a, b, k]) => may(a * rong + 3 * S(ta * 2 + a * 9), b, k)).join('') + [-0.82, -0.56, 0.6, 0.84].map((a, i) => cham(f(a * rong), i % 2 ? -80 : -90, 11, '#3f7f3a')).join(''))
        if (mo_ < 0.99) c += `<g transform="translate(-70 0) scale(${r2(1 - mo_)} 1) translate(70 0)">${hop(-70, -164, 70, -40, 14, '#e8982a', 'stroke="#fffdf6" stroke-width="9"')}${cham(48, -100, 9, '#8a5a1a')}</g>`
        else c += `<g transform="translate(${f(66 - rong)} 0)">${mien('M-70 -164L-112 -148L-112 -54L-70 -40Z', '#e8982a', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')}</g>`
        // Bảng số trên nóc.
        const nhip_ = dem ? 1 + 0.18 * xung(ta, GIO_RA[dem - 1], GIO_RA[dem - 1] + 0.2) : 1
        c += net('M-40 -290v-24M40 -290v-24', '#8a5a1a', 13) + G(0, -374, 0, nhip_, hop(-92, -66, 92, 66, 24, '#fffdf6', 'stroke="#c4572c" stroke-width="11"') + so(0, 2, String(dem), 108))
        sua1(xe, mo(h, theo(Mx, q, c)))
        // Mực con ùa ra, xếp hàng hai bên.
        const ds = GIO_RA.map((t, i) => ({ i, t, u: kep((ta - t) / 0.45) })).filter((m) => ta >= m.t)
        ds.sort((a, b) => (a.u < 1) - (b.u < 1) || O_DUNG[a.i][1] - O_DUNG[b.i][1])
        const ve1 = ({ i, t, u }) => {
          const [X, Y] = O_DUNG[i], e = muot(u), k = tron(0.5, 1.2, e)
          return mini(tron(512, X, e), tron(XE_Y - 40, Y, e) - 50 * S(PI * u), k, { ao: AO_RA[i], mat: u >= 1 && (ta - t) % 2.2 > 1.6 ? 'vui' : 'tron', gx: X < 512 ? 0.7 : -0.7, rot: u < 1 ? (X < 512 ? -18 : 18) * S(PI * u) : 3 * S(ta * 5 + i) })
        }
        sua1(lu, mo(h, ds.map(ve1).join('')))
        let o = ''
        if (ta > 0.55 && ta < 0.85) o += chumSao([[400, 560, 36], [624, 560, 30]], ta, 1, '#f2a81a')
        if (ta > 5.2 && ta < 5.8) o += net('M320 620l-60 -40M704 620l60 -40M316 690h-70M708 690h70', '#f2801f', 15) + chamThan(880, 300, nay((ta - 5.2) / 0.2))
        if (sang > 0.5) o += chumSao([[420, 500, 30], [610, 530, 26]], ta, sang, '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 参: đứng canh nhịp rồi chạy vào nhảy dây cùng ================= */
  const DAT_NH = 920
  const phaDay = (t) => 2 * PI * (t < 6 ? t / 0.8 : 7.5 + (t - 6) / 0.45)
  const bat = (t) => Math.pow(Math.max(0, C(phaDay(t))), 0.6)
  CANH.参 = {
    lon: 1, dat: DAT_NH, D: 7.8,
    vai: {
      quayT: { ai: 'muctinh', x: 82, y: DAT_NH, lon: 1.9, them: ['mieng 0 cuoi 6 cuoito'] }, quayP: { ai: 'muctinh', x: 942, y: DAT_NH, lon: 1.9, them: ['mieng 0 cuoi 6 cuoito'] },
      n1: { ai: 'muctinh', x: 570, y: DAT_NH, lon: 2.1, them: ['mieng 0 cuoito'] }, n2: { ai: 'muctinh', x: 740, y: DAT_NH, lon: 2.1, them: ['mieng 0 cuoito'] },
      muc: { ai: 'muctinh', x: 258, y: DAT_NH, lon: 3.0, them: ['mieng 0 cuoi 0.6 ngang 3.1 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      for (const k in the) { anTay(the[k], 'T'); anTay(the[k], 'P') }
      const b = bat(ta)
      for (const k of ['n1', 'n2']) { const p = the[k]; p.dy -= (88 * b) / vai[k].m.s; p.q += 0.09 * Math.max(0, -C(phaDay(ta))) - 0.05 * b; p.mat = ta > 6 ? 'vui' : null }
      const p = the.muc, vao = tron1((ta - 2.62) / 0.45)
      toiCho(p, vai.muc.m, tron(258, 346, vao), DAT_NH)
      const nhun = ta > 0.6 && ta < 2.55 ? 1 : 0
      p.q += nhun * 0.08 * C(phaDay(ta)) + vao * (0.09 * Math.max(0, -C(phaDay(ta))) - 0.05 * b)
      p.dy -= (vao * 88 * b) / vai.muc.m.s + 30 * S(PI * vao)
      if (ta < 2.6) { p.gx = 0.9; p.gy = 0.5 * C(phaDay(ta)) } else p.mat = ta > 3.1 ? 'vui' : null
      for (const k of ['quayT', 'quayP']) { const s = k === 'quayT' ? 1 : -1; the[k].gx = 0.9 * s; the[k].rot += s * 6 * S(phaDay(ta)); if (ta > 6) the[k].mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), sauD = lop(x, x.sau), aoG = [], ve = lop(x), tayQ = el(x.truoc, 'g'), Th = [tay2(x, tayQ), tay2(x, tayQ)], To = ['n1', 'n2', 'muc'].map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      for (const [k, m] of [['quayT', '#8a4fc8'], ['quayP', '#8a4fc8'], ['n1', '#2a9d8f'], ['n2', '#f2801f'], ['muc', '#e2402f']]) { const g = el(x.truoc, 'g'); x.vai[k].m.g.after(g); aoG.push([k, m, g]) }
      const dayNgoai = el(x.truoc, 'g'); x.vai.muc.m.g.before(dayNgoai, tayQ) // tua quay nằm sau mực đứng chờ
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        const vao = tron1((ta - 2.62) / 0.45), fi = phaDay(ta)
        let s = nen('#ffe9c9') + may(240, 140, 0.8) + may(790, 200, 0.6) + hop(-20, 700, 1044, 1044, 0, '#c9a474') + net('M-20 700H1044', '#a37f50', 10)
        // Vùng sáng dưới chân nhóm: nới rộng ra khi mực vào.
        const cx = tron(655, 548, vao), rx = tron(190, 312, vao)
        s += `<ellipse cx="${f(cx)}" cy="${DAT_NH + 6}" rx="${f(rx + 26)}" ry="66" fill="#ffe27a" opacity="0.6"/><ellipse cx="${f(cx)}" cy="${DAT_NH + 6}" rx="${f(rx)}" ry="46" fill="#fff3b0" stroke="#fffdf6" stroke-width="9"/>`
        sau(mo(h, s))
        for (const [k, m, g] of aoG) sua1(g, mo(h, theo(x.vai[k].m, the[k], aoMau(m))))
        // Dây: đầu dây là đúng chót tua hai bạn quay.
        const tay_ = [[188 + 16 * C(fi), 792 + 34 * S(fi)], [836 - 16 * C(fi), 792 + 34 * S(fi)]]
        const cy = tron(180, 1003, (1 + C(fi)) / 2)
        const d = `M${f(tay_[0][0])} ${f(tay_[0][1])}C230 ${f(cy)} 794 ${f(cy)} ${f(tay_[1][0])} ${f(tay_[1][1])}`
        const day_ = net(d, '#fffdf6', 26) + net(d, '#2f7ac8', 14)
        const truoc = C(fi) > 0.55, cho = vao < 0.5
        sauD(mo(h, truoc ? '' : day_))
        // Lúc mực còn đứng ngoài, dây vòng ra trước vẫn nằm sau mực.
        ve(mo(h, truoc && !cho ? day_ : ''))
        sua1(dayNgoai, mo(h, truoc && cho ? day_ : ''))
        ;['quayT', 'quayP'].forEach((k, i) => { const m = x.vai[k].m, p = the[k], b = i ? -1 : 1; den(Th[i], m, p, b, m.raSan(p, [b * 52, -22]), tay_[i]); })
        ;['n1', 'n2', 'muc'].forEach((k, i) => { const m = x.vai[k].m, p = the[k]; const gio = k === 'muc' ? vao : 1; for (const b of [-1, 1]) { if (gio > 0.01) chuyen(To[i][(b + 1) / 2], m, p, b, gio * 0.8, m.raSan(p, [b * 45, -34]), m.raSan(p, [b * 46, -62 - 16 * bat(ta)])); else thaTua(To[i][(b + 1) / 2], m, p, b) } })
        let o = ''
        if (ta > 0.6 && ta < 2.55) { const n = Math.max(0, C(fi)); o += net(`M118 560v-${f(34 * n + 6)}M168 540v-${f(46 * n + 6)}`, '#f2801f', 14) }
        if (ta > 2.9 && ta < 3.6) o += chumSao([[250, 470, 40], [470, 440, 34], [360, 380, 28]], ta, 1, '#f2a81a')
        if (ta > 6.2) o += chumSao([[300, 240, 36], [520, 200, 30], [760, 260, 40]], ta, tron1((ta - 6.2) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 复: đồng hồ cúc cu, bốn lần y hệt ================= */
  NHAN_VAT.dongho50 = vat49('Đồng hồ cúc cu', 340, 440, 'M-150 0L-150 -300L-190 -290L0 -440L190 -290L150 -300L150 0Z', '#a8682f')
  const DH_Y = 550, LAN = [0.8, 2.4, 4.0, 5.6]
  CANH.复 = {
    lon: 1, dat: 985, D: 7.4,
    vai: { ho: { ai: 'dongho50', x: 512, y: DH_Y }, muc: { ai: 'muctinh', x: 512, y: 990, lon: 2.9, them: ['mieng 0 cuoi 1.25 o 1.6 cuoi 2.85 o 3.2 cuoi 4.45 o 4.8 cuoi 5.62 o 6.3 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.ho.dat = 0
      p.gy = -0.9
      for (const [i, t0] of LAN.entries()) { const t = ta - t0 - (i === 3 ? -0.45 : 0); const g = xung(t, 0.45, 0.62) + xung(t, 0.65, 0.82); p.q += 0.1 * g; p.dy += 7 * g }
      if (ta > 6.3) p.mat = 'vui'
    },
    dung(x) {
      const Mh = x.vai.ho.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const n = LAN.findIndex((t0) => ta >= t0 && ta < t0 + 1.6)
        const t = n < 0 ? -1 : ta - LAN[n]
        const lac = 16 * S(((ta - 0.8) / 0.8) * PI)
        let s = nen('#fdf0d8') + hop(-20, 960, 1044, 1044, 0, '#c9a474') + net('M-20 960H1044', '#a37f50', 10)
        // Quả lắc.
        s += `<g transform="translate(512 ${DH_Y - 10}) rotate(${f(lac)})">${net('M0 0V96', '#8a5a2a', 14)}${cham(0, 110, 30, '#f2c94c', 'stroke="#fffdf6" stroke-width="7"')}</g>`
        sau(mo(h, s))
        Mh.matG.style.display = 'none'
        const mo_ = t < 0 ? 0 : tron1(t / 0.18) * (1 - tron1((t - 1.1) / 0.18))
        const ra = t < 0 ? 0 : tron1((t - 0.18) / 0.2) * (1 - tron1((t - 0.9) / 0.2))
        const keu = t < 0 ? 0 : xung(t, 0.42, 0.62) + xung(t, 0.65, 0.85)
        let c = mien('M-190 -290L0 -440L190 -290L164 -268L0 -398L-164 -268Z', '#7a3f1e', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
        c += cham(0, -108, 90, '#fffdf6', 'stroke="#7a3f1e" stroke-width="14"') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = (i * PI) / 6; return cham(f(72 * C(a)), f(-108 + 72 * S(a)), i % 3 ? 4 : 7, '#7a3f1e') }).join('') + net('M0 -108V-166M0 -108l40 22', M.muc, 11) + cham(0, -108, 9, '#e2402f')
        c += hop(-60, -320, 60, -212, 30, '#3b2010', 'stroke="#fffdf6" stroke-width="8"')
        // Chim gỗ.
        if (ra > 0.01) c += G(0, tron(-262, -246, ra), 0, tron(0.35, 1.3, ra), net('M0 34v26', '#8a5a2a', 16) + mien('M-40 4C-44 -44 44 -44 40 4C40 36 20 44 0 44C-20 44 -40 36 -40 4Z', '#ffd34d', 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -10, 16, 12, {}) + mien(`M-15 8L0 ${f(12 - 6 * keu)}L15 8L0 ${f(20 - 4 * keu)}Z`, '#f2801f') + mien(`M-13 ${f(16 + 6 * keu)}L0 ${f(32 + 10 * keu)}L13 ${f(16 + 6 * keu)}Z`, '#f2801f') + net(`M-40 6q-22 ${f(-6 - 16 * keu)} -30 -2M40 6q22 ${f(-6 - 16 * keu)} 30 -2`, '#e8a52c', 13))
        // Hai cánh cửa nhỏ.
        for (const b of [-1, 1]) c += `<g transform="translate(${b * 60} 0) scale(${r2(Math.max(0.16, 1 - mo_))} 1) translate(${-b * 60} 0)">${hop(Math.min(0, b * 60), -320, Math.max(0, b * 60), -212, 8, '#c98a4a', 'stroke="#fffdf6" stroke-width="7"')}${cham(b * 14, -264, 7, '#5a3418')}</g>`
        ve(mo(h, theo(Mh, the.ho, c)))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let o = ''
        // Tiếng kêu.
        if (keu > 0.05) o += mo(keu, net('M400 270q-26 -26 -6 -62M362 290q-52 -48 -16 -108M624 270q26 -26 6 -62M662 290q52 -48 16 -108', '#e2801f', 14))
        // Lần thứ tư: mực kêu trước cả chim.
        const truoc_ = xung(ta, 5.55, 5.8) + xung(ta, 5.8, 6.05)
        if (truoc_ > 0.05) o += mo(truoc_, net('M372 752q-30 -28 -10 -66M330 772q-56 -52 -18 -112M652 752q30 -28 10 -66M694 772q56 -52 18 -112', '#6d5a48', 15))
        // Vòng mũi tên đỏ chạy đúng một vòng mỗi lần.
        if (t >= 0 && t < 1.56) {
          const u = kep(t / 1.36), R = 298, CY = 344, mo2 = 1 - tron1((t - 1.42) / 0.14)
          if (u > 0.01) {
            const P = (v) => { const a = -PI / 2 + v * PI * 2 * 0.985; return [512 + R * C(a), CY + R * S(a)] }
            let d = `M${P(0).map(f).join(' ')}`
            for (let i = 1; i <= 48; i++) d += `L${P((u * i) / 48).map(f).join(' ')}`
            const [a, b] = P(u), g = (u * 360 * 0.985)
            o += mo(mo2, net(d, '#fffdf6', 34) + net(d, '#e2231a', 20) + G(a, b, g, 1, mien('M-6 -40L52 0L-6 40Z', '#e2231a', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')))
          }
        }
        // Đếm số lần bằng chấm.
        for (let i = 0; i < 4; i++) { const xong = ta >= LAN[i] + 0.42; o += cham(58, 90 + i * 66, f(22 * (xong ? Math.max(1, 1.5 - (ta - LAN[i] - 0.42) * 2) : 1)), xong ? '#e2402f' : '#fffdf6', 'stroke="#8a7a5a" stroke-width="7"') }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 效: đúng một giọt nước giặt, vết bẩn mất hẳn ================= */
  NHAN_VAT.aotrang50 = vat49('Áo trắng', 500, 440, 'M-100 -440L-250 -372L-204 -262L-150 -286L-150 0L150 0L150 -286L204 -262L250 -372L100 -440Q0 -380 -100 -440Z', '#fbfcff')
  const AX = 600, AY = 740, GHE = 810
  const binh = (x, y, g) => G(x, y, g, 1, mien('M-34 -40H34Q48 -34 48 -16V52Q48 66 34 66H-34Q-48 66 -48 52V-16Q-48 -34 -34 -40Z', '#2f7ac8', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + hop(-17, -74, 17, -40, 6, '#e2402f', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 14, 24, '#fffdf6') + giot(0, 18, 0.75, '#4aa3df'))
  CANH.效 = {
    lon: 1, dat: 950, D: 7.6,
    vai: { ao: { ai: 'aotrang50', x: AX, y: AY }, muc: { ai: 'muctinh', x: 316, y: GHE, lon: 2.9, them: ['mieng 0 cuoi 0.6 ngang 1.5 meo 1.85 ngang 2.3 o 3.1 cuoito 5.6 cuoi 6.3 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, a = the.ao; anTay(p, 'T'); anTay(p, 'P'); a.dat = 0; p.dat = 0
      a.rot += 1.6 * S(ta * 2) + 4 * S(ta * 22) * (ta > 0.6 && ta < 1.45 ? 1 : 0) - 5 * rung(ta, 3.1, 14, 4)
      p.gx = ta < 4.4 ? 0.9 : ta < 5.6 ? 0.6 : 0; p.gy = ta < 4.4 ? -0.3 : ta < 5.6 ? -0.9 : ta < 6.3 ? -0.9 : 0
      p.rot += ta > 0.6 && ta < 1.45 ? 5 * S(ta * 22) : 0
      if (ta > 1.5 && ta < 1.85) p.mat = 'buon'; else if ((ta > 3.1 && ta < 4.4) || ta > 6.3) p.mat = 'vui'
      p.dy -= 9 * xung(ta, 6.3, 6.65)
    },
    dung(x) {
      const Ma = x.vai.ao.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ghe = lop(x, x.sau), ve = lop(x), tren = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, a = the.ao
        const sach = tron1((ta - 2.25) / 0.75)
        let s = nen('#bfe0ff') + may(840, 150, 0.7) + hop(-20, 930, 1044, 1044, 0, '#a9d97a') + net('M-20 930H1044', '#6fa844', 11)
        // Cọc và dây phơi.
        s += net('M74 940V270M980 940V270', '#fffdf6', 40) + net('M74 940V270M980 940V270', '#8a5a30', 26) + net('M74 286Q530 318 980 286', '#6b4224', 11)
        sau(mo(h, s))
        ghe(mo(h, hop(226, GHE, 406, GHE + 32, 12, '#c98a4a', VD) + net(`M250 ${GHE + 30}L232 936M382 ${GHE + 30}L400 936`, '#8a5a30', 24)))
        Ma.matG.style.display = 'none'
        const meu = ta < 3.0
        let c = [-78, 78].map((X) => hop(X - 13, -458, X + 13, -398, 6, '#e8a52c', 'stroke="#fffdf6" stroke-width="5"')).join('')
        c += net('M-100 -440Q0 -380 100 -440', '#c9d6ea', 12) + net('M-150 -286V-200M150 -286V-200M-150 -26H150', '#dbe4f2', 9)
        c += mat2(0, -316, 56, 27, { gy: meu ? 0.7 : 0, kieu: ta > 3.3 && ta < 4.4 ? 'vui' : ta > 0.6 && ta < 1.45 ? 'nham' : chop(ta, 0.6) })
        c += net(meu ? 'M-32 -238Q0 -266 32 -238' : 'M-36 -258Q0 -222 36 -258', M.muc, 11)
        if (meu) c += net('M-92 -356l40 -12M92 -356l-40 -12', M.muc, 10)
        // Vết bẩn nâu trên ngực, co lại rồi mất hẳn.
        const k = 1 - sach
        if (k > 0.01) c += G(-8, -128, 20 * sach, k, mien('M-84 -10C-96 -52 -52 -74 -24 -58C-4 -88 52 -74 52 -46C92 -44 104 4 72 22C92 58 40 80 12 60C-16 88 -74 66 -62 36C-102 36 -106 0 -84 -10Z', '#8a5a30') + cham(104, -56, 14, '#8a5a30') + cham(-104, 62, 11, '#8a5a30') + cham(-14, -6, 30, '#6b4224'))
        if (ta > 3.0) c += net('M-118 -224L-96 -270M-116 -168L-84 -238', '#cfe4ff', 16)
        ve(mo(h, theo(Ma, a, c)))
        const [sx, sy] = Ma.raSan(a, [-8, -128])
        let v = ''
        // Bọt lan.
        const bot = tron1((ta - 2.2) / 0.25) * (1 - tron1((ta - 3.0) / 0.25))
        if (bot > 0.01) for (let i = 0; i < 11; i++) { const g = i * 2.4, r = (30 + ((i * 37) % 70)) * tron1((ta - 2.2) / 0.5); v += cham(f(sx + C(g) * r), f(sy + S(g) * r * 0.8 - 30 * tron1((ta - 2.7) / 0.5)), f(bot * (18 + (i % 4) * 7)), '#fffdf6', 'stroke="#7cc8ee" stroke-width="6"') }
        // Miếng cọ và nước.
        const co = tron1((ta - 0.45) / 0.2) * (1 - tron1((ta - 1.45) / 0.2))
        const cx = sx - 74 + 34 * S(ta * 16), cy = sy + 24 + 30 * C(ta * 16)
        if (co > 0.01) { v += mo(co, hop(cx - 42, cy - 30, cx + 42, cy + 30, 14, '#ffd34d', VD) + giot(cx + 30, cy + 40 + 50 * ((ta * 2) % 1), 0.9, '#4aa3df') + giot(cx - 34, cy + 36 + 60 * ((ta * 2 + 0.5) % 1), 0.8, '#4aa3df')) }
        // Bình nước giặt và đúng một giọt.
        const cam = tron1((ta - 1.65) / 0.25) * (1 - tron1((ta - 2.3) / 0.25))
        const BX = 470, BY = 500
        if (cam > 0.01) v += mo(cam, binh(BX, BY, 118))
        const roi = kep((ta - 1.95) / 0.3)
        if (roi > 0 && roi < 1) v += giot(tron(BX + 72, sx, roi), tron(BY + 34, sy - 6, roi * roi), 1.5, '#1f8fe8')
        // Cuối: mực tự nhỏ một giọt lên đầu.
        const [dx, dy] = Mm.raSan(p, [0, -116])
        const tu = tron1((ta - 5.5) / 0.3) * (1 - tron1((ta - 6.3) / 0.25))
        const BX2 = dx + 92, BY2 = dy - 96
        if (tu > 0.01) v += mo(tu, binh(BX2, BY2, -122))
        const roi2 = kep((ta - 5.95) / 0.3)
        if (roi2 > 0 && roi2 < 1) v += giot(tron(BX2 - 72, dx, roi2), tron(BY2 + 36, dy, roi2 * roi2), 1.4, '#1f8fe8')
        tren(mo(h, v))
        if (co > 0.01) { chuyen(T[1], Mm, p, 1, co, Mm.raSan(p, [62, -44]), [cx - 40, cy + 6]); thaTua(T[0], Mm, p, -1) }
        else if (cam > 0.01) { chuyen(T[1], Mm, p, 1, cam, Mm.raSan(p, [72, -60]), [BX - 34, BY + 30]); thaTua(T[0], Mm, p, -1) }
        else if (tu > 0.01) { chuyen(T[1], Mm, p, 1, tu, Mm.raSan(p, [66, -84]), [BX2 + 6, BY2 + 38]); thaTua(T[0], Mm, p, -1) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        if (ta > 1.5 && ta < 1.85) o += dauX(880, 560, 0.75 * nay((ta - 1.5) / 0.15))
        if (ta > 3.0) o += chumSao([[370, 330, 36], [860, 420, 42], [800, 640, 28]], ta, tron1((ta - 3.0) / 0.3), '#ffc933')
        if (ta > 3.2 && ta < 4.45) o += tichXanh(890, 590, 0.85 * nay((ta - 3.2) / 0.3))
        // Hai ô trước, sau.
        const so_ = nay((ta - 4.4) / 0.35)
        if (so_ > 0.01) {
          const the_ = (X, ban, dau) => G(X, 126, 0, so_, hop(-120, -108, 120, 108, 22, '#fffdf6', `stroke="${ban ? '#e2402f' : '#2fa85a'}" stroke-width="12"`) + mien('M-34 -76L-86 -50L-70 -12L-52 -20L-52 74L52 74L52 -20L70 -12L86 -50L34 -76Q0 -56 -34 -76Z', '#eef3fb', 'stroke="#9fb4d4" stroke-width="7" stroke-linejoin="round"') + (ban ? cham(0, 20, 30, '#8a5a30') + cham(-20, 2, 14, '#8a5a30') + cham(22, 36, 16, '#8a5a30') : net('M-30 6L-6 30M-30 40L-20 50', '#cfe4ff', 11)) + dau)
          o += the_(300, 1, G(92, 76, 0, 0.7, dauX(0, 0, 1))) + the_(724, 0, G(92, 76, 0, 0.48, tichXanh(0, 0, 1))) + muiTen('M446 126H574', '#6d6872', 22) + net('M544 92L582 126L544 160', '#6d6872', 22)
        }
        // Mực sạch bóng.
        const bong_ = tron1((ta - 6.25) / 0.25)
        if (bong_ > 0.01) o += theo(Mm, p, mo(bong_, '<path d="M-22 -92Q-18 -106 -6 -114M-30 -66L-29 -74" stroke="#fffdf6" stroke-width="6" stroke-linecap="round" fill="none"/>')) + chumSao([[dx - 120, dy + 40, 40], [dx + 130, dy + 10, 34], [dx - 90, dy + 200, 30], [dx + 120, dy + 180, 26]], ta, bong_, '#ffc933')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 益: uống nước rau, sắc khoẻ dâng theo mức nước cạn ================= */
  NHAN_VAT.cocrau50 = vat49('Cốc nước rau', 230, 330, 'M-115 -330L115 -330L90 -16C90 -6 82 0 72 0L-72 0C-82 0 -90 -6 -90 -16Z', '#eaf7ff')
  const DAT_I = 920, CC = 710, XANHXAO = '#86a596'
  CANH.益 = {
    lon: 1, dat: DAT_I, D: 7.6,
    vai: { coc: { ai: 'cocrau50', x: CC, y: DAT_I }, muc: { ai: 'muctinh', x: 372, y: DAT_I, lon: 3.45, them: ['mieng 0 meo 0.7 o 3.0 cuoi 3.8 cuoito', 'maHong 2.8 7.6'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.coc.dat = 0
      const khoe = tron1((ta - 0.75) / 2.3)
      p.q += 0.14 * (1 - khoe) - 0.05 * xung(ta, 3.0, 3.6) + 0.02 * S(ta * 16) * (ta > 0.7 && ta < 3.0 ? 1 : 0)
      p.rot += -9 * (1 - tron1((ta - 1.6) / 1.4))
      const chay = tron1((ta - 5.55) / 0.3), v = (ta - 5.55) * 4.2
      let X = tron(372, 330, tron1((ta - 3.55) / 0.3))
      if (ta > 5.5) X = 330 + 140 * S(v) * chay
      toiCho(p, vai.muc.m, X, DAT_I)
      if (ta > 5.55) { p.dy -= 15 * Math.abs(S(v * 2)) * chay; p.rot += 9 * C(v) * chay; chanChay(p, ta * 2.6, chay) }
      if (ta < 0.7) { p.mat = 'buon' } else if (ta < 3.0) { p.gx = 0.9; p.gy = 0.6 } else if (ta < 3.8) p.mat = 'sao'; else if (ta < 5.5) { p.gx = -0.9; p.gy = -0.3; if (ta > 4.4) p.mat = 'vui' } else p.mat = 'vui'
      p.q += 0.07 * xung(ta, 4.1, 4.5)
      the.coc.rot += ta > 5.5 ? 4 * S(ta * 8) : 0
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.coc.m, sau = lop(x, x.sau), grad = el(x.sau, 'g'), nuoc = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const id = maId('khoe50'), lg = el(grad, 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0, y2: -118 })
      const stop = [0, 1, 2, 3].map(() => el(lg, 'stop', {}))
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.coc
        const khoe = tron1((ta - 0.75) / 2.3)
        // Sắc người: xanh xao phía trên mức, mực đậm khoẻ phía dưới.
        const u = khoe * 1.04
        ;[[0, '#1d1a16'], [u, '#1d1a16'], [u, XANHXAO], [1.04, XANHXAO]].forEach(([o, m], i) => { stop[i].setAttribute('offset', r2(Math.min(1, o))); stop[i].setAttribute('stop-color', h < 0.5 ? '#1d1a16' : m) })
        Mm.g.style.setProperty('--muc', h > 0.02 && khoe < 0.99 ? `url(#${id})` : '#1d1a16')
        let s = nen(pha('#dfe6e0', '#fff0c9', khoe)) + hop(-20, DAT_I - 30, 1044, 1044, 0, '#c9a474') + net(`M-20 ${DAT_I - 30}H1044`, '#a37f50', 11)
        s += hop(640, 130, 900, 400, 16, pha('#b9c8d8', '#bfe6ff', khoe), 'stroke="#fffdf6" stroke-width="18"') + net('M770 140V390M650 265H890', '#fffdf6', 12) + cham(830, 200, f(34 * khoe), '#ffd34d')
        sau(mo(h, s))
        // Nước rau trong cốc, mắt cốc, ống hút.
        Mc.matG.style.display = 'none'
        const muc_ = 1 - khoe, cao = -16 - 262 * muc_
        const wb = (y) => 90 + (-y - 16) * (25 / 314) - 9
        let v = ''
        if (muc_ > 0.015) v += mien(`M${f(-wb(cao))} ${f(cao)}Q0 ${f(cao + 12 * S(ta * 8) * (ta < 3 ? 1 : 0))} ${f(wb(cao))} ${f(cao)}L${f(wb(-12))} -12L${f(-wb(-12))} -12Z`, '#5fbf3f')
        v += net('M-92 -308L-78 -90', '#fffdf6', 13) + net('M-115 -330H115', '#9fd0f0', 14)
        v += mat2(4, -196, 46, 27, { gx: ta < 3.8 ? -0.8 : -0.9, gy: ta < 3 ? 0.2 : -0.3, kieu: ta > 3.0 ? 'vui' : chop(ta, 0.3) }) + net(ta > 3 ? 'M-24 -144Q4 -116 32 -144' : 'M-18 -138Q4 -124 26 -138', M.muc, 10)
        nuoc(mo(h, theo(Mc, c, v)))
        // Ống hút: cắm trong cốc, đầu kia ở miệng mực khi đang uống.
        const uong = tron1((ta - 0.45) / 0.25) * (1 - tron1((ta - 3.05) / 0.25))
        const [mx, my] = Mm.raSan(p, [2, -39])
        const goc_ = Mc.raSan(c, [40, -40]), mieng = Mc.raSan(c, [-44, -336])
        const dai = Math.hypot(mieng[0] - goc_[0], mieng[1] - goc_[1]) || 1, huong = [(mieng[0] - goc_[0]) / dai, (mieng[1] - goc_[1]) / dai]
        const dau = [tron(mieng[0] - 64, mx, uong), tron(mieng[1] - 46, my, muot(kep(uong * 1.8)))], k1 = tron(46, 120, uong)
        const d = `M${f(goc_[0])} ${f(goc_[1])}L${f(mieng[0])} ${f(mieng[1])}C${f(mieng[0] + huong[0] * k1)} ${f(mieng[1] + huong[1] * k1)} ${f(tron(mieng[0] - 34, mx + 180, uong))} ${f(tron(mieng[1] - 80, my + 6, uong))} ${f(dau[0])} ${f(dau[1])}`
        let st = net(d, '#fffdf6', 28) + net(d, '#e2402f', 16)
        if (uong > 0.9 && khoe < 0.99 && ta > 0.75) st += `<path d="${d}" fill="none" stroke="#5fbf3f" stroke-width="16" stroke-dasharray="26 46" stroke-dashoffset="${f(ta * 190)}" stroke-linecap="round"/>`
        // Cục đá.
        const nhac = tron1((ta - 4.05) / 0.4) * (1 - tron1((ta - 5.15) / 0.3))
        const DX = tron(112, 146, nhac), DY = tron(DAT_I - 62, 612, nhac) + 8 * S(ta * 9) * nhac
        st += G(DX, DY, -8 * nhac, 1, mien('M-86 22C-98 -20 -60 -60 -18 -56C14 -82 78 -54 84 -12C104 22 68 62 26 60C-18 72 -76 62 -86 22Z', '#9aa0ab', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-46 -10q20 -18 44 -16M20 26q22 2 36 -14', '#c4c9d2', 12) + cham(44, -26, 8, '#7d838f') + cham(-30, 30, 10, '#7d838f'))
        ve(mo(h, st))
        const voi_ = tron1((ta - 3.75) / 0.3) * (1 - tron1((ta - 5.45) / 0.2))
        if (voi_ > 0.01) chuyen(T[0], Mm, p, -1, voi_, Mm.raSan(p, [-76, -18]), [DX + 6, DY + 54]); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        // Dấu + xanh bay lên quanh người.
        if (ta > 3.15) for (let i = 0; i < 7; i++) { const w = ((ta - 3.15) * 0.7 + i / 7) % 1, X = Mm.raSan(p, [0, 0])[0] + [-170, 150, -130, 190, -200, 130, 180][i], Y = 830 - w * 420 - (i % 3) * 40, k = S(PI * w) * tron1((ta - 3.15) / 0.3); o += G(X, Y, 0, k, net('M-30 0H30M0 -30V30', '#fffdf6', 34) + net('M-30 0H30M0 -30V30', '#2fa85a', 20)) }
        if (ta > 3.0 && ta < 3.7) o += chumSao([[190, 500, 40], [540, 470, 36], [380, 400, 28]], ta, 1, '#ffc933')
        if (ta > 4.3 && ta < 5.1) o += net('M40 470l-10 -30M110 440v-34M200 460l14 -30', '#f2801f', 13)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 反: cả đoàn sang phải, một con đi ngược sang trái ================= */
  const HANG = [[140, 370], [400, 370], [660, 370], [250, 1000], [510, 1000], [770, 1000]]
  CANH.反 = {
    lon: 1, dat: 1000, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 850, y: 690, lon: 2.5, them: ['mieng 0 ngang 0.5 cuoi 5.7 ha 6.3 meo 6.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 1
      const u = kep((ta - 0.5) / 4.9), quay = tron1((ta - 6.55) / 0.35)
      const X = tron(850, 210, u) + 230 * tron1((ta - 6.75) / 1.8)
      const Y = 690 + (u > 0 && u < 1 ? 24 * S(u * PI * 5) : 0)
      toiCho(p, vai.muc.m, X, Y)
      const di = (u > 0 && u < 1) || ta > 6.75
      if (di) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 11)); p.rot += ta > 6.75 ? 7 : -7 }
      p.gx = ta < 5.6 ? -0.9 : ta < 6.6 ? 0.3 * S(ta * 9) : 0.9
      if (ta > 5.75 && ta < 6.55) p.mat = 'hoang'
      p.dy -= 22 * S(PI * quay)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), duoi = el(x.truoc, 'g'), ao_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.muc.m.g.before(duoi)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const dung_ = ta > 5.6, theo_ = ta > 6.0, dao = tron1((ta - 6.55) / 0.3)
        let s = nen('#fdf0d8') + hop(-20, 378, 1044, 400, 0, '#e3c795') + hop(-20, 702, 1044, 722, 0, '#e3c795') + hop(-20, 1008, 1044, 1044, 0, '#e3c795')
        sau(mo(h, s))
        const [rx, ry] = Mm.raSan(p, [0, -60])
        // Đoàn áo xanh.
        const troi = 120 * kep((ta - 0.3) / 5.3) - 150 * tron1((ta - 6.1) / 2.4)
        let d = ''
        HANG.forEach(([X, Y], i) => {
          const tre = 6.0 + (i % 3) * 0.08 + (i > 2 ? 0.05 : 0), quayM = tron1((ta - tre) / 0.22), lat = quayM < 0.5 ? 1 : -1, hep = Math.max(0.15, Math.abs(1 - 2 * quayM))
          const XX = X + troi, buoc = (ta < 5.6) || ta > tre + 0.2
          const gan = Math.abs(rx - XX) < 190 && ta > 0.6 && ta < 5.4
          const gx = quayM > 0.5 ? 0.9 : gan ? Math.sign(rx - XX) * 0.9 : 0.8, gy = quayM > 0.5 ? 0 : gan ? (Y < 700 ? 0.7 : -0.7) : 0
          d += mini(XX, Y - (buoc ? 9 * Math.abs(S(ta * 9 + i)) : 0), 1.62, { ao: '#2f7ac8', pha_: buoc ? ta * 12 + i : null, rot: buoc ? 8 * (quayM > 0.5 ? -1 : 1) : 0, gx: gx * lat, gy, lat: lat * hep })
        })
        sua1(duoi, mo(h, d))
        ao_(mo(h, theo(Mm, p, aoMau('#e2402f'))))
        thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        let o = ''
        // Mũi tên xám của cả đoàn.
        const mt = (cx, cy, dai, b, mau, w) => `<g transform="translate(${f(cx)} ${f(cy)}) scale(${r2(b)} 1)">${net(`M${f(-dai / 2)} 0H${f(dai / 2 - 20)}`, '#fffdf6', w + 14)}${mien(`M${f(dai / 2 - 44)} ${f(-w * 1.25)}L${f(dai / 2 + 26)} 0L${f(dai / 2 - 44)} ${f(w * 1.25)}Z`, mau, 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"')}${net(`M${f(-dai / 2)} 0H${f(dai / 2 - 20)}`, mau, w)}</g>`
        const lat1 = tron1((ta - 6.1) / 0.3), lat2 = tron1((ta - 6.6) / 0.3)
        o += mt(512 + 14 * S(ta * 5), 120, 420, Math.abs(1 - 2 * lat1) < 0.1 ? 0.1 : 1 - 2 * lat1, '#8d8798', 34)
        // Mũi tên đỏ to ngược chiều, đi cùng con áo đỏ.
        const nhay = S(ta * 9) > -0.3
        const ax = Math.min(874, Math.max(150, Mm.raSan(p, [0, 0])[0]))
        o += mt(ax, 755, 230, Math.abs(1 - 2 * lat2) < 0.1 ? -0.1 : -(1 - 2 * lat2), nhay ? '#e2231a' : '#ff8a7a', 36)
        // Nháy đỏ quanh con đi ngược.
        if (ta > 0.6 && S(ta * 9) > 0) { const [a, b] = Mm.raSan(p, [0, -62]); o += net([-2.6, -1.9, -1.2, -0.5].map((g) => `M${f(a + C(g) * 154)} ${f(b + S(g) * 148)}l${f(C(g) * 40)} ${f(S(g) * 40)}`).join(''), '#e2231a', 17) + net([2.95, 0.19].map((g) => `M${f(a + C(g) * 144)} ${f(b + S(g) * 136)}l${f(C(g) * 40)} ${f(S(g) * 40)}`).join(''), '#e2231a', 17) }
        o_(mo(h, o))
      }
    },
  }
}
