/* CHỮ TRỪU TƯỢNG · 48. Tính chất   (giao-viec-22.md)
   Mẻ 3: 楚 彻 虚 幽 肃 厉 烈 腐 污 糟. Hàm nhỏ ở đầu chép từ tt-48b.js. */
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

  /* ---------- Hàm riêng của mẻ 2 phần 48 ---------- */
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

  /* ================= 楚: đeo kính vào, cả cảnh sắc nét ================= */
  const ro48 = (t) => tron1((t - 2.78) / 0.12) * (1 - tron1((t - 4.3) / 0.12)) + tron1((t - 4.98) / 0.12)
  /** Một mảng nhoè: mép mềm bằng vài lớp trong mờ. */
  const nhoe = (d, m) => `<path d="${d}" fill="${m}" fill-opacity=".34" stroke="${m}" stroke-opacity=".16" stroke-width="62" stroke-linejoin="round"/><path d="${d}" fill="${m}" fill-opacity=".34" stroke="${m}" stroke-opacity=".26" stroke-width="30" stroke-linejoin="round"/>`
  const tronD = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
  const canhNhoe = () => nhoe('M150 760L162 430H208L220 760Z', '#8a5a34') + nhoe(tronD(120, 360, 100) + tronD(250, 340, 110) + tronD(180, 250, 100), '#4d9e46') + nhoe('M690 760V520H960V760Z', '#f6d9a8') + nhoe('M666 530L825 370L984 530Z', '#c0453a') + nhoe('M730 580H800V650H730ZM860 650H920V760H860Z', '#6fa8c8') + nhoe(tronD(420, 300, 34), '#3577c4') + [[790, 870], [880, 900], [960, 860]].map(([X, Y]) => nhoe(tronD(X, Y, 26), '#e2486a')).join('')
  const canhNet = (t) => {
    let s = mien('M150 780Q166 600 160 420H210Q204 600 222 780Z', '#8a5a34', VT) + net('M176 740Q184 620 176 520M196 700Q192 640 198 600M178 470l-6 24', '#5d3a22', 7)
    s += mien(tronD(120, 360, 100) + tronD(250, 340, 110) + tronD(180, 250, 100), '#3f8a3a')
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 16 + ((i * 37) % 150), X = 184 + C(a) * r * 1.08, Y = 312 + S(a) * r * 0.82 + 3 * S(t * 3 + i); s += `<path transform="translate(${f(X)} ${f(Y)}) rotate(${(i * 71) % 360})" d="M-24 0Q0-18 24 0Q0 18-24 0Z" fill="${['#5ea24a', '#74b85a', '#4d9e46'][i % 3]}" stroke="#2f6a30" stroke-width="3"/>` + net(`M${f(X - 10)} ${f(Y)}h20`, '#2f6a30', 2.5) }
    s += hop(690, 520, 960, 780, 6, '#f6d9a8', VT) + net([560, 600, 640, 680, 720].map((Y, i) => `M${700 + (i % 2) * 20} ${Y}h30M${790 + (i % 2) * 24} ${Y}h30`).join(''), '#d9a86a', 6)
    s += mien('M660 532L825 368L990 532Z', '#c0453a', VT) + net('M712 488H938M756 444H894M730 514l18-26M790 514l18-26M850 514l18-26M910 514l18-26', '#8f2f28', 6)
    s += hop(722, 572, 808, 656, 6, '#8fd3f4', VT) + net('M765 576V652M726 614H804', '#fffdf6', 7) + hop(856, 650, 924, 778, 8, '#8a5a34', VT) + cham(908, 716, 8, '#ffd23c')
    // Chim.
    s += cham(420, 300, 40, '#3577c4', VT) + mien('M452 292l40 6l-38 18Z', '#f2a81a') + mien(`M404 306q-22 ${f(22 + 14 * S(t * 7))}-52 8q12-24 52-28Z`, '#2a5c94', VT) + cham(434, 286, 9, '#fffdf6') + cham(437, 286, 5, M.muc) + net('M410 338v26M432 338v26', '#c9820f', 6)
    for (const [X, Y] of [[790, 872], [880, 902], [960, 862]]) s += net(`M${X} ${Y + 10}v54`, '#3f8a3a', 10) + [0, 1, 2, 3, 4].map((i) => cham(f(X + 22 * C(rad(i * 72 - 90))), f(Y + 22 * S(rad(i * 72 - 90))), 17, '#e2486a', 'stroke="#fffdf6" stroke-width="4"')).join('') + cham(X, Y, 13, '#ffd23c')
    s += net([...Array(14)].map((_, i) => { const X = 30 + i * 76, Y = 820 + (i % 4) * 46; return `M${X} ${Y}l-10-26M${X} ${Y}v-34M${X} ${Y}l12-24` }).join(''), '#5f9e3a', 7)
    return s
  }
  /** Con bướm: nhoè hoặc rõ. */
  const buom = (X, Y, t, s) => {
    const k = 0.55 + 0.45 * Math.abs(S(t * 9)), canh_ = `M0 0C-20-64-96-70-92-20C-90 8-40 8 0 0C-60 14-70 70-30 64C-8 60 0 26 0 0ZM0 0C20-64 96-70 92-20C90 8 40 8 0 0C60 14 70 70 30 64C8 60 0 26 0 0Z`
    return `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k * 0.85)} .85)">${s < 0.99 ? `<g opacity="${r2(1 - s)}">${nhoe(canh_, '#f2882a')}</g>` : ''}${s > 0.01 ? `<g opacity="${r2(s)}">${mien(canh_, '#ff9a2e', VT)}${[-1, 1].map((b) => cham(b * 54, -30, 16, '#fffdf6') + cham(b * 54, -30, 8, '#7d3a8f') + cham(b * 34, 36, 10, '#ffd23c')).join('')}${net('M0-12V44', M.muc, 13)}${net('M-3-16Q-14-52-30-56M3-16Q14-52 30-56', M.muc, 5)}${cham(-30, -56, 6, M.muc)}${cham(30, -56, 6, M.muc)}</g>` : ''}</g>`
  }
  CANH.楚 = {
    lon: 1, dat: 962, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 436, lon: 3.3, them: ['mieng 0 meo 0.8 o 1.2 meo 2.9 ha 3.4 cuoito 4.35 meo 5.0 o 5.4 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, s = ro48(ta)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = moc(ta, [[0, 0.8], [0.9, 1], [1.7, 0.2], [2.9, 0.2], [3.3, -1], [3.7, 1], [4.2, 0.3], [5.2, -1], [5.8, 1], [6.4, 0.2]])
      p.gy = moc(ta, [[0, -0.4], [0.9, -0.9], [1.7, 0.2], [2.9, -0.5], [6.2, -0.4], [6.6, -1]])
      if (s < 0.5 && (ta < 2.4 || ta > 4)) p.nham = 0.62
      if (ta > 0.75 && ta < 1.2) { p.rot = 11 * S(PI * kep((ta - 0.75) / 0.45)); p.q -= 0.05 }
      if (ta > 2.8 && ta < 3.3) { p.mat = 'sao'; p.q += 0.1 * rung(ta, 2.82, 15, 5) }
      if (ta > 6.7) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), bay = lop(x, x.sau), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, s = kep(ro48(ta))
        let g = nen('#cdeeff') + may(560, 150, 1) + may(900, 230, 0.7) + hop(-20, 770, 1044, 1044, 0, '#9fd070') + net('M-20 770H1044', s > 0.5 ? '#5f9e3a' : '#9fd070', 10)
        if (s < 0.99) g += `<g opacity="${r2(1 - s)}">${canhNhoe()}</g>`
        if (s > 0.01) g += `<g opacity="${r2(s)}">${canhNet(ta)}</g>`
        sau(mo(h, g))
        // Bướm bay; vồ hụt thì vọt lên; cuối cảnh đậu lên chóp đầu mực.
        const [dx, dy] = Mm.raSan(p, [0, -118])
        let BX = moc(ta, [[0, 640], [0.9, 640], [1.15, 690], [1.8, 600], [2.6, 560], [3.6, 590], [4.6, 620], [5.6, 560]]), BY = moc(ta, [[0, 640], [0.9, 640], [1.15, 440], [1.8, 500], [2.6, 520], [3.6, 470], [4.6, 500], [5.6, 470]])
        const dau_ = tron1((ta - 6.1) / 0.6)
        BX = tron(BX + 20 * S(ta * 4.3), dx, dau_); BY = tron(BY + 18 * S(ta * 6.1), dy - 30, dau_)
        bay(mo(h, buom(BX, BY, ta * (1 - 0.75 * dau_), s)))
        // Kính: rút ra từ bên hông, đeo lên, tháo xuống, đeo lại.
        const deo = tron1((ta - 2.4) / 0.38) * (1 - tron1((ta - 4.2) / 0.3)) + tron1((ta - 4.75) / 0.25)
        const [kx, ky] = Mm.raSan(p, [p.gx * 6.8, -52 + p.gy * 6.4])
        const X = tron(590, kx, deo), Y = tron(880, ky, deo)
        const cam = tron1((ta - 1.85) / 0.25) * (1 - tron1((ta - 2.92) / 0.22)) + tron1((ta - 4.05) / 0.15) * (1 - tron1((ta - 5.15) / 0.22))
        let o = ''
        if (ta > 1.95) o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f((1 - deo) * 8 + p.rot)})">${[-1, 1].map((b) => `<circle cx="${b * 43}" cy="0" r="34" fill="#dff3fb" fill-opacity=".16" stroke="#fffdf6" stroke-width="15"/><circle cx="${b * 43}" cy="0" r="34" fill="none" stroke="#e2486a" stroke-width="9"/>`).join('')}${net('M-9-6Q0-14 9-6', '#e2486a', 9)}${net('M-77-4l-18-9M77-4l18-9', '#e2486a', 9)}</g>`
        const vo = tron1((ta - 0.75) / 0.18) * (1 - tron1((ta - 1.15) / 0.3))
        if (vo > 0.01) chuyen(T[1], Mm, p, 1, vo, [620, 830], [632, 660])
        else chuyen(T[1], Mm, p, 1, kep(cam), tron2([610, 930], [566, 866], kep(deo)), [X + 84, Y + 4])
        thaTua(T[0], Mm, p, -1)
        if (s > 0.5 && ta > 2.8 && ta < 3.7) o += chumSao([[330, 560, 26], [620, 300, 34], [986, 330, 24], [110, 560, 28]], ta, 1 - tron1((ta - 3.3) / 0.35))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 彻: mũi khoan xuyên năm bức tường, tia sáng thông suốt ================= */
  const TG = [288, 410, 532, 654, 776], RT = 82, MAU_TG = ['#d9534a', '#f08a2e', '#f2c23a', '#4fa65a', '#3f7fc4'], LO_Y48 = 794
  const KHOAN_D = 'M-130 -96Q-130 -112 -114 -112L-4 -112Q12 -112 12 -96L12 -100L130 -55L12 -10L12 -14Q12 2 -4 2L-114 2Q-130 2 -130 -14Z'
  NHAN_VAT.khoan48 = vat('Mũi khoan', 260, 114, KHOAN_D, { x: 20, y: -60, to: 0 }, () => [], { mau: { mau: '#9a78d6' } })
  /** Chỗ mũi khoan theo giây: [đầu nhọn x, tâm y]. */
  const khoan48 = (t) => [moc(t, [[0.45, 278], [0.8, 330], [1.6, 450], [2.4, 570], [3.2, 690], [4.0, 810], [4.45, 1110]]), LO_Y48]
  CANH.彻 = {
    lon: 1, dat: 962, D: 7.8,
    vai: { khoan: { ai: 'khoan48', x: 148, y: LO_Y48 + 55, lon: 1 }, muc: { ai: 'muctinh', x: 152, lon: 3.2, rieng: 1, them: ['mieng 0 cuoi 6.0 cuoito'] }, ban: { ai: 'muctinh', x: 902, lon: 3.0, rieng: 1, them: ['mieng 0 cuoi 6.3 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const k = the.khoan, [tx, ty] = khoan48(ta), ra = tron1((ta - 4.5) / 0.6)
      let X = tx - 130, Y = ty + 55
      if (ta > 4.45) { X = tron(980, 868, ra); Y = tron(ty + 55, 300, ra) - 120 * S(PI * ra) }
      toiCho(k, vai.khoan.m, X, Y); k.dat = 0
      if (ta > 0.45 && ta < 4.2) { k.dy += 2.4 * S(ta * 71); k.dx += 1.5 * S(ta * 57) }
      k.q += 0.08 * rung(ta, 5.1, 14, 5)
      const p = the.muc, b = the.ban
      for (const [q, m, x0, x1, dau, t0] of [[p, vai.muc.m, -130, 152, 1, 5.3], [b, vai.ban.m, 1160, 902, -1, 5.55]]) {
        const vao = tron1((ta - t0) / 0.55)
        anTay(q, 'T'); anTay(q, 'P'); q.hien = ta < t0 ? 0.001 : 1
        toiCho(q, m, tron(x0, x1, vao), 962)
        if (ta > t0 && ta < t0 + 0.55) chanChay(q, ta * 2.6, 1)
        q.rot = 9 * dau * tron1((ta - t0 - 0.55) / 0.25); q.gx = dau; q.gy = 0
        if (ta > 6.7) q.mat = 'vui'
      }
    },
    dung(x) {
      const Mk = x.vai.khoan.m, Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), mau_ = lop(x, x.sau), tia = lop(x, x.sau), dao = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), [tx] = khoan48(ta)
        sau(mo(h, nen('#fbe6c4') + hop(-20, 944, 1044, 1044, 0, '#b0a596') + net('M-20 944H1044', '#7d7468', 10) + net('M110 180h120M760 130h140M430 250h90', '#f0d3a0', 16)))
        // Gạch và đường hầm khoét dần theo mũi khoan.
        let w = ''
        TG.forEach((X, i) => {
          const lac = 5 * rung(ta, [0.55, 1.35, 2.15, 2.95, 3.75][i], 30, 7)
          w += `<g transform="translate(${f(lac)} 0)">${hop(X, 444, X + RT, 944, 10, MAU_TG[i], 'stroke="#fffdf6" stroke-width="7"')}${net([0, 1, 2, 3, 4, 5, 6].map((j) => `M${X + 6} ${508 + j * 64}H${X + RT - 6}M${X + (j % 2 ? 26 : 56)} ${508 + j * 64}v64`).join(''), '#fffdf6', 4)}</g>`
          const sau_ = ta > 4.45 ? RT : Math.max(0, Math.min(RT, tx - X))
          if (sau_ > 1) w += hop(X - 4, LO_Y48 - 56, X + sau_ + (sau_ >= RT - 1 ? 4 : 0), LO_Y48 + 56, 6, '#3a2a22') + net(`M${X - 4} ${LO_Y48 - 58}H${X + sau_}M${X - 4} ${LO_Y48 + 58}H${X + sau_}`, '#fffdf6', 6)
        })
        mau_(mo(h, w))
        // Tia sáng vàng thẳng qua cả năm lỗ.
        const chieu = tron1((ta - 5.0) / 0.45)
        tia(mo(h, chieu > 0.01 ? hop(-30, LO_Y48 - 50, tron(-30, 1060, chieu), LO_Y48 + 50, 0, '#ffd23c', 'opacity=".55"') + hop(-30, LO_Y48 - 32, tron(-30, 1060, chieu), LO_Y48 + 32, 0, '#ffd23c') + hop(-30, LO_Y48 - 12, tron(-30, 1060, chieu), LO_Y48 + 12, 0, '#fff3b0') : ''))
        // Rãnh xoắn và mắt mũi khoan.
        const k = the.khoan, quay = ta > 0.3 && ta < 4.6 ? ta * 9 : 0
        let d = [0, 1, 2, 3].map((i) => { const u = (((i / 4 + quay * 0.22) % 1) + 1) % 1, X = 18 + 104 * u, c = 45 * (1 - (X - 12) / 118); return net(`M${f(X - 8)} ${f(-55 - c)}L${f(X + 6)} ${f(-55 + c)}`, '#e9e0fa', 9) }).join('')
        d += hop(-132, -34, -112, -10, 4, '#6d4fae') + mat2(-58, -68, 30, 21, { gx: 0.7, gy: ta > 5 ? 0.8 : 0, kieu: ta > 5.1 ? 'vui' : chop(ta, 1) }) + net(ta > 4.4 ? 'M-78 -28Q-58 -8 -38 -28' : 'M-72 -24H-44', M.muc, 8)
        dao(mo(h, theo(Mk, k, d)))
        let o = ''
        // Gạch vụn bay mỗi lần đâm qua.
        TG.forEach((X, i) => {
          const u = (ta - [0.6, 1.4, 2.2, 3.0, 3.8][i]) / 0.55
          if (u > 0 && u < 1) for (let j = 0; j < 7; j++) { const b = j % 2 ? 1 : -1, a = (j / 7); o += `<rect x="-11" y="-8" width="22" height="16" rx="3" fill="${MAU_TG[i]}" stroke="#fffdf6" stroke-width="3" opacity="${r2(kep((1 - u) / 0.3))}" transform="translate(${f(X + RT + 4 + 70 * u * (0.3 + a))} ${f(LO_Y48 + b * 60 - b * 0 + b * 90 * u * a + 150 * u * u - 90 * u)}) rotate(${f(u * 400 * b)})"/>` }
        })
        if (ta > 5.4) o += chumSao([[360, 380, 30], [600, 300, 40], [760, 420, 26], [480, 420, 22]], ta, tron1((ta - 5.4) / 0.3), '#f2a81a')
        // Hai đứa ghé mắt hai đầu, vẫy tua.
        for (const [i, q, m, b] of [[0, the.muc, Mm, -1], [2, the.ban, Mb, 1]]) {
          const co = q.hien > 0.5 ? 1 : 0, vay = tron1((ta - 6.2) / 0.3)
          if (co && vay > 0.01) chuyen(T[i], m, q, b, vay, m.raSan(q, [b * 58, -36]), m.raSan(q, [b * (38 + 7 * S(ta * 15)), -82]))
          else thaTua(T[i], m, q, b, co)
          thaTua(T[i + 1], m, q, -b, co)
        }
        if (the.ban.hien > 0.5) o += theo(Mb, the.ban, mien('M-24-92Q-22-122 4-122Q28-118 26-90Q0-99-24-92Z', '#e2402f', 'stroke="#fffdf6" stroke-width="2.400"') + net('M-24-92Q-40-92-46-84', '#e2402f', 6))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 虚: mở hết hộp này tới hộp kia, hộp cuối trống không ================= */
  const HOP_X = 612, HOP_Y = 952
  // [rộng, cao, màu thân, màu nắp, giây mở, chỗ vỏ rỗng bị đẩy ra: x, y, cỡ]
  const HOP = [[420, 340, '#e2544a', '#c43a34', 0.8, 916, 966, 0.46], [320, 268, '#4f86d6', '#3668b4', 1.8, 776, 812, 0.42], [240, 204, '#4fa862', '#388a4a', 2.8, 934, 800, 0.54], [170, 146, '#f2b632', '#d4961a', 3.6, 752, 974, 0.6], [104, 90, '#9a62c8', '#7b46a8', 5.0, 0, 0, 1]]
  const thanHop = (w, h, m) => mien(goc([[-w / 2, -h, 12], [w / 2, -h, 12], [w / 2, 0, 16], [-w / 2, 0, 16]]), m, VT) + hop(-w * 0.09, -h + 4, w * 0.09, -4, 3, '#fff0b8')
  const napHop = (w, h, m) => mien(goc([[-w / 2 - 18, -h - w * 0.16, 10], [w / 2 + 18, -h - w * 0.16, 10], [w / 2 + 18, -h + 6, 10], [-w / 2 - 18, -h + 6, 10]]), m, VT) + hop(-w * 0.09, -h - w * 0.16 + 4, w * 0.09, -h + 2, 3, '#fff0b8') + [-1, 1].map((b) => mien(`M0 ${f(-h - w * 0.16)}C${f(b * w * 0.3)} ${f(-h - w * 0.45)} ${f(b * w * 0.36)} ${f(-h - w * 0.14)} 0 ${f(-h - w * 0.16)}Z`, '#fff0b8', 'stroke="#fffdf6" stroke-width="5"')).join('')
  NHAN_VAT.hopqua48 = vat('Hộp quà', 456, 408, goc([[-228, -408, 12], [228, -408, 12], [228, -340, 6], [210, -340, 4], [210, 0, 16], [-210, 0, 16], [-210, -340, 4], [-228, -340, 6]]), { x: 30, y: -200, to: 0 }, () => [], { mau: { mau: '#e2544a' } })
  CANH.虚 = {
    lon: 1, dat: HOP_Y, D: 8,
    vai: { qua: { ai: 'hopqua48', x: HOP_X, y: HOP_Y, lon: 1 }, muc: { ai: 'muctinh', x: 180, lon: 3.2, them: ['mieng 0 cuoi 0.8 o 1.1 cuoi 1.8 o 2.1 ngang 3.6 o 4.4 0 4.5 ngang 5.3 ha 6.4 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      the.qua.hien = ta < HOP[0][4] ? 1 : 0.001; the.qua.dat = 0; the.qua.q += 0.02 * S(ta * 30) * xung(ta, 0.35, 0.8)
      const p = the.muc, lai = tron1((ta - 4.15) / 0.5), lui = tron1((ta - 5.9) / 0.45)
      anTay(p, 'T'); anTay(p, 'P')
      toiCho(p, vai.muc.m, tron(tron(180, 352, lai), 204, lui), HOP_Y)
      if ((ta > 4.15 && ta < 4.65) || (ta > 5.9 && ta < 6.35)) chanChay(p, ta * 2.8, 0.8)
      p.gx = 1; p.gy = 0.2; p.rot = 15 * tron1((ta - 4.5) / 0.3) * (1 - lui)
      for (const [, , , , t] of HOP.slice(0, 4)) if (ta > t && ta < t + 0.3) { p.mat = 'hoang'; p.q -= 0.05 * S(PI * ((ta - t) / 0.3)) }
      if (ta > 4.6 && ta < 5.0) p.gy = 0.9
      if (ta > 5.2 && ta < 6.2) p.mat = 'hoang'
      if (ta > 6.3) { p.mat = 'xoay'; p.rot = 6 * S(ta * 3.2); p.q += 0.03 * S(ta * 6.4) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), hop_ = lop(x), T = [tay2(x), tay2(x)], nap = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f4d9ea') + hop(-20, 900, 1044, 1044, 0, '#c9a0c4') + net('M-20 900H1044', '#a87ca4', 10) + [[90, 140], [260, 250], [860, 130], [940, 330], [430, 110]].map(([X, Y], i) => net(`M${X} ${Y}q-14 40 4 76`, '#b98ab4', 5) + `<ellipse cx="${X}" cy="${Y - 46}" rx="40" ry="50" fill="${['#f2b632', '#4f86d6', '#4fa862', '#e2544a', '#9a62c8'][i]}" stroke="#fffdf6" stroke-width="6"/>`).join('')
        // Vỏ hộp đã mở bị đẩy ra quanh phòng.
        let truoc = ''
        for (let i = 0; i < 4; i++) {
          const [w, cao, mt, mn, t, X1, Y1, k1] = HOP[i]
          const ra = tron1((ta - t - 0.3) / 0.45)
          if (ra <= 0) continue
          const g = `<g transform="translate(${f(tron(HOP_X, X1, ra))} ${f(tron(HOP_Y, Y1, ra) - 110 * S(PI * ra))}) rotate(${f((X1 > HOP_X ? 9 : -9) * ra)}) scale(${r2(tron(1, k1, ra))})">${thanHop(w, cao, mt)}<ellipse cx="0" cy="${f(-cao + 6)}" rx="${w / 2 - 14}" ry="${f(w * 0.045)}" fill="#5a2a3a"/></g>`
          if (i === 1 || i === 2) s += g; else truoc += g
        }
        sau(mo(h, s))
        // Hộp đang ở giữa: hộp nhỏ hơn trồi lên khi hộp ngoài vừa mở.
        let c = ''
        for (let i = 0; i < 5; i++) {
          const [w, cao, mt, mn, t] = HOP[i], tT = i ? HOP[i - 1][4] : -9
          const hienRa = i === 0 ? ta < t + 0.3 : ta >= tT + 0.12 && ta < t + 0.3
          if (i === 4 ? ta < tT + 0.12 : !hienRa) continue
          const len_ = i === 0 ? 1 : nay((ta - tT - 0.12) / 0.45)
          const lech = ta < t && ta > t - 0.35 ? 4 * S(ta * 42) : 0
          c += `<g transform="translate(${f(HOP_X + lech)} ${f(HOP_Y - (i ? 130 * S(PI * kep((ta - tT - 0.12) / 0.45)) : 0))}) scale(${r2(Math.max(0.3, len_))})">${thanHop(w, cao, mt)}${ta < t ? napHop(w, cao, mn) : `<ellipse cx="0" cy="${f(-cao + 6)}" rx="${w / 2 - 12}" ry="${f(w * 0.05)}" fill="#5a2a3a"/>`}</g>`
        }
        hop_(mo(h, truoc + c))
        // Nắp bay ra hai bên.
        let n = ''
        for (let i = 0; i < 5; i++) {
          const [w, cao, , mn, t] = HOP[i], u = (ta - t) / (i === 4 ? 0.4 : 0.55)
          if (u <= 0 || u >= 1) continue
          const b = i % 2 ? -1 : 1
          n += `<g transform="translate(${f(HOP_X + b * 800 * u)} ${f(HOP_Y - 760 * u + 260 * u * u)}) rotate(${f(b * 220 * u)} 0 ${-cao})">${napHop(w, cao, mn)}</g>`
        }
        nap(mo(h, n))
        // Tua mực kéo nắp; cuối cảnh buông xuôi, nhún vai.
        let cho = null, u = 0
        for (const [i, [, cao, , , t]] of HOP.entries()) {
          const v = tron1((ta - (t - 0.4)) / 0.22) * (1 - tron1((ta - t - 0.05) / 0.3))
          if (v > u) { u = v; const bay = kep((ta - t) / 0.3); cho = [HOP_X - HOP[i][0] * (i === 4 ? 0.5 : 0.3) - 10 + 60 * bay, HOP_Y - cao - HOP[i][0] * 0.1 - 130 * bay] }
        }
        const nhun = tron1((ta - 6.5) / 0.35)
        if (nhun > 0.01) { for (const [i, b] of [[1, 1], [0, -1]]) chuyen(T[i], Mm, p, b, nhun, Mm.raSan(p, [b * 56, -20]), Mm.raSan(p, [b * 56, -52 - 6 * S(ta * 6)])) }
        else { if (cho) chuyen(T[1], Mm, p, 1, u, [tron(Mm.raSan(p, [50, -30])[0], cho[0], 0.4), 900], cho); else thaTua(T[1], Mm, p, 1); thaTua(T[0], Mm, p, -1) }
        let o = ''
        // Lòng hộp cuối phóng to: viền nét đứt, không có gì, chỉ một con bụi bay ra.
        const to = tron1((ta - 5.25) / 0.4)
        if (to > 0.01) {
          const cx = tron(HOP_X, 640, to), cy = tron(HOP_Y - 80, 414, to), w = 470 * to, ch = 400 * to
          o += net(`M${HOP_X - 46} ${HOP_Y - 92}L${f(cx - w / 2)} ${f(cy + ch / 2)}M${HOP_X + 46} ${HOP_Y - 92}L${f(cx + w / 2)} ${f(cy + ch / 2)}`, '#7b46a8', 8, 'stroke-dasharray="14 16"')
          o += hop(cx - w / 2, cy - ch / 2, cx + w / 2, cy + ch / 2, 40 * to, '#9a62c8', 'stroke="#fffdf6" stroke-width="9"') + hop(cx - w / 2 + 36 * to, cy - ch / 2 + 36 * to, cx + w / 2 - 36 * to, cy + ch / 2 - 36 * to, 26 * to, '#fdf6ff', 'stroke="#5d2f88" stroke-width="10" stroke-dasharray="30 24"')
          const bay = tron1((ta - 5.75) / 1.5)
          if (ta > 5.7) { const X = tron(cx, 920, bay) + 40 * S(ta * 5), Y = tron(cy + 40, 150, bay) + 26 * S(ta * 7); o += [...Array(11)].map((_, i) => { const a = (i / 11) * PI * 2; return cham(f(X + C(a) * 34), f(Y + S(a) * 30), 15, '#a8a2ae') }).join('') + cham(f(X), f(Y), 38, '#a8a2ae') + mat2(X, Y - 4, 15, 11, { gy: 0.3 }) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 幽: đèn lồng nhỏ dần trong rừng trúc phủ sương ================= */
  const LOI_X = 512, DEN_DA = [792, 830]
  /** Đường đi vào sâu: [x, chân y, phóng]. */
  const sau48 = (t) => { const u = muot((t - 0.5) / 5.9) * 0.7 + 0.3 * kep((t - 0.5) / 5.9); return [tron(330, 514, u), tron(968, 520, Math.pow(u, 0.85)), tron(1, 0.28, u)] }
  NHAN_VAT.denda48 = vat('Đèn đá', 150, 300, goc([[-18, -300, 10], [18, -300, 10], [78, -236, 6], [52, -224, 4], [48, -150, 4], [66, -136, 4], [24, -112, 4], [30, -28, 4], [62, -20, 8], [62, 0, 8], [-62, 0, 8], [-62, -20, 8], [-30, -28, 4], [-24, -112, 4], [-66, -136, 4], [-48, -150, 4], [-52, -224, 4], [-78, -236, 6]]), { x: 10, y: -260, to: 0 }, () => [], { mau: { mau: '#8fa09a' } })
  const truc48 = (X, r, mau, dot, lac) => net(`M${X} 1060Q${X + lac} 500 ${X + lac * 0.4} -30`, mau, r) + [140, 420, 700, 930].map((Y, i) => net(`M${X - r / 2 - 4} ${Y + ((i * 37 + X) % 60)}h${r + 8}`, dot, 9)).join('')
  CANH.幽 = {
    lon: 1, dat: 968, D: 8.4,
    vai: { den: { ai: 'denda48', x: DEN_DA[0], y: DEN_DA[1] + 40, lon: 1 }, muc: { ai: 'muctinh', x: 330, lon: 3.6, them: ['mieng 0 0 3.6 o 4.6 0'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, [X, Y, k] = sau48(ta)
      the.den.dat = 0
      anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      toiCho(p, vai.muc.m, X, Y - 4 * Math.abs(S(ta * 4.2)) * k * (ta > 0.5 && ta < 6.4 ? 1 : 0)); p.hien = k
      if (ta > 0.5 && ta < 6.4) chanChay(p, ta * 0.75, 0.5)
      const ngoai = tron1((ta - 3.55) / 0.3) * (1 - tron1((ta - 4.6) / 0.35))
      p.gx = tron(1, -0.6, ngoai); p.gy = -0.1; p.rot = 2.5 * S(ta * 2.1) - 5 * ngoai
      if (ngoai > 0.6) p.mat = 'hoang'
      p.mo = 1 - 0.96 * tron1((ta - 5.4) / 1.1)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), den_ = lop(x), suong = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, [mx, my, k] = sau48(ta)
        const ngoai = tron1((ta - 3.55) / 0.3) * (1 - tron1((ta - 4.6) / 0.35))
        // Quay lưng nghiêng: chỉ còn thấy con mắt phía bên; ngoái lại thì thấy đủ.
        Mm.matG.style.display = h > 0.5 && ngoai < 0.5 ? 'none' : ''
        const lac = 8 * S(ta * 1.3)
        let s = nen('#1f4a46') + mien('M180 1060L470 520Q512 492 554 520L850 1060Z', '#6f8f74') + net('M430 700q40-10 90 4M380 860q70-14 150 6M520 590h40', '#8aa88a', 12)
        for (const [X, r] of [[428, 22], [600, 22], [380, 28], [650, 30]]) s += truc48(X, r, '#3f7a68', '#2a5a4c', lac * 0.3)
        s += [520, 600].map((Y, i) => `<ellipse cx="${f(512 + 40 * S(ta * 0.7 + i * 2))}" cy="${Y}" rx="${210 + i * 60}" ry="34" fill="#bfe0d6" opacity=".22"/>`).join('')
        for (const [X, r] of [[318, 40], [712, 42], [232, 52], [886, 56]]) s += truc48(X, r, '#2f6a52', '#1d4a3a', lac * 0.6)
        for (const [X, r] of [[96, 72], [982, 76]]) s += truc48(X, r, '#4a8a52', '#2a5a36', lac)
        for (let i = 0; i < 12; i++) { const X = (i * 97) % 1044, Y = 20 + ((i * 53) % 130); s += mien(`M${X} ${Y}q60-6 104 40q-66 14-104-40Z M${X} ${Y}q-52 14-70 68q58-12 70-68Z`, i % 2 ? '#2f6a44' : '#3f7a4a') }
        // Một quầng sáng ấm quanh đèn đá.
        const nhay = 0.5 + 0.5 * S(ta * 7) * S(ta * 2.3 + 1)
        s += cham(DEN_DA[0], DEN_DA[1] - 140, f(96 + 14 * nhay), '#ffd47a', `opacity="${r2(0.34 + 0.12 * nhay)}"`)
        // Cú đậu trên cành.
        const keu = xung(ta, 3.3, 4.5)
        s += net('M-20 330Q120 346 250 306', '#6d482c', 26) + `<g transform="translate(176 ${f(314 - 10 * keu * Math.abs(S(ta * 16)))})">${mien('M-52-96L-36-132L-14-108Q0-112 14-108L36-132L52-96Q70-40 40-6Q0 14-40-6Q-70-40-52-96Z', '#a8763f', VT)}${mien('M-26-30Q0 2 26-30Q30 0 0 6Q-30 0-26-30Z', '#e6c89a')}${[-1, 1].map((b) => cham(b * 22, -74, 22, '#ffd23c', 'stroke="#fffdf6" stroke-width="5"') + (ta > 2.6 && ta < 7 ? cham(b * 22 + 4, -74, 10, M.muc) : net(`M${b * 22 - 14}-74h28`, M.muc, 6))).join('')}${mien('M-8-56H8L0-40Z', '#e2882a')}</g>`
        if (keu > 0.05) s += net([0, 1, 2].map((i) => { const r = 70 + i * 34 + 24 * ((ta * 2) % 1); return `M${f(200 + r * 0.82)} ${f(236 - r * 0.45)}Q${f(200 + r * 1.06)} 236 ${f(200 + r * 0.82)} ${f(236 + r * 0.45)}` }).join(''), '#e8f6e0', 11, `opacity="${r2(keu)}"`)
        sau(mo(h, s))
        // Lửa trong đèn đá và mắt đèn.
        den_(mo(h, theo(x.vai.den.m, the.den, hop(-30, -214, 30, -158, 10, pha('#ffb23c', '#fff0a8', nhay), 'stroke="#5d6e68" stroke-width="6"') + net('M0-214V-158', '#5d6e68', 5) + mat2(0, -256, 20, 11, { gx: ta > 3.5 && ta < 4.6 ? -1 : -0.6, gy: 0.2, kieu: chop(ta, 2) }))))
        // Sương khép lại sau lưng khi mực đã đi sâu.
        let g = ''
        const day = tron1((ta - 4.2) / 2.2)
        if (day > 0.01) g += [0, 1, 2].map((i) => `<ellipse cx="${f(512 + (i - 1) * 80 + 34 * S(ta * 0.9 + i * 2))}" cy="${500 - i * 44 + 40}" rx="${190 - i * 20}" ry="${62 - i * 8}" fill="#a8cfc4" opacity="${r2(day * 0.34)}"/>`).join('')
        suong(mo(h, g))
        // Đèn lồng cầm ở tua phải.
        const LX = mx + 186 * k + 6 * S(ta * 2.1), LY = my - 176 * k
        const mo_ = 1 - tron1((ta - 5.6) / 0.9)
        // Hai tua mờ theo mực khi sương nuốt dần.
        MO = h * mo_
        T[1](Mm, p, vaiT(1), Mm.vaoRieng(p, [mx + 130 * k, my - 90 * k]), Mm.vaoRieng(p, [LX, LY - 58 * k]), 1); thaTua(T[0], Mm, p, -1)
        MO = h
        let o = mo_ > 0.02 ? `<g opacity="${r2(mo_)}">${cuon(LX, LY - 58 * k, 0, Mm, k)}</g>` : ''
        if (ngoai < 0.5 && mo_ > 0.02) o += `<g opacity="${r2(mo_)}">${theo(Mm, p, cham(18, -53, 5.2, '#fffdf6'))}</g>`
        const sang = 0.9 + 0.1 * S(ta * 9)
        o += cham(f(LX), f(LY), f(Math.max(30, 78 * k) * sang), '#ffd47a', 'opacity=".4"') + `<g transform="translate(${f(LX)} ${f(LY)}) scale(${r2(Math.max(0.34, k))})">${net('M0-58V-42', '#8a5a34', 8)}${hop(-26, -44, 26, -32, 4, '#8a5a34')}<ellipse cx="0" cy="0" rx="40" ry="36" fill="#ff9a2e" stroke="#fffdf6" stroke-width="7"/><ellipse cx="0" cy="0" rx="19" ry="33" fill="#ffd23c"/>${hop(-22, 32, 22, 44, 4, '#8a5a34')}</g>`
        ve(mo(h, o))
      }
    },
  }

  /* ================= 肃: chào cờ, cả hàng đứng thẳng tắp ================= */
  const HANG_N = [120, 297, 474, 651, 828], CHAN_N = 952
  const COT_X = 958
  CANH.肃 = {
    lon: 1, dat: CHAN_N, D: 8,
    vai: Object.fromEntries(HANG_N.map((X, i) => ['m' + i, { ai: 'muctinh', x: X, lon: 2.35, them: ['mieng 0 cuoi 0.6 ngang 6.9 cuoi'] }])),
    dien: [],
    sua(the, ta) {
      HANG_N.forEach((_, i) => {
        const p = the['m' + i], nghiem = tron1((ta - 1.3) / 0.25) * (1 - tron1((ta - 6.15) / 0.2))
        anTay(p, 'T'); anTay(p, 'P')
        p.q -= 0.05 * nghiem
        p.gx = nghiem > 0.5 ? 0.9 : 0; p.gy = nghiem > 0.5 ? -0.8 : 0
        if (i === 1 && ta > 3.0 && ta < 5.3) { p.gx = 0; p.gy = -1 }
        if (ta > 6.9) p.mat = 'vui'
      })
    },
    dung(x) {
      const M_ = HANG_N.map((_, i) => x.vai['m' + i].m), sau = lop(x, x.sau), ao = lop(x), T = HANG_N.map(() => [tay2(x), tay2(x)]), mu = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#e4f3fb') + may(190, 150, 0.9) + may(620, 240, 0.6) + hop(-20, 690, 1044, 1044, 0, '#cfc6b6') + net('M-20 690H1044', '#a89d8a', 10)
        s += hop(40, 500, 880, 690, 6, '#e8b98a') + net('M40 548H880M40 596H880M40 644H880', '#cf9a68', 6) + mien('M20 504L460 396L900 504Z', '#8a5a4a', VT) + [...Array(6)].map((_, i) => hop(96 + i * 134, 562, 154 + i * 134, 690, 8, '#7a4a3a')).join('') + net('M40 1000h90M300 990h110M620 1004h90M860 986h90', '#b6ac99', 9)
        // Cột cờ và lá cờ đỏ trơn kéo lên.
        const len_ = muot((ta - 1.4) / 3.8), Y = tron(560, 112, len_), v = 16 * S(ta * 7)
        s += net(`M${COT_X} 880V96`, '#fffdf6', 26) + net(`M${COT_X} 880V96`, '#8a8f96', 14) + cham(COT_X, 90, 18, '#ffc61f', 'stroke="#fffdf6" stroke-width="5"') + hop(COT_X - 38, 872, COT_X + 38, 902, 6, '#a89d8a')
        s += mien(`M${COT_X - 6} ${f(Y)}C${COT_X - 60} ${f(Y - 24 + v)} ${COT_X - 120} ${f(Y + 24 - v)} ${COT_X - 176} ${f(Y + v * 0.6)}V${f(Y + 112 + v * 0.6)}C${COT_X - 120} ${f(Y + 136 - v)} ${COT_X - 60} ${f(Y + 88 + v)} ${COT_X - 6} ${f(Y + 112)}Z`, '#e0362c', VT)
        sau(mo(h, s))
        // Đồng phục.
        ao(mo(h, M_.map((m, i) => theo(m, the['m' + i], mien('M-25-33Q0-28 25-33L29-10Q0-3-29-10Z', '#2f5f9e', 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"') + mien('M-13-32L0-22L13-32L7-34L0-29L-7-34Z', '#fffdf6') + cham(0, -16, 2.2, '#ffd23c') + cham(0, -9, 2.2, '#ffd23c'))).join('')))
        // Bỏ mũ cầm bên hông, rồi đội lại cùng lúc.
        let c = ''
        M_.forEach((m, i) => {
          const p = the['m' + i]
          const cam = tron1((ta - 0.45) / 0.25), ha_ = tron1((ta - 0.75) / 0.4) * (1 - tron1((ta - 6.25) / 0.45)), tha = tron1((ta - 6.75) / 0.25)
          const dau_ = m.raSan(p, [0, -108]), hong = m.raSan(p, [30, -12])
          const X = tron(dau_[0], hong[0], ha_) + 30 * m.s * S(PI * ha_), Y = tron(dau_[1], hong[1], ha_) - 20 * S(PI * ha_)
          const tren = [X + 22 * m.s * (1 - ha_) , Y + 4 * m.s * ha_ * 0]
          chuyen(T[i][1], m, p, 1, cam * (1 - tha), m.raSan(p, [52, tron(-84, -24, ha_)]), [tren[0] + 4 * m.s * ha_, tren[1]])
          thaTua(T[i][0], m, p, -1)
          c += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(18 * ha_)}) scale(${r2((m.s / 2.35) * (1 - 0.3 * S(PI * ha_)))})">${mien('M-46 8Q-44-44 0-44Q44-44 46 8Z', '#24457a', 'stroke="#fffdf6" stroke-width="6"')}${hop(-52, 0, 52, 18, 8, '#16294a', 'stroke="#fffdf6" stroke-width="5"')}${cham(0, -18, 10, '#ffd23c')}</g>`
        })
        mu(mo(h, c))
        // Con ruồi đậu lên trán con thứ hai, không ai nhúc nhích.
        let o = ''
        if (ta > 2.2 && ta < 5.8) {
          const [tx, ty] = M_[1].raSan(the.m1, [2, -74])
          const den_ = tron1((ta - 2.2) / 0.8), di = tron1((ta - 5.1) / 0.6)
          const X = tron(tron(-30, tx, den_), 560, di) + (1 - den_) * 50 * S(ta * 13) + di * 40 * S(ta * 15), Y = tron(tron(380, ty, den_), 240, di) + (1 - den_) * 44 * S(ta * 9)
          const bay = (den_ < 0.99 || di > 0.01) ? 0.4 + 0.6 * Math.abs(S(ta * 40)) : 0.35
          o += `<g transform="translate(${f(X)} ${f(Y)})">${[-1, 1].map((b) => `<ellipse cx="${b * 16}" cy="-12" rx="17" ry="${f(11 * bay + 3)}" fill="#cfeaff" stroke="#2b3a44" stroke-width="3" transform="rotate(${b * -28} ${b * 16} -12)"/>`).join('')}<ellipse cx="0" cy="0" rx="15" ry="18" fill="#4f9e6a" stroke="#fffdf6" stroke-width="4"/>${cham(-7, -11, 7, '#e2402f')}${cham(7, -11, 7, '#e2402f')}</g>`
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 厉: huấn luyện viên trừng mắt, đòi gấp đôi ================= */
  const HLV_X = 772, TAP_X = 280, SAN_T = 946
  /** Độ nâng của cú chống đẩy: 1 là duỗi tay, 0 là sát đất. */
  const day48 = (t) => {
    if (t < 0.5) return 1
    if (t < 3.2) return 0.5 + 0.5 * C(Math.min(t - 0.5, 1.5) * PI * 1.33)
    if (t < 5.6) return 0.5 + 0.5 * C((t - 3.2) * PI * 4)
    return tron(1, 0, tron1((t - 5.75) / 0.25))
  }
  CANH.厉 = {
    lon: 1, dat: SAN_T, D: 8,
    vai: { hlv: { ai: 'muctinh', x: HLV_X, lon: 4.1, them: ['mieng 0 ngang 2.15 hato 2.9 ngang 3.3 hato 3.7 ngang 4.4 hato 4.8 ngang'] }, muc: { ai: 'muctinh', x: TAP_X, lon: 3.3, them: ['mieng 0 leluoi 2.2 o 2.9 bi 5.7 meo'] } },
    dien: [],
    sua(the, ta) {
      const c = the.hlv, p = the.muc
      anTay(c, 'T'); anTay(c, 'P'); anTay(p, 'T'); anTay(p, 'P')
      const gam = xung(ta, 2.15, 2.95)
      c.gx = -1; c.gy = 0.5; if (ta > 2.15) c.mat = 'gian'; else c.mat = 'lo'
      c.q += -0.05 * gam; c.rot = -7 * gam; c.dx += 1.4 * S(ta * 46) * gam
      const n = day48(ta), ngat = tron1((ta - 5.75) / 0.25)
      p.dat = 0; p.dy += (-58 * n) / 3.3 ; p.q += 0.2 * (1 - n) + 0.24 * ngat; p.rot = -9 * (1 - ngat)
      p.gx = 0.6; p.gy = ta < 2.2 ? 0.6 : 0
      if (ta < 2.2) p.mat = 'lo'
      else if (ta < 3.2) p.mat = 'hoang'
      else if (ta < 5.75) p.mat = 'chat'
      else p.mat = 'xx'
    },
    dung(x) {
      const Mc = x.vai.hlv.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ao = lop(x), T = [tay2(x), tay2(x), tay2(x, x.truoc), tay2(x, x.truoc)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), c = the.hlv, p = the.muc
        const gam = xung(ta, 2.15, 2.95), rg = 9 * S(ta * 50) * gam
        let s = nen('#a9e0d6') + may(230, 190, 0.8) + hop(-20, 660 + rg, 1044, 780, 0, '#6fb356') + hop(-20, 760 + rg, 1044, 1044, 0, '#d0673f') + net(`M-20 ${f(762 + rg)}H1044M-20 ${f(862 - rg * 0.5)}H1044M-20 ${f(1002 + rg)}H1044`, '#fffdf6', 10)
        s += net(`M80 ${f(660 + rg)}V500H330V${f(660 + rg)}`, '#fffdf6', 16) + net('M80 540H330M80 590H330M130 500V660M180 500V660M230 500V660M280 500V660', '#fffdf6', 4)
        if (ta > 2.2 && ta < 3.0) s += net([200, 420, 620, 920].map((X, i) => `M${X} ${f(1000 - (i % 2) * 120)}l22-34l20 34`).join(''), '#8f3f22', 10)
        // Bông hoa cạnh đường chạy: cuối cảnh cũng chống đẩy.
        const hn = ta > 6.1 ? 0.5 + 0.5 * C((ta - 6.1) * PI * 2.4) : 1
        const hy = SAN_T - 50 - 66 * hn
        s += net(`M540 ${SAN_T + 30}Q542 ${f(hy + 60)} 546 ${f(hy)}`, '#2f7a34', 14) + [-1, 1].map((b) => net(`M${f(543)} ${f(hy + 44)}Q${f(543 + b * (54 - 10 * hn))} ${f(hy + 40 + 26 * (1 - hn))} ${f(543 + b * 52)} ${SAN_T + 30}`, '#3f8a3a', 15)).join('') + [0, 1, 2, 3, 4, 5].map((i) => cham(f(546 + 30 * C(rad(i * 60))), f(hy + 30 * S(rad(i * 60))), 20, '#ffd23c', 'stroke="#fffdf6" stroke-width="4"')).join('') + cham(546, hy, 27, '#fff3c4') + mat2(546, hy - 4, 11, 8, { gx: -0.7, kieu: ta > 6.1 && hn < 0.4 ? 'vui' : 'tron' })
        s += bong(TAP_X, SAN_T + 14, 150, '#3a1a10', 0.28)
        sau(mo(h, s))
        // Mũ đỏ, còi đeo cổ của huấn luyện viên.
        ao(mo(h, theo(Mc, c, mien('M-25-33Q0-28 25-33L29-10Q0-3-29-10Z', '#f2c23a', 'stroke="#fffdf6" stroke-width="2.400"') + net('M-12-35L2-22L14-35', '#3a3f48', 2.4) + hop(-3, -23, 12, -15, 4, '#c9ced6', 'stroke="#3a3f48" stroke-width="1.600"') + mien('M-26-90Q-24-122 2-122Q26-120 27-90Z', '#e2402f', 'stroke="#fffdf6" stroke-width="2.400"') + hop(-40, -93, 8, -85, 4, '#b8243a', 'stroke="#fffdf6" stroke-width="2"'))))
        // Tua huấn luyện viên: một tua giơ bảng, một tua chống hông.
        const gio = tron1((ta - 2.65) / 0.3) * (1 - tron1((ta - 5.9) / 0.4))
        const BX = tron(690, 556, gio), BY = tron(820, 430, gio)
        chuyen(T[0], Mc, c, -1, gio, [590, 740], [BX - 6, BY + 82])
        thaTua(T[1], Mc, c, 1)
        // Tua mực chống xuống đất, khuỷu khuỳnh ra; xỉu thì xoài ra.
        const n = day48(ta), ngat = tron1((ta - 5.75) / 0.25)
        for (const [i, b] of [[2, -1], [3, 1]]) {
          const vai_ = Mm.raSan(p, vaiT(b))
          const tay_ = [TAP_X + b * tron(150, 186, ngat), SAN_T + 8]
          den(T[i], Mm, p, b, [TAP_X + b * tron(200, 170, n), tron((vai_[1] + tay_[1]) / 2, vai_[1] - 6, 1 - n * 0.4) - 20 * ngat], tay_)
        }
        let o = ''
        if (gio > 0.02) {
          const lat = muot((ta - 3.25) / 0.2), rongk = Math.max(0.06, Math.abs(C(PI * lat)))
          o += `<g transform="translate(${f(BX)} ${f(BY)}) rotate(-6) scale(${r2(rongk * gio)} ${r2(gio)})">${hop(-92, -76, 92, 76, 16, lat > 0.5 ? '#ffe3df' : '#fffdf6', 'stroke="#8a5a34" stroke-width="12"')}${lat > 0.5 ? so(0, 0, '20', 104, '#e0201f') : so(0, 0, '10', 104, M.muc)}</g>` + hop(BX - 9, BY + 74 * gio, BX + 9, BY + 116 * gio, 4, '#8a5a34') + cuon(BX - 3, BY + 100 * gio, -16, Mc, 0.8)
        }
        if (ta > 2.2 && ta < 2.95) { const u = (ta - 2.2) / 0.75, [mx, my] = Mc.raSan(c, [-30, -44]); o += net([0, 1, 2].map((i) => { const r = 30 + i * 36 + 60 * u; return `M${f(mx - r * 0.8)} ${f(my - r * 0.55)}Q${f(mx - r * 1.15)} ${f(my)} ${f(mx - r * 0.8)} ${f(my + r * 0.55)}` }).join(''), '#e2402f', 13, `opacity="${r2(kep((1 - u) / 0.3))}"`) }
        if (ta > 3.3 && ta < 5.75) for (let i = 0; i < 6; i++) { const b = i % 2 ? 1 : -1, u = (ta * 2.2 + i / 6) % 1, [sx, sy] = Mm.raSan(p, [b * 34, -82]); o += giot(sx + b * 90 * u, sy - 30 * S(PI * u) + 70 * u * u, 1.3 * (1 - u * 0.4), '#3f9fd4') }
        if (ta > 5.9) for (let i = 0; i < 3; i++) { const a = ta * 4 + i * 2.1, [sx, sy] = Mm.raSan(p, [0, -118]); o += ngoiSao(sx + 92 * C(a), sy + 24 * S(a), 24, '#ffc933') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 烈: ngựa đỏ bờm lửa lồng lộn, hất mực bay ================= */
  const NG_X = 468, NG_Y = 912, ROM_X = 846
  const NGUA_D = 'M-150 -330Q-60 -352 60 -340Q180 -356 176 -250Q176 -170 90 -166Q-20 -152 -100 -170Q-172 -176 -176 -250Q-206 -292 -232 -356Q-262 -336 -312 -342Q-346 -360 -332 -392L-264 -470L-256 -522L-226 -484Q-170 -470 -150 -410Q-130 -350 -100 -336Z'
  NHAN_VAT.ngualua48 = vat('Ngựa lửa', 520, 372, NGUA_D, { x: 40, y: -440, to: 0 }, () => [], { mau: { mau: '#d9342b' } })
  /** Lưỡi lửa: gốc (x, y), hướng g độ, dài d. */
  const lua48 = (x, y, g, d, t, p = 0) => { const l = 10 * S(t * 17 + p), w = d * 0.34; return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(`M${f(-w)} 0C${f(-w)} ${f(-d * 0.55)} ${f(l - w * 0.2)} ${f(-d * 0.6)} ${f(l)} ${f(-d)}C${f(w * 0.5)} ${f(-d * 0.62)} ${f(w * 1.2)} ${f(-d * 0.42)} ${f(w)} 0Z`, '#ff8a14', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"')}${mien(`M${f(-w * 0.5)} 0C${f(-w * 0.5)} ${f(-d * 0.3)} ${f(l * 0.5)} ${f(-d * 0.36)} ${f(l * 0.6)} ${f(-d * 0.58)}C${f(w * 0.4)} ${f(-d * 0.34)} ${f(w * 0.6)} ${f(-d * 0.22)} ${f(w * 0.5)} 0Z`, '#ffd23c')}</g>` }
  /** Dáng ngựa theo giây: [x, chân y, nghiêng độ]. */
  const nguaT = (t) => {
    const rot = moc(t, [[0.4, 0], [0.75, 22], [1.05, -4], [1.4, -20], [1.7, 4], [2.05, 25], [2.35, 2], [2.7, -22], [3.0, 2], [3.2, 27], [3.6, 0]])
    const nhay = Math.abs(S((t - 0.4) * PI * 1.55)) * (t > 0.4 && t < 3.6 ? 1 : 0)
    return [NG_X + 26 * S((t - 0.4) * 4.6) * (t > 0.4 && t < 3.4 ? 1 : 0), NG_Y - 58 * nhay - (rot < 0 ? -rot * 1.7 : rot * 2.2), rot]
  }
  CANH.烈 = {
    lon: 1, dat: NG_Y, D: 7.8,
    vai: { ngua: { ai: 'ngualua48', x: NG_X, y: NG_Y, lon: 1 }, muc: { ai: 'muctinh', x: 450, lon: 2.6, them: ['mieng 0 o 0.8 ha 1.8 hato 3.1 ha 4.0 0 4.5 o 5.6 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      const q = the.ngua, p = the.muc, [X, Y, rot] = nguaT(ta)
      toiCho(q, vai.ngua.m, X, Y); q.rot = rot; q.dat = 0
      if (ta > 5.2 && ta < 7.4) q.dy -= 10 * Math.abs(S((ta - 5.2) * 8))
      anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const nem = kep((ta - 3.15) / 0.8)
      if (nem <= 0) {
        const [mx, my] = vai.ngua.m.raSan(q, [34, -322])
        toiCho(p, vai.muc.m, mx, my - 16 * Math.abs(S(ta * 11)) * (ta > 0.5 ? 1 : 0)); p.rot = rot * 0.7 + 9 * S(ta * 13) * (ta > 0.5 ? 1 : 0)
        p.mat = ta > 0.7 ? 'hoang' : null; if (ta > 1.8 && ta < 3.15) p.mat = 'chat'
      } else {
        const lun = tron1((ta - 3.95) / 0.2), ngoi = tron1((ta - 4.5) / 0.5)
        toiCho(p, vai.muc.m, tron(590, ROM_X, nem), tron(610, 880, nem) - 360 * S(PI * nem) + lun * 130 - ngoi * 184)
        p.rot = nem < 1 ? 26 * S(PI * nem) : 0; p.q += 0.16 * rung(ta, 3.95, 15, 5)
        p.mat = nem < 1 ? 'xoay' : ta < 4.6 ? 'chat' : 'hoang'
        if (ta > 4.6) { p.dx += 1.2 * S(ta * 44) * (ta > 5.0 ? 1 : 0.3); p.gx = -1; p.gy = 0 }
      }
    },
    dung(x) {
      const Mn = x.vai.ngua.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ngua = lop(x), rom = lop(x), T = [tay2(x), tay2(x)], ve = lop(x), sauN = lop(x, x.sau)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.ngua, p = the.muc
        const [, , rot] = nguaT(ta)
        let s = nen('#ffb877') + cham(190, 700, 150, '#ffd86b') + hop(-20, 700, 1044, 1044, 0, '#b8673a') + net('M-20 700H1044', '#8f4a28', 10) + net('M60 990h80M300 960h110M560 1000h90M920 970h80', '#8f4a28', 12)
        for (const X of [60, 200, 340, 480, 620, 760, 900]) s += net(`M${X} 704V622`, '#8f4a28', 18)
        s += net('M-20 646H1044', '#8f4a28', 14)
        // Bụi tung lên mỗi lần móng nện xuống.
        for (const [t0, X] of [[1.05, 300], [1.7, 560], [2.35, 290], [3.0, 540], [5.45, 290], [5.85, 290], [6.25, 290]]) { const u = (ta - t0) / 0.55; if (u > 0 && u < 1) s += [-2, -1, 1, 2].map((b) => cham(f(X + b * (30 + 50 * u)), f(NG_Y - 10 - 36 * u * Math.abs(b) * 0.5), f((26 - Math.abs(b) * 5) * (1 - u * 0.4)), '#e8b98a', `opacity="${r2(1 - u)}"`)).join('') }
        sau(mo(h, s))
        // Chân, đuôi, bờm lửa, mặt ngựa.
        const da = tron1((ta - 5.2) / 0.3)
        const chan = (hx, pha_, truoc) => {
          const bay = ta > 0.4 && ta < 3.5 ? S(ta * 9.7 + pha_) : 0
          const co = truoc ? Math.max(0, -rot) / 22 : Math.max(0, rot) / 25
          let ex = hx + 34 * bay + (truoc ? -70 : 90) * co, ey = -6 - 60 * co - 24 * Math.max(0, bay)
          if (truoc && pha_ === 0 && da > 0) { const g = Math.abs(S((ta - 5.2) * 8)); ex -= 54 * g * da; ey -= 80 * g * da }
          const kx = (hx + ex) / 2 + (truoc ? -30 : 34) * (0.4 + co), ky = -100 - 20 * co
          return net(`M${hx} -200L${f(kx)} ${f(ky)}L${f(ex)} ${f(ey)}`, '#fffdf6', 44) + net(`M${hx} -200L${f(kx)} ${f(ky)}L${f(ex)} ${f(ey)}`, truoc ? (pha_ ? '#a82620' : '#d9342b') : (pha_ === 1.6 ? '#a82620' : '#d9342b'), 30) + net(`M${f(ex - 4)} ${f(ey)}h8`, '#4a2a1a', 34)
        }
        const t_ = ta * 1
        let n = chan(-96, 2.4, true) + chan(96, 1.6, false)
        n += [[172, -290, 64, 140], [176, -262, 92, 130], [168, -310, 36, 110]].map(([X, Y, g, d], i) => lua48(X, Y, g + 10 * S(ta * 8 + i), d, t_, i)).join('')
        n += chan(-134, 0, true) + chan(134, 4, false)
        const bom_ = [[-228, -490, 20, 92], [-190, -458, 42, 110], [-160, -412, 58, 120], [-136, -372, 66, 104], [-112, -342, 58, 80]].map(([X, Y, g, d], i) => lua48(X, Y, g + 9 * S(ta * 9 + i * 1.3), d * (1 + 0.14 * S(ta * 13 + i * 2)), t_, i * 2)).join('')
        const mat_ = cham(-250, -430, 24, '#fffdf6', `stroke="${M.muc}" stroke-width="5"`) + cham(-257, -426, 12, M.muc) + net('M-284 -462L-226 -448', M.muc, 11) + cham(-316, -374, 8, M.muc) + net('M-326 -352Q-298 -346 -274 -358', M.muc, 7) + mien('M-236 -480L-250 -526L-220 -496Z', '#8f1f1a')
        sauN(mo(h, theo(Mn, q, n)))
        ngua(mo(h, theo(Mn, q, bom_ + mat_)))
        // Đống rơm.
        const lay = 8 * rung(ta, 3.95, 20, 6)
        let r = `<g transform="translate(${ROM_X} 0)">${mien(`M-180 1056Q-200 842 -104 ${f(800 + lay)}Q-70 ${f(752 - lay)} -20 ${f(784 + lay)}Q20 ${f(744 - lay)} 62 ${f(788 + lay)}Q120 ${f(770 - lay)} 138 840Q200 880 184 1056Z`, '#f0c24a', VT)}${net('M-140 910l40-44M-96 930l20-60M-30 912l48-40M40 940l10-58M96 900l46 20M-60 842l24-34M70 838l-20-30M-150 946h60M50 948h80', '#c99222', 8)}</g>`
        if (ta > 3.95 && ta < 4.6) { const u = (ta - 3.95) / 0.65; for (let i = 0; i < 10; i++) { const b = i % 2 ? 1 : -1; r += net(`M${f(ROM_X + b * (30 + 140 * u * ((i % 5) / 4 + 0.3)))} ${f(780 - 220 * S(PI * u) * (0.4 + (i % 3) / 4))}l${20 * b} ${i % 3 * 9 - 9}`, '#e8b83a', 9) } }
        rom(mo(h, r))
        // Tua mực bám cổ ngựa; bay thì dang ra; trong rơm thì bám mép rơm.
        if (ta <= 3.15) { for (const [i, b] of [[0, -1], [1, 1]]) den(T[i], Mm, p, b, Mn.raSan(q, [-60 + b * 20, -430 + b * 40]), Mn.raSan(q, [-150 + b * 12, -384 + b * 30])) }
        else if (ta < 3.95) { for (const [i, b] of [[0, -1], [1, 1]]) den(T[i], Mm, p, b, Mm.raSan(p, [b * 56, -30]), Mm.raSan(p, [b * 62, -66 + 14 * S(ta * 30 + b)])) }
        else { const u = tron1((ta - 4.6) / 0.3); for (const [i, b] of [[0, -1], [1, 1]]) { const c = [ROM_X + b * 100, 812]; if (u > 0.01) den(T[i], Mm, p, b, [ROM_X + b * 150, 830], c, u); else thaTua(T[i], Mm, p, b, 0) } }
        let o = ''
        // Ngựa phì ra lửa.
        for (const t0 of [4.7, 5.5, 6.4]) { const u = (ta - t0) / 0.6; if (u > 0 && u < 1) { const [mx, my] = Mn.raSan(q, [-336, -372]); o += `<g opacity="${r2(kep((1 - u) / 0.35))}">${lua48(mx - 8 * u, my + 4, -96, 46 + 56 * u, ta)}${lua48(mx - 6 * u, my + 22, -122, 32 + 40 * u, ta, 3)}</g>` } }
        if (ta > 4.6) { const [hx, hy] = Mm.raSan(p, [0, -112]); o += net(`M${f(hx - 30)} ${f(hy + 30)}l26-14M${f(hx + 40)} ${f(hy + 20)}l-22 16M${f(hx)} ${f(hy - 4)}l18 10`, '#f0c24a', 9) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 腐: khúc gỗ lâu ngày mục ra thành vụn ================= */
  const GO_X = 624, GO_Y = 930
  const GO_D = 'M-250 -250Q0 -268 240 -250Q292 -246 292 -126Q292 -6 240 -4Q0 12 -250 -4Q-294 -8 -294 -126Q-294 -246 -250 -250Z'
  NHAN_VAT.khucgo48 = vat('Khúc gỗ', 590, 262, GO_D, { x: 20, y: -140, to: 0 }, () => [], { mau: { mau: '#c4863f' } })
  const nam48 = (x, y, k, g = 0) => (k <= 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${g}) scale(${r2(k)})">${mien(goc([[-18, -56, 8], [18, -56, 8], [24, 4, 10], [-24, 4, 10]]), '#f6e8cc', 'stroke="#fffdf6" stroke-width="5"')}${mien('M-60-50Q-56-118 0-120Q56-118 60-50Q30-38 0-42Q-30-38-60-50Z', '#e2483a', 'stroke="#fffdf6" stroke-width="7"')}${cham(-26, -78, 10, '#fffdf6')}${cham(8, -98, 9, '#fffdf6')}${cham(30, -68, 8, '#fffdf6')}</g>`)
  const DOM = [[-200, -200, 26], [-130, -52, 34], [-60, -214, 20], [112, -210, 30], [190, -70, 36], [224, -186, 18], [-226, -94, 22], [70, -40, 22], [-10, -236, 14]]
  CANH.腐 = {
    lon: 1, dat: GO_Y, D: 7.8,
    vai: { go: { ai: 'khucgo48', x: GO_X, y: GO_Y, lon: 1 }, muc: { ai: 'muctinh', x: 148, lon: 3.2, them: ['mieng 0 cuoi 1.6 ngang 3.0 o 4.4 ngang 4.7 ha 5.6 o 6.4 0 6.5 meo'] } },
    dien: [],
    sua(the, ta) {
      const q = the.go, p = the.muc
      q.dat = 0; q.hien = ta < 4.6 ? 1 : 0.001
      q.q += 0.03 * rung(ta, 4.4, 24, 6)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 1; p.gy = ta < 4.6 ? (ta < 3.6 ? -0.3 : 0) : 0.6
      if (ta > 4.65 && ta < 5.6) { p.mat = 'hoang'; p.q -= 0.07 * S(PI * kep((ta - 4.65) / 0.4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.go.m, sau = lop(x, x.sau), go = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.go
        const gia = tron1((ta - 0.6) / 3.4)
        // Ngày đêm chạy nhanh: mặt trời, mặt trăng đuổi nhau.
        const vong = ta > 0.5 && ta < 4.3 ? (ta - 0.5) * 0.75 : ta >= 4.3 ? 2.85 + 0.15 * tron1((ta - 4.3) / 0.6) : 0
        const u = (vong + 0.25) % 1, dem = kep(0.5 - 2.2 * S(PI * 2 * u))
        let s = nen(pha('#cfe9f7', '#4a4f86', dem))
        const tr = (v, m, trang) => { const a = PI * (1 - v * 2); if (v > 0.5) return ''; const X = 512 + 430 * C(a), Y = 500 - 360 * S(a); return trang ? cham(f(X), f(Y), 58, '#fff6d0') + cham(f(X + 26), f(Y - 16), 50, pha('#cfe9f7', '#4a4f86', dem)) : cham(f(X), f(Y), 66, '#ffc933') + net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const b = rad(i * 45 + ta * 60); return `M${f(X + 84 * C(b))} ${f(Y + 84 * S(b))}l${f(26 * C(b))} ${f(26 * S(b))}` }).join(''), '#ffc933', 14) }
        s += tr(u, '', false) + tr((u + 0.5) % 1, '', true)
        s += mien('M-30 640Q240 560 520 620Q800 540 1060 630V1060H-30Z', pha('#8fbf7a', '#5f8a6a', dem)) + hop(-20, 820, 1044, 1044, 0, '#6f9a58') + net('M-20 820H1044', '#4f7a40', 10) + net('M60 990l-10-30M60 990v-38M60 990l14-28M400 1004l-10-30M400 1004l12-30M960 986l-12-28M960 986l12-32', '#4f7a40', 9)
        sau(mo(h, s))
        const vo = kep((ta - 4.6) / 0.55)
        const nhan = tron1((ta - 1.8) / 2)
        const go_ = pha('#c4863f', '#7a5a42', gia)
        let g = ''
        if (ta < 4.6) {
          let d = `<path d="${GO_D}" fill="${go_}" stroke="#fffdf6" stroke-width="8" opacity="${r2(h)}"/>`
          d += `<ellipse cx="240" cy="-127" rx="50" ry="122" fill="${pha('#f0cf98', '#a8916e', gia)}" stroke="#fffdf6" stroke-width="6"/><ellipse cx="240" cy="-127" rx="28" ry="74" fill="none" stroke="${go_}" stroke-width="8"/><ellipse cx="240" cy="-127" rx="9" ry="26" fill="${go_}"/>`
          d += net('M-250 -186q70-8 130 0M-80 -60q90 10 170-2M-260 -44q50 6 80 0M60 -206q60 6 110-2', pha('#9a6428', '#54402e', gia), 9)
          DOM.forEach(([X, Y, r], i) => { const v = muot((ta - 0.9 - i * 0.3) / 0.9); if (v > 0.01) d += cham(X, Y, f(r * v), '#b9e4c8') + cham(f(X - r * 0.3 * v), f(Y - r * 0.2 * v), f(r * 0.3 * v), '#f2fff6') + cham(f(X + r * 0.36 * v), f(Y + r * 0.26 * v), f(r * 0.18 * v), '#7fbf98') })
          const buon = ta > 2.6
          d += mat2(-70, -146, 52, 27, { gx: ta > 4.3 ? -1 : -0.3, gy: buon ? 0.5 : 0, kieu: chop(ta, 1) }) + (buon ? net('M-152 -176Q-124 -188 -96 -176M-44 -176Q-16 -188 12 -176', M.muc, 9) : '') + net(ta < 1.8 ? 'M-104 -100Q-70 -62 -36 -100' : ta < 3 ? 'M-96 -88H-44' : 'M-100 -76Q-70 -102 -40 -76', M.muc, 10)
          if (nhan > 0.01) d += `<g opacity="${r2(nhan)}">${net('M-174 -122q14 10 30 6M-176 -96q18 4 30-6M34 -122q-14 10-30 6M36 -96q-18 4-30-6M-108 -212q38 12 76 0', '#4a3222', 7)}</g>`
          g = theo(Mg, q, d)
        } else {
          // Đống vụn: khối gỗ sụp xuống.
          const cao = tron(250, 112, muot(vo))
          g = mien(`M${GO_X - 300} ${GO_Y}Q${GO_X - 290} ${f(GO_Y - cao * 0.7)} ${GO_X - 190} ${f(GO_Y - cao * 0.62)}Q${GO_X - 150} ${f(GO_Y - cao * 1.12)} ${GO_X - 60} ${f(GO_Y - cao * 0.92)}Q${GO_X + 20} ${f(GO_Y - cao * 1.3)} ${GO_X + 100} ${f(GO_Y - cao * 0.86)}Q${GO_X + 190} ${f(GO_Y - cao)} ${GO_X + 220} ${f(GO_Y - cao * 0.56)}Q${GO_X + 300} ${f(GO_Y - cao * 0.5)} ${GO_X + 310} ${GO_Y}Z`, '#8a6648', VT)
          for (let i = 0; i < 26; i++) { const X = GO_X - 260 + ((i * 89) % 540), Y = tron(GO_Y - 250 + ((i * 47) % 200), GO_Y - 8 - ((i * 31) % 70), muot(vo * 1.3 - (i % 4) * 0.1)); g += `<rect x="-18" y="-13" width="36" height="26" rx="7" fill="${['#7a5a42', '#a07a50', '#5f4432'][i % 3]}" stroke="#fffdf6" stroke-width="3" transform="translate(${X} ${f(Y)}) rotate(${(i * 67) % 90 - 45})"/>` }
          if (ta > 5.6) g += mat2(GO_X - 34, GO_Y - 76, 46, 27, { gx: -0.6, gy: -0.2, kieu: (ta > 6.05 && ta < 6.22) || (ta > 6.9 && ta < 7.07) ? 'nham' : 'tron' })
        }
        // Nấm mọc trên lưng và bên hông; gỗ vụn rồi nấm vẫn đứng.
        const rot_ = muot(vo)
        for (const [X, Y1, Y2, k, gg, t0] of [[-190, -246, -40, 1, -10, 1.3], [-118, -258, -108, 0.7, 8, 2.2], [132, -256, -96, 1.15, 6, 1.8], [-288, -90, -8, 0.8, -46, 2.8], [44, -260, -130, 0.6, -4, 3.2]]) g += nam48(GO_X + X, GO_Y + tron(Y1, Y2, rot_), k * nay((ta - t0) / 0.7), gg)
        go(mo(h, g))
        // Tua mực chạm một cái.
        const chia = tron1((ta - 4.0) / 0.4) * (1 - tron1((ta - 4.6) / 0.35))
        chuyen(T[1], Mm, p, 1, chia, [300, 800], [344, 782])
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (ta > 4.4 && ta < 4.75) o += toe(346, 780, (ta - 4.4) / 0.35, { n: 9, r: 26, d: 36, w: 10, mau: '#e2882a' })
        if (vo > 0 && vo < 1) for (let i = 0; i < 8; i++) { const b = i % 2 ? 1 : -1; o += cham(f(GO_X + b * (60 + 280 * vo * ((i % 4) / 4 + 0.3))), f(GO_Y - 110 - 90 * S(PI * vo)), f(30 - (i % 3) * 7), '#e0c6a0', `opacity="${r2(1 - vo)}"`) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 污: ống cống nhả nước đen ra dòng sông ================= */
  const MN = 420, DAY_S = 920, ONG_Y = 600
  const ONG_D = goc([[-180, -168, 18], [90, -168, 18], [90, 0, 18], [-180, 0, 18]])
  NHAN_VAT.ongcong48 = vat('Ống cống', 270, 168, ONG_D, { x: 20, y: -110, to: 0 }, () => [], { mau: { mau: '#9aa4ac' } })
  // [x đầu, y, màu, cỡ, x dồn về]
  const CA = [[560, 700, '#ff8a2e', 1.1, 108], [330, 800, '#ffd23c', 0.95, 122], [430, 560, '#f2659c', 0.9, 128], [690, 830, '#58b84f', 1, 300]]
  const ban48 = (t) => moc(t, [[1.2, 900], [4.4, -80]])
  CANH.污 = {
    lon: 1, dat: 420, D: 8.2,
    vai: { ong: { ai: 'ongcong48', x: 944, y: ONG_Y + 84, lon: 1 }, muc: { ai: 'muctinh', x: 704, y: 428, lon: 3.1, them: ['mieng 0 cuoi 0.9 o 1.6 ngang 2.6 o 3.6 meo 5.8 bi 7.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const q = the.ong, p = the.muc
      q.dat = 0
      const khac = xung(ta, 0.75, 1.0) + xung(ta, 1.05, 1.3)
      q.q += 0.1 * khac; q.dx -= 14 * khac + 2 * S(ta * 30) * xung(ta, 1.3, 5.8)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = ta < 5.8 ? -0.7 : 0.8; p.gy = ta < 7 ? 0.9 : 0
      if (ta > 0.8 && ta < 1.5) p.mat = 'hoang'
      if (ta > 3.6 && ta < 5.6) p.mat = 'buon'
      p.rot = 9 * tron1((ta - 5.8) / 0.3) * (1 - tron1((ta - 7.0) / 0.3))
      if (ta > 7.1) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mo_ = x.vai.ong.m, sau = lop(x, x.sau), ong = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ong
        const F = ban48(ta)
        let s = nen('#d4f0fb') + may(200, 140, 0.8) + may(470, 240, 0.6) + hop(-20, MN, 1044, 1044, 0, '#6cc8ea') + net(`M60 ${MN + 60}h90M300 ${MN + 40}h70M520 ${MN + 80}h90`, '#c4ecfa', 10)
        // Nước đen loang dần từ phải sang trái.
        const song = (X) => `M1060 ${MN}H${f(X)}${[0, 1, 2, 3, 4].map((i) => { const y0 = MN + i * 120, w = 46 * S(ta * 3 + i * 2); return `Q${f(X - 50 + w)} ${y0 + 60} ${f(X + 14 * S(i + ta))} ${y0 + 120}` }).join('')}V1060H1060Z`
        if (ta > 1.2) s += mien(song(F), '#4f4a6e') + (ta < 4.6 ? mien(song(F + 120), '#3b3654') : mien(song(-100), '#453f62'))
        s += mien(`M-30 ${DAY_S}Q200 ${DAY_S - 40} 420 ${DAY_S}Q700 ${DAY_S + 30} 1060 ${DAY_S - 20}V1060H-30Z`, '#e0c48a')
        // Rong héo dần khi nước đen tới.
        for (const [X, cao] of [[70, 200], [250, 150], [520, 220], [780, 160], [950, 190]]) { const heo = tron1((X - F + 60) / 140) * (ta > 1.2 ? 1 : 0), l = 16 * S(ta * 2.4 + X); s += net(`M${X} ${DAY_S}C${f(X - 30 + l)} ${f(DAY_S - cao * 0.4)} ${f(X + 30 + l + 40 * heo)} ${f(DAY_S - cao * 0.7 + 60 * heo)} ${f(X + l * (1 - heo) + 90 * heo)} ${f(DAY_S - cao * (1 - 0.6 * heo))}`, pha('#3f9a4a', '#8a7a4a', heo), 24) }
        // Cá: vui; gặp nước đen thì bịt mũi bơi dồn sang trái.
        CA.forEach(([X0, Y0, m, k, X1], i) => {
          const gap = ta > 1.2 && F < X0 + 130
          const chay = tron1((ta - (1.2 + (900 - X0 - 130) / 306)) / 1.3)
          const X = tron(X0 + 22 * S(ta * 1.7 + i), X1, chay), Y = Y0 + 12 * S(ta * 3 + i * 2), quay = chay > 0.02 && chay < 0.98 ? 3 * S(ta * 22) : 0
          let c = mien(`M54 0L104-40Q96 0 104 40Z`, m, 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"') + `<ellipse cx="0" cy="0" rx="68" ry="46" fill="${m}" stroke="#fffdf6" stroke-width="7"/>` + mat2(-24, -12, 17, 13, { gx: gap ? 0 : -0.7, gy: gap ? 0.3 : 0, kieu: gap && Math.floor(ta * 1.6 + i * 0.7) % 3 === 0 ? 'nham' : chop(ta, i) })
          c += gap ? net('M-36-36L-50-30M-12-36L2-30', M.muc, 6) + mien(`M10 44Q-20 56-58 26Q-72 4-56 6Q-30 30 8 22Z`, pha(m, '#000000', 0.18), 'stroke="#fffdf6" stroke-width="5"') : net('M-48 14Q-32 30-14 16', M.muc, 6)
          s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(quay)}) scale(${k})">${c}</g>`
        })
        // Chai lọ nổi.
        for (const [X, t0, g] of [[220, 4.3, -20], [470, 4.6, 70], [660, 4.9, 30]]) { const v = nay((ta - t0) / 0.6); if (v > 0.02) s += `<g transform="translate(${X} ${f(MN + 6 + 9 * S(ta * 3 + X))}) rotate(${g + 6 * S(ta * 2 + X)}) scale(${r2(v)})">${mien(goc([[-52, -24, 14], [30, -24, 14], [46, -12, 4], [66, -12, 4], [66, 12, 4], [46, 12, 4], [30, 24, 14], [-52, 24, 14]]), X === 470 ? '#c9ced6' : '#8fd8a8', 'stroke="#fffdf6" stroke-width="6"')}${hop(-30, -22, 6, 22, 3, X === 660 ? '#f2b632' : '#e2786a')}</g>` }
        // Bờ cỏ bên phải, nơi mực đứng.
        s += mien(`M560 ${MN + 10}Q566 ${MN - 26} 620 ${MN - 20}L1060 ${MN - 20}V${MN + 40}H600Q560 ${MN + 40} 560 ${MN + 10}Z`, '#7fbf5a', VT) + net(`M-20 ${MN}H550`, '#fffdf6', 10)
        sau(mo(h, s))
        // Miệng ống, mắt gian; cuối cảnh bị dán chéo băng dính.
        const dan1 = tron1((ta - 6.3) / 0.3), dan2 = tron1((ta - 6.7) / 0.3)
        const nha = ta > 1.2 && ta < 6.3
        let d = `<ellipse cx="-172" cy="-84" rx="42" ry="88" fill="#6c747c" stroke="#fffdf6" stroke-width="7"/><ellipse cx="-172" cy="-84" rx="24" ry="60" fill="#2c2a3a"/>` + hop(-110, -172, -78, 4, 6, '#6c747c') + hop(20, -172, 52, 4, 6, '#6c747c')
        const bit = dan2 > 0.5
        d += mat2(-30, -108, 34, 23, { gx: bit ? 0.6 : -0.9, gy: 0.2, kieu: ta > 7.3 ? 'nham' : 'tron' }) + net(bit ? 'M-78 -146L-44 -134M18 -146L-16 -134' : 'M-78 -136Q-52 -150 -40 -132M18 -136Q-8 -150 -20 -132', M.muc, 10) + net(bit ? 'M-52 -46Q-30 -62 -8 -46' : 'M-64 -60Q-30 -20 14 -62', M.muc, 10)
        const bang = (g, k) => (k > 0.01 ? `<g transform="translate(-172 -84) rotate(${g}) scale(${r2(k)} 1)">${hop(-86, -20, 86, 20, 4, '#ffd86b', 'stroke="#fffdf6" stroke-width="6"')}${net('M-60-20v40M60-20v40', '#c99222', 5)}</g>` : '')
        d += bang(52, dan1) + bang(-52, dan2)
        ong(mo(h, theo(Mo_, q, d)))
        let o = ''
        const [ox, oy] = Mo_.raSan(q, [-182, -84])
        // Ho khạc, rồi nhả nước đen.
        for (const t0 of [0.75, 1.05]) { const u = (ta - t0) / 0.4; if (u > 0 && u < 1) o += [0, 1, 2].map((i) => cham(f(ox - 40 - 110 * u - i * 18), f(oy + (i - 1) * 46 * (0.4 + u)), f(24 - i * 4), '#7a7590', `opacity="${r2(1 - u)}"`)).join('') }
        if (nha) { let d_ = ''; for (let i = 0; i <= 14; i++) { const v = i / 14; d_ += (i ? 'L' : 'M') + f(ox + 6 - 150 * v) + ' ' + f(oy + 26 + 130 * v * v + 9 * S(v * 10 - ta * 9)) } o += net(d_, '#4f4a6e', 58) }
        // Tua mực cầm băng dính dán xuống.
        const cam = tron1((ta - 5.85) / 0.3) * (1 - tron1((ta - 7.1) / 0.35))
        const diem = [ox + 14 - 40 * S(ta * 14) * (ta > 6.3 && ta < 7.0 ? 1 : 0), oy - 44]
        chuyen(T[1], Mm, p, 1, cam, [ox + 120, 380], diem)
        thaTua(T[0], Mm, p, -1)
        if (cam > 0.02) o += cham(f(diem[0]), f(diem[1]), f(34 * cam), '#ffd86b', 'stroke="#fffdf6" stroke-width="6"') + cham(f(diem[0]), f(diem[1]), f(13 * cam), '#c99222') + cuon(diem[0], diem[1] - 6, -30, Mm, 0.9)
        if (ta > 7.2) o += chumSao([[700, 540, 28], [716, 690, 22]], ta, tron1((ta - 7.2) / 0.3), '#ffd86b')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 糟: làm đổ một thứ, kéo theo cả bếp ================= */
  const SAN_B = 948, BAN_X = 748, BAN_M = 700
  NHAN_VAT.hopsua48 = vat('Hộp sữa', 108, 172, 'M-54 0L-54 -124L-30 -158L-30 -172L30 -172L30 -158L54 -124L54 0Z', { x: 14, y: -70, to: 0 }, () => [], { mau: { mau: '#f4f8ff' } })
  const dia48 = (x, y, g, m = '#8fd3f4') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})"><ellipse cx="0" cy="0" rx="66" ry="17" fill="#fffdf6" stroke="#5d7a94" stroke-width="7"/><ellipse cx="0" cy="-2" rx="36" ry="7" fill="none" stroke="${m}" stroke-width="7"/></g>`
  const coc48 = (x, y, g, m) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(goc([[-30, -36, 6], [30, -36, 6], [24, 32, 12], [-24, 32, 12]]), m, 'stroke="#fffdf6" stroke-width="6"')}${net('M30-18q28 4 2 30', m, 11)}</g>`
  const banh48 = (kem, dau = true) => hop(-108, -74, 108, 0, 22, '#f2a8b8', 'stroke="#fffdf6" stroke-width="7"') + net('M-100-36H100', '#e2788c', 10) + mien(`M-112-70Q-112-104-70-100Q-40-124 0-106Q44-126 74-100Q116-104 112-70Q96-48 80-66Q64-${kem} 48-68Q28-54 12-70Q-6-44-26-68Q-44-52-62-68Q-90-46-112-70Z`, '#fffdf6', 'stroke="#e8d8c8" stroke-width="5" stroke-linejoin="round"') + (dau ? cham(0, -126, 22, '#e2303a', 'stroke="#fffdf6" stroke-width="6"') + net('M2-146q8-20 26-22', '#3f7a34', 7) : '')
  CANH.糟 = {
    lon: 1, dat: SAN_B, D: 7.8,
    vai: { hop: { ai: 'hopsua48', x: 590, y: BAN_M, lon: 1 }, muc: { ai: 'muctinh', x: 250, lon: 3.5, them: ['mieng 0 cuoi 0.95 o 1.9 ha 2.6 hato 3.6 o 4.2 ngang 6.45 o 7.2 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.hop
      anTay(p, 'T'); anTay(p, 'P')
      // Đổ hộp sữa.
      const do_ = tron1((ta - 0.82) / 0.4)
      toiCho(q, vai.hop.m, 590 - 62 * do_, BAN_M + (SAN_B - 4 - BAN_M) * tron1((ta - 1.0) / 0.35) - 54 * S(PI * kep((ta - 1.0) / 0.35)))
      q.rot = 96 * do_; q.dat = 0
      // Giẫm, trượt, vồ khăn, bánh úp đầu, ngồi đờ.
      const buoc = tron1((ta - 1.3) / 0.45), ngoi = tron1((ta - 4.35) / 0.35)
      const truot = xung(ta, 1.8, 2.45)
      toiCho(p, vai.muc.m, tron(250, 362, buoc) + 26 * S(ta * 22) * truot, SAN_B - 74 * truot)
      p.dat = truot > 0.1 ? 0 : 1
      if (ta > 1.3 && ta < 1.8) chanChay(p, ta * 2.8, 0.8)
      if (ta > 1.8 && ta < 2.45) { p.rot = 17 * S(ta * 19) * truot - 8 * truot; chanChay(p, ta * 6, 1) }
      if (ta > 2.4 && ta < 3.6) p.rot = -9 * tron1((ta - 2.5) / 0.25)
      p.q += 0.24 * rung(ta, 3.6, 17, 5) + 0.18 * ngoi
      p.gx = ta < 1.3 ? 1 : ta < 4.2 ? 0.5 : 0; p.gy = ta < 1.3 ? 0.3 : ta < 3.6 ? -0.7 : 0
      if (ta > 1.8 && ta < 3.6) p.mat = 'hoang'
      else if (ta >= 3.6 && ta < 4.2) p.mat = 'chat'
      else if (ta >= 4.35) p.mat = ta > 6.45 && ta < 7.1 ? 'lo' : 'do'
      if (ta > 6.45) { p.gx = 1; p.gy = 0.8 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mh = x.vai.hop.m, sau = lop(x, x.sau), nhan = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.hop
        let s = nen('#fff0b8') + net([150, 290, 430, 570].map((Y) => `M-20 ${Y}H1044`).join('') + [80, 230, 380, 530, 680, 830, 980].map((X) => `M${X} -20V710`).join(''), '#f2dc8a', 7)
        s += hop(-20, 796, 1044, 1044, 0, '#c9d8d2') + [...Array(8)].map((_, i) => `<path d="M${i * 150 - 40} 796h75l-24 252h-75Z" fill="#a9bfb8"/>`).join('') + net('M-20 796H1044', '#8fa69e', 10)
        s += hop(120, 200, 380, 226, 6, '#a8703c') + [[160, '#e2786a'], [250, '#8fbf7a'], [330, '#8fb4e2']].map(([X, m]) => hop(X - 32, 124, X + 32, 200, 16, m, 'stroke="#fffdf6" stroke-width="6"')).join('')
        // Bàn và khăn caro (bị kéo tuột xuống đất).
        s += hop(626, 700, 662, 948, 6, '#8a5a34') + hop(900, 700, 936, 948, 6, '#8a5a34') + hop(588, 690, 966, 722, 8, '#a8703c', 'stroke="#fffdf6" stroke-width="7"')
        const keo = tron1((ta - 2.95) / 0.5)
        const kx = tron(0, -290, keo), ky = tron(0, 236, keo)
        const khan = `M${f(592 + kx)} ${f(678 + ky)}H${f(962 + kx * 0.7)}L${f(966 + kx * 0.6)} ${f(776 + ky * 0.7)}Q${f(910 + kx * 0.7)} ${f(744 + ky * 0.8)} ${f(866 + kx * 0.8)} ${f(778 + ky * 0.72)}Q${f(810 + kx * 0.8)} ${f(746 + ky * 0.8)} ${f(760 + kx * 0.9)} ${f(780 + ky * 0.75)}Q${f(700 + kx)} ${f(748 + ky * 0.85)} ${f(656 + kx)} ${f(782 + ky * 0.78)}L${f(590 + kx)} ${f(770 + ky * 0.8)}Z`
        s += mien(khan, '#e2544a', VT) + net([0.2, 0.4, 0.6, 0.8].map((v) => `M${f(592 + kx + 370 * v)} ${f(682 + ky)}l${f(-4)} ${f(72)}`).join('') + `M${f(598 + kx)} ${f(718 + ky)}H${f(958 + kx * 0.7)}`, '#fffdf6', 9)
        // Vũng sữa.
        const loang = tron1((ta - 1.15) / 0.55)
        if (loang > 0.01) s += `<g transform="translate(430 ${SAN_B + 8}) scale(${r2(loang)})">${mien('M-170 0Q-180-40-90-38Q-50-66 30-48Q120-64 150-28Q214-12 160 16Q120 46 30 32Q-60 52-120 30Q-196 28-170 0Z', '#fdfdff', 'stroke="#c9d6e6" stroke-width="7"')}${cham(-60, -12, 16, '#e4eefb')}${cham(80, -4, 11, '#e4eefb')}</g>`
        sau(mo(h, s))
        // Nhãn hộp sữa.
        nhan(mo(h, theo(Mh, q, hop(-54, -92, 54, -36, 0, '#4f86d6') + mien('M0-86C12-72 18-64 18-56A18 18 0 0 1-18-56C-18-64-12-72 0-86Z', '#fffdf6') + net('M-30-124H30', '#c9d6e6', 6))))
        // Tua: quơ đổ hộp, rồi vồ khăn, rồi buông xuôi.
        const quo = tron1((ta - 0.55) / 0.25) * (1 - tron1((ta - 1.05) / 0.25))
        const vo = tron1((ta - 2.45) / 0.3) * (1 - tron1((ta - 3.45) / 0.25))
        if (quo > 0.01) chuyen(T[1], Mm, p, 1, quo, [440, 740], [tron(520, 570, tron1((ta - 0.75) / 0.2)), 612])
        else if (vo > 0.01) chuyen(T[1], Mm, p, 1, vo, [520, 860], [600 + kx, 700 + ky * 0.7])
        else if (ta > 1.8 && ta < 2.45) den(T[1], Mm, p, 1, Mm.raSan(p, [56, -34]), Mm.raSan(p, [54 + 8 * S(ta * 30), -80]))
        else thaTua(T[1], Mm, p, 1)
        if (ta > 1.8 && ta < 2.45) den(T[0], Mm, p, -1, Mm.raSan(p, [-56, -34]), Mm.raSan(p, [-54 - 8 * S(ta * 30), -80]))
        else thaTua(T[0], Mm, p, -1)
        let o = ''
        // Bát đĩa trên bàn, rồi bay.
        const bay = kep((ta - 3.0) / 0.7)
        const vat_ = [[dia48, 700, 668, 140, 860, -200, '#8fd3f4'], [coc48, 690, 634, 120, 900, 420, '#58b84f'], [dia48, 902, 668, 960, 928, 180, '#f2b632'], [coc48, 884, 636, 868, 912, -500, '#9a62c8'], [dia48, 800, 668, 640, 940, 340, '#e2786a']]
        vat_.forEach(([ve_, x0, y0, x1, y1, g1, m], i) => {
          const u = kep((ta - 3.0 - i * 0.05) / 0.7)
          const X = tron(x0, x1, u), Y = tron(y0, y1, u * u) - 340 * S(PI * u) * (0.6 + (i % 3) * 0.25)
          o += ve_(X, Y, u < 1 ? g1 * u : g1 > 0 ? 10 : -12, m)
        })
        // Bánh kem: trên bàn, bay lên, úp xuống đầu mực.
        const [hx, hy] = Mm.raSan(p, [0, -96])
        const up = kep((ta - 3.05) / 0.55)
        const BX = tron(800, hx, up), BY = up <= 0 ? 668 : tron(668 - 63, hy, up) - 300 * S(PI * up) * 1
        o += `<g transform="translate(${f(BX)} ${f(BY)}) rotate(${f(up < 1 ? 180 * up : 180 + p.rot)})"><g transform="translate(0 ${f(up <= 0 ? 0 : 60 * muot(up * 2))})">${banh48(40, up < 0.45)}</g></g>`
        // Quả dâu trên bánh văng ra, rơi xuống sàn.
        if (up >= 0.45) { const v = kep((ta - 3.3) / 0.6), X = tron(640, 150, v), Y = tron(520, 930, v * v) - 90 * S(PI * v); o += cham(f(X), f(Y), 22, '#e2303a', 'stroke="#fffdf6" stroke-width="6"') + net(`M${f(X + 2)} ${f(Y - 20)}q8-20 26-22`, '#3f7a34', 7) }
        // Kem chảy hai bên đầu, chừa mắt miệng.
        const chay = tron1((ta - 3.65) / 1.2)
        if (ta > 3.62) o += theo(Mm, p, [[-25, 30, 6.5], [25, 24, 6], [-19, 10, 4], [20, 12, 4.500]].map(([X, L, r]) => net(`M${X} -92q${X < 0 ? -3 : 3} ${f(L * chay * 0.5)} ${X < 0 ? -1 : 1} ${f(L * chay)}`, '#fffdf6', r * 1.7) + cham(f(X + (X < 0 ? -1 : 1)), f(-92 + L * chay), f(r), '#fffdf6')).join(''))
        if (ta > 3.6 && ta < 4.0) o += toe(hx, hy - 30, (ta - 3.6) / 0.4, { n: 12, r: 110, d: 56, w: 14, mau: '#fffdf6' })
        // Quả trứng cuối cùng lăn ra, rơi bộp.
        if (ta > 5.6) {
          const lan = tron1((ta - 5.6) / 0.6), roi = kep((ta - 6.2) / 0.28)
          if (roi < 1) { const X = tron(930, 780, lan) - 30 * roi, Y = tron(662, 938, roi * roi); o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-lan * 620)})"><ellipse cx="0" cy="0" rx="26" ry="32" fill="#f6d9a8" stroke="#fffdf6" stroke-width="6"/>${net('M-8-14q6-6 14-2', '#d9b074', 5)}</g>` }
          else { const k = nay((ta - 6.48) / 0.3); o += `<g transform="translate(752 934) scale(${r2(k)})">${mien('M-84 0Q-92-30-44-28Q-20-52 14-32Q70-44 74-10Q96 14 40 20Q0 40-36 22Q-92 28-84 0Z', '#fffdf6', 'stroke="#c9d6e6" stroke-width="7"')}${cham(-6, -8, 30, '#ffc61f', 'stroke="#e8a012" stroke-width="5"')}${cham(-16, -18, 8, '#fff3b0')}</g>` + (ta < 6.95 ? net([-1.9, -1.2, -0.4, 3.5, 4.3].map((a) => { const r = 96 + 60 * ((ta - 6.48) / 0.47); return `M${f(752 + C(a) * r)} ${f(934 + S(a) * r * 0.8)}l${f(C(a) * 30)} ${f(S(a) * 24)}` }).join(''), '#c9820f', 12) : '') }
        }
        ve(mo(h, o))
      }
    },
  }
}
