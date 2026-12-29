/* ĐỘNG TỪ · Nâng, đưa, xách: 提 抬 托 担 扶 递 接 换 选 伸 取 带 挥 移   (giao-viec-15.md, V8) */
{
  const { goc } = DO_CANH, { hop, len, khoang, xung, nin, datChan } = DO_CANH.tien, { toe, buoc } = DO_CANH.dt
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const RAD = PI / 180
  const nua = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)]
  const cong2 = (a, x, y) => [a[0] + x, a[1] + y]
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  const doDai = (P) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L }
  /** Chia đường thành n khúc đều nhau (để trộn hai dáng tua). */
  const deu = (P, n = 60) => { const L = doDai(P), het = L.at(-1), Q = []; for (let i = 0, j = 1; i <= n; i++) { const d = (het * i) / n; while (j < P.length - 1 && L[j] < d) j++; Q.push(nua(P[j - 1], P[j], kep((d - L[j - 1]) / (L[j] - L[j - 1] || 1)))) } return Q }
  const tronTua = (P, Q, u) => { const A = deu(P), B = deu(Q); return A.map((a, i) => nua(a, B[i], u)) }

  /* ---------------- đường tim ---------------- */
  /** Cong một nhịp: rời A theo hướng g0, tới E theo hướng g1 (độ; 0 là phải, 90 là xuống). */
  const cong = (A, g0, E, g1, c = 0.45, n = 24) => { const L = Math.hypot(E[0] - A[0], E[1] - A[1]) * c, B = [A[0] + C(g0 * RAD) * L, A[1] + S(g0 * RAD) * L], D = [E[0] - C(g1 * RAD) * L, E[1] - S(g1 * RAD) * L]; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * D[j] + u * u * u * E[j]) }) }
  const cung = (O, r, a0, quet, r1 = r) => { const n = Math.ceil(Math.abs(quet) / 8); return Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (quet * i) / n) * RAD, R = tron(r, r1, i / n); return [O[0] + R * C(a), O[1] + R * S(a)] }) }
  /** Đường mềm đi qua các điểm. */
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }

  /* ---------------- BỐN KIỂU TUA (A: vai, g0: hướng rời vai) ---------------- */
  const TUA = {
    /** QUẤN một vòng quanh quai, cán, dây ở điểm O. tu: hướng tới nơi; chieu 1 quay theo kim đồng hồ; vong: quét bao nhiêu độ. */
    quan: (A, g0, O, { r = 27, tu = 90, chieu = 1, vong = 295, c = 0.5 } = {}) => { const a0 = tu - chieu * 90, E = [O[0] + r * C(a0 * RAD), O[1] + r * S(a0 * RAD)]; return [...cong(A, g0, E, tu, c), ...cung(O, r, a0, chieu * vong, r * 0.9).slice(1)] },
    /** VÕNG thành nôi đỡ từ dưới. T: giữa đáy đồ, rong: bề ngang đáy, chieu 1 đi từ trái sang phải. */
    vong: (A, g0, T, { rong = 110, chieu = 1, sau = 16, c = 0.5, cuon = 'len' } = {}) => { const E1 = [T[0] - (chieu * rong) / 2, T[1] - sau * 0.2], E2 = [T[0] + (chieu * rong) / 2, T[1] - sau * 0.4], duoi = cuon === 'duoi' ? [[E2[0] + chieu * 22, E2[1] + 16], [E2[0] + chieu * 6, E2[1] + 36], [T[0] + chieu * 14, T[1] + 36], [T[0] - chieu * 18, T[1] + 34]] : [[E2[0] + chieu * sau * 1.2, E2[1] - sau * 1.3]]; return [...cong(A, g0, E1, chieu > 0 ? 25 : 155, c), ...qua([E1, [T[0], T[1] + sau * 0.4], E2, ...duoi]).slice(1)] },
    /** ÁP đầu tua bầu tròn để đẩy, đỡ bên cạnh (vẽ với la > 0). g1: hướng đẩy. */
    ap: (A, g0, E, g1, { c = 0.45 } = {}) => cong(A, g0, E, g1, c),
    /** MÓC: chót tua cong nhẹ để kéo. */
    moc: (A, g0, E, g1, { r = 26, chieu = 1, vong = 130, c = 0.45 } = {}) => { const a0 = g1 - chieu * 90, O = [E[0] - r * C(a0 * RAD), E[1] - r * S(a0 * RAD)]; return [...cong(A, g0, E, g1, c), ...cung(O, r, a0, chieu * vong).slice(1)] },
  }

  /* ---------------- vẽ tua: một cái ống trơn, to dần đều từ chót về vai, chót tròn ---------------- */
  const ong = (P, { w = [30, 15], k = 1, la = 0 } = {}) => {
    if (k < 0.02) return null
    const L = doDai(P), het = L.at(-1) * Math.min(1, k); let n = P.length - 1; while (n > 1 && L[n - 1] >= het) n--
    const Q = P.slice(0, n).map((q) => [...q]); Q.push(nua(P[n - 1], P[n], kep((het - L[n - 1]) / (L[n] - L[n - 1] || 1))))
    // Chỗ nào đường tim gập gắt hơn bề dày ống (mép sẽ gãy răng cưa) thì vuốt cho vòng rộng ra; đường vốn êm giữ nguyên.
    for (let luot = 0; ; luot++) {
      const d0 = doDai(Q), dai = d0.at(-1) || 1, T = [], R = []
      for (let i = 0; i < Q.length; i++) { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], d0[i] / dai) + la * Math.exp(-(((dai - d0[i] - 12) / 30) ** 2)); T.push([Q[i][0] - ty * W, Q[i][1] + tx * W, tx, ty, W]); R.push([Q[i][0] + ty * W, Q[i][1] - tx * W]) }
      const gap = []; if (luot < 220) for (let i = 0; i + 1 < Q.length; i++) { const tx = Q[i + 1][0] - Q[i][0], ty = Q[i + 1][1] - Q[i][1], l = Math.hypot(tx, ty) || 1; for (const M2 of [T, R]) if (((M2[i + 1][0] - M2[i][0]) * tx + (M2[i + 1][1] - M2[i][1]) * ty) / l < -0.6) { gap.push(i); break } }
      if (!gap.length) return { Q, T, R }
      for (const i of gap) for (let j = Math.max(1, i - 4); j <= Math.min(Q.length - 2, i + 5); j++) Q[j] = nua(Q[j], nua(Q[j - 1], Q[j + 1], 0.5), 0.6)
    }
  }
  /** Path của ống từ mẫu thứ i0 tới chót, hai đầu tròn. */
  const vien = ({ Q, T, R }, i0 = 0) => { const mu = (i, s) => { const [, , tx, ty, W] = T[i], e = Q[i]; return Array.from({ length: 7 }, (_, j) => { const a = PI / 2 - ((j + 1) / 8) * PI; return [e[0] + s * (tx * C(a) - ty * S(a)) * W, e[1] + s * (ty * C(a) + tx * S(a)) * W] }) }; return 'M' + [...T.slice(i0), ...mu(Q.length - 1, 1), ...R.slice(i0).reverse(), ...mu(i0, -1)].map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
  const VIEN = `stroke="${GIAY}" stroke-width="14" stroke-linejoin="round"`
  const toOng = (o) => (o ? mien(vien(o), GIAY, VIEN) + mien(vien(o), 'var(--muc)') : '')
  /** Vẽ lại khúc tua từ phần tu (0…1) tới chót ở một lớp khác, để khúc ấy nằm đè lên đồ. */
  const deLen = (o, tu) => { if (!o) return ''; const i = Math.min(o.Q.length - 2, Math.floor(o.Q.length * tu)); return mien(vien(o, i), GIAY, VIEN) + mien(vien(o, Math.max(0, i - 8)), 'var(--muc)') }
  /** Tua liền khối với thân vai ten (dưới lớp thân). Trả về (the, đường tim toạ độ sân, {w, k, la}) => ống. */
  const tuaVai = (x, ten) => {
    const m = x.vai[ten].m, g = x.el(null, 'g'); m.ink.before(g)
    return (the, P, o) => { const u = P && ong(P, o); if (u) { const [a, b, c, q, X, Y] = m.maTran(the[ten]), z = a * q - b * c; g.setAttribute('transform', `matrix(${[q / z, -b / z, -c / z, a / z, (c * Y - q * X) / z, (b * X - a * Y) / z].map((v) => v.toFixed(5)).join(' ')})`) } viet(g, toOng(u)); return u }
  }
  /** Tua mọc sẵn trong thân thì giấu tay mặc định đi. */
  const giauTay = (p, t = 'TP', u = 1) => { for (const k of t) p.tay[k] = phaTay(p.tay[k], { c: [phia(k) * 14, -38], k: 0.1, dai: 1 }, u) }
  const maTran = (m, p) => `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`
  const nenDat = (dat, mau = '#cdb98f') => hop(-20, dat - 6, 1044, 1060, 0, mau) + vach(`M-20 ${dat - 4}H1044`, '#a99466', 9)

  /* ---------------- đồ tự vẽ: bóng đổ, mắt ---------------- */
  const bong = (X, Y, rx, a = 0.16) => (rx <= 4 || a <= 0.01 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(rx)}" ry="${f(rx * 0.11)}" fill="#1d1a16" opacity="${f(a * 100) / 100}"/>`)
  /** Đôi mắt của đồ vật, tâm (X, Y), cách nhau 2·cach, cỡ r. kieu: mo, tron, vui, nham, buon, sao; đưa mảng [trái, phải] để nháy một bên. */
  const mk = (X, Y, cach, r, kieu = 'mo', gx = 0, gy = 0) => '<g class="mk">' + [-1, 1].map((s, i) => {
    const k = Array.isArray(kieu) ? kieu[i] : kieu, a = X + s * cach, R = k === 'tron' ? r * 1.2 : r
    if (k === 'vui') return vach(`M${f(a - r)} ${f(Y + r * 0.45)}Q${f(a)} ${f(Y - r * 1.25)} ${f(a + r)} ${f(Y + r * 0.45)}`, M.muc, r * 0.95) + vach(`M${f(a - r)} ${f(Y + r * 0.45)}Q${f(a)} ${f(Y - r * 1.25)} ${f(a + r)} ${f(Y + r * 0.45)}`, M.trang, r * 0.45)
    if (k === 'nham') return vach(`M${f(a - r)} ${f(Y)}Q${f(a)} ${f(Y + r * 0.7)} ${f(a + r)} ${f(Y)}`, M.muc, r * 0.95) + vach(`M${f(a - r)} ${f(Y)}Q${f(a)} ${f(Y + r * 0.7)} ${f(a + r)} ${f(Y)}`, M.trang, r * 0.45)
    const mat = cham(f(a), f(Y), f(R), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.28)}"`) + cham(f(a + gx * R * 0.4), f(Y + gy * R * 0.4), f(R * (k === 'tron' ? 0.4 : 0.55)), M.muc) + cham(f(a + gx * R * 0.4 - R * 0.18), f(Y + gy * R * 0.4 - R * 0.2), f(R * 0.17), M.trang)
    return mat + (k === 'buon' ? vach(`M${f(a - R * 1.05)} ${f(Y - R * (s < 0 ? 0.05 : 0.6))}L${f(a + R * 1.05)} ${f(Y - R * (s < 0 ? 0.6 : 0.05))}`, M.muc, r * 0.4) : '')
  }).join('') + '</g>'
  const nhay = (t, ph = 0) => ((t + ph) % 3.1 < 0.13 ? 'nham' : 'mo') // đồ vật cũng chớp mắt

  /* ================= 提: xách hai xô nước nặng ================= */
  const XO = '#4a91c4', QUAI = '#59606c'
  NHAN_VAT.xonuoc = vat('Xô nước có mắt', 96, 62, goc([[-48, -62, 6], [48, -62, 6], [38, 0, 10], [-38, 0, 10]]), { x: 17, y: -31, to: 1.9 }, () => [{ lop: 'than', thu: 0, goc: [0, -31], ve: vach('M-42-50H42', '#8cc4ea', 4) + vach('M-37-9H37', '#2f6d9c', 5) }], { mau: { mau: XO } })
  const qx = (t) => [(1 - t) ** 3 * -44 + 3 * (1 - t) ** 2 * t * -40 + 3 * (1 - t) * t * t * 40 + t ** 3 * 44, (1 - t) ** 3 * -58 + 3 * (1 - t) * t * -96 + t ** 3 * -58]
  const khucQuai = (a, b) => 'M' + Array.from({ length: 9 }, (_, i) => qx(tron(a, b, i / 8)).map(f).join(' ')).join('L')
  const HQ = [0, -86.5] // đỉnh quai, chỗ tua quấn
  Object.assign(CANH, {
    提: {
      lon: 5.5, dat: 940, D: 9.2,
      vai: { xoT: { ai: 'xonuoc', x: 172, lon: 0.34 }, xoP: { ai: 'xonuoc', x: 636, lon: 0.34 }, muc: { ai: 'muctinh', x: 404, them: ['aomau cam', 'mieng -38:1.15 0.3 cuoi 1.25 rang 6.55 hau 7.3 cuoito 9.15 0', 'mohoi 1.7 6.9', 'maHong 1.6 6.6'] } },
      dien: ['0.5 muc nhin xuong', '1.3 muc mat chat 0.9', '1.65 xoT mat tron 0.5', '1.65 xoP mat tron 0.5', '2.25 muc nhin phai', '3.4 muc mat chat 0.5', '4.6 muc mat chat 0.5', '6.45 xoT mat vui 2.2', '6.45 xoP mat vui 2.2', '6.6 muc mat buon 0.5', '7.3 muc nhin ta', '7.35 muc mat vui 1.8'],
      nhac(ta) { return muot((ta - 1.55) / 0.4) * (1 - muot((ta - 6.22) / 0.2)) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D, di = khoang(ta, 2.15, 5.95, 0.25), ph = (ta - 2.15) * PI * 2 * 1.15, lac = S(ph) * di
        giauTay(p)
        const cui = khoang(ta, 0.55, 1.3, 0.35) + 0.7 * khoang(ta, 6.15, 6.45, 0.2), dung = khoang(ta, 1.45, 6.2, 0.45), nhac = this.nhac(ta)
        // Nặng: vai chùng xuống, người bè ra một chút.
        p.q += 0.14 * cui - 0.05 * dung + 0.07 * nhac + 0.035 * Math.abs(C(ph)) * di + 0.012 * S(ta * 38) * khoang(ta, 1.35, 1.95, 0.1); p.rot += 5.5 * lac
        const b = buoc(vai, the, 'muc', ta, [[2.15, 404], [5.95, 618]], { dai: 15, nhin: 0.5 })
        const bup = len(ta, 6.42, 0.07) * Math.max(0, 1 - (ta - 6.42) * 3)
        for (const [ten, s] of [['xoT', -1], ['xoP', 1]]) {
          const q = the[ten], x = vai[ten].m
          x.x = b.X + s * 234 + 12 * S(ph - 1.1) * di; x.y = this.dat - 39 * nhac - 12 * Math.max(0, -s * lac) * nhac
          q.dat = 0; nin(x, q, ta, D, 0); q.rot += -5 * C(ph - 0.9) * di; q.q += 0.1 * bup
          if (di > 0.05) { q.gx = tron(q.gx, 0.95 * C(ph + s), di); q.gy = tron(q.gy, 0.8 * S(ph + s), di) } else if (ta < 1.5) { q.gx = tron(q.gx, -s, khoang(ta, 0.6, 1.5, 0.2)); q.gy = tron(q.gy, -0.6, khoang(ta, 0.6, 1.5, 0.2)) }
        }
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), bg = x.el(x.sau, 'g'), D = this.D, co = x.el(x.truoc, 'g'), T = { xoT: tuaVai(x, 'muc'), xoP: tuaVai(x, 'muc') }
        nen.innerHTML = nenDat(this.dat) + [[70, 978], [300, 996], [560, 975], [820, 998], [965, 972]].map(([a, b]) => vach(`M${a - 18} ${b - 12}l9 12l9-19l9 19l9-12`, '#8a9a5b', 6)).join('')
        const quai = {}, nuoc = {}
        for (const ten of ['xoT', 'xoP']) { const g = x.vai[ten].m.g; quai[ten] = x.el(null, 'g'); g.prepend(quai[ten]); nuoc[ten] = x.el(null, 'g'); g.append(nuoc[ten]) }
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, m = x.vai.muc.m, di = khoang(ta, 2.15, 5.95, 0.25), ph = (ta - 2.15) * PI * 2 * 1.15, nhac = this.nhac(ta); nen.setAttribute('opacity', f(h * 100) / 100)
          // Bóng dưới xô: xô càng cao bóng càng nhỏ.
          viet(bg, ['xoT', 'xoP'].map((ten) => { const xm = x.vai[ten].m, cao = this.dat - xm.y; return bong(xm.x, this.dat + 2, 104 - 1.1 * cao, 0.24 * h) }).join(''))
          // Tua: vươn ra, quấn một vòng quanh quai (0,6 → 1,2), giữ, gỡ vòng rồi thu về dọc theo thân.
          const k = khoa(ta, [[0.55, 0], [1.2, 1], [6.7, 1], [7.05, 0.66]]), cang = khoang(ta, 1.5, 6.2, 0.35), thu = muot((ta - 7.05) / 0.4), ngan = khoa(ta, [[7.3, 1], [7.75, 0.55], [7.9, 0.6], [8.3, 0]])
          let tr = ''
          for (const [ten, s] of [['xoT', -1], ['xoP', 1]]) {
            const q = the[ten], xm = x.vai[ten].m, H = xm.raSan(q, HQ), A = m.raSan(p, [s * 24, -68]), r = 33
            const doc = Math.atan2(H[1] - A[1], Math.abs(H[0] - s * r - A[0])) / RAD, g = tron(-12, doc * 0.9, cang)
            let P = TUA.quan(A, 90 - s * (90 - g), H, { chieu: -s, c: tron(0.6, 0.36, cang), r, vong: 300 })
            if (thu > 0) P = tronTua(ong(P, { k }).Q, cong(A, 90 - s * 40, [A[0] + s * 40, A[1] + 170], 96, 0.5), thu)
            T[ten](the, P, { w: [tron(30, 25, cang), tron(tron(10, 9, cang), 15, thu)], k: (ta < 7.05 ? k : ngan) * h })
            quai[ten].innerHTML = vach(khucQuai(0, 1), QUAI, 6); quai[ten].style.opacity = h
            // Nước sóng sánh trên miệng xô.
            const n = S(ph - 1.7) * di + 0.5 * S((ta - 6.42) * 17) * Math.max(0, 1 - (ta - 6.42) * 1.4) * (ta > 6.42 ? 1 : 0)
            nuoc[ten].innerHTML = mien(`M-45-61Q-24 ${f(-64 - 9 * Math.max(0, n) - 2)} 0 ${f(-63 + 2 * n)}Q24 ${f(-64 + 9 * Math.min(0, n) - 2)} 45-61Q0-52-45-61Z`, '#a6dbf5') + vach('M-48-61.500H48', '#2f6d9c', 5); nuoc[ten].style.opacity = h
            // Một bên quai nằm đè lên tua: tua luồn quanh quai.
            if (k > 0.985 && thu === 0) tr += `<g transform="${maTran(xm, q)}">${vach(s > 0 ? khucQuai(0.58, 0.8) : khucQuai(0.2, 0.42), QUAI, 6)}</g>`
          }
          // Giọt nước văng ra phía ngoài mỗi lần lắc.
          for (const [t0, s] of [[2.45, 1], [2.9, -1], [3.35, 1], [3.8, -1], [4.25, 1], [4.7, -1], [5.15, 1], [5.6, -1], [6.45, 1], [6.45, -1]]) {
            const u = (ta - t0) / 0.55; if (u <= 0 || u >= 1) continue; const ten = s > 0 ? 'xoP' : 'xoT', [X, Y] = x.vai[ten].m.raSan(the[ten], [s * 46, -64])
            for (let i = 0; i < 2; i++) { const a = X + s * (22 + 24 * i) * u, b = Y - (70 - 24 * i) * S(u * PI * 0.85) + 60 * u * u, r = (11 - 3 * i) * kep((1 - u) / 0.3); tr += cham(f(a), f(b), f(r + 4), GIAY) + cham(f(a), f(b), f(r), '#4ea3d8') }
          }
          const bup = (ta - 6.4) / 0.4; if (bup > 0 && bup < 1) for (const ten of ['xoT', 'xoP']) { const X = x.vai[ten].m.x; for (const s of [-1, 1]) tr += vach(`M${f(X + s * (80 + 20 * bup))} ${f(936 - 14 * bup)}l${s * 24} -12`, M.muc, 9 * (1 - bup)) }
          // Thở phào.
          for (const t0 of [6.75, 7.0]) { const u = (ta - t0) / 0.7; if (u <= 0 || u >= 1) continue; const [X, Y] = m.raSan(p, [6, -32]), r = 13 + 17 * u; tr += `<g opacity="${f((1 - u) * 100) / 100}">${[[0, 0, 1], [r, -5, 0.8], [r * 1.7, 2, 0.6]].map(([a, b, c]) => cham(f(X + 10 + 34 * u + a), f(Y + 16 + b + 40 * u), f(r * c), GIAY, `stroke="${M.muc}" stroke-width="4"`)).join('')}</g>` }
          viet(co, `<g opacity="${f(h * 100) / 100}">${tr}</g>`)
        }
      },
    },
  })

  /* ================= 伸: tua duỗi dài như cao su lên nóc tủ lấy hộp bánh ================= */
  const HOP = '#d4574a', TU = '#b57a45', TU_DAM = '#8d5a2e', TU_SANG = '#c98f58'
  NHAN_VAT.hopbanh = vat('Hộp bánh quy có mắt', 100, 64, goc([[-50, -64, 6], [50, -64, 6], [50, 0, 9], [-50, 0, 9]]), { x: 18, y: -34, to: 1.7 }, () => [{ lop: 'than', thu: 0, goc: [0, -12], ve: hop(-50, -19, 50, -7, 2, '#f0d9a8') + vach('M-40-13h10M-16-13h10M8-13h10M32-13h8', HOP, 4) }], { mau: { mau: HOP } })
  const B0 = [760, 232], SONG = [[455, 612], [498, 482], [446, 352], [474, 222], [562, 158]]
  const TREN = [[-78, -148], [14, -164], [98, -142], [120, -84]], DUOI = [[112, -36], [76, -15], [14, -12], [-44, -18], [-80, -40]]
  Object.assign(CANH, {
    伸: {
      lon: 4.72, dat: 940, D: 9.3,
      vai: { muc: { ai: 'muctinh', x: 250, them: ['aomau luc', 'mieng -38:1.15 0.3 cuoi 0.55 ha 1.42 meo 1.9 bi 5.55 ha 6.45 cuoi 6.95 cuoito 9.25 0', 'maHong 2.4 5.6', 'mohoi 2.9 5.5'] }, hop: { ai: 'hopbanh', x: 760, y: 232, lon: 0.4 } },
      dien: ['0.4 muc nhin trenphai', '0.55 hop mat vui 0.9', '1.45 muc mat buon 0.4', '5.15 hop mat tron 0.75', '5.95 hop mat vui 0.6', '6.3 muc nhin xuong', '6.6 hop nhin ta', '6.95 muc mat vui 2', '7 hop mat vui 2'],
      /** Đáy giữa của hộp: trên nóc tủ, rồi theo tua vụt xuống phía phải, lướt vào lòng. */
      cho(ta) { const K = [B0, [590, 330], [505, 690], [470, 950], [366, 972]], u = muot((ta - 5.72) / 0.55); if (u <= 0) return B0; const Q = deu(qua(K, 14), 80), i = u * 80, j = Math.min(79, Math.floor(i)); return nua(Q[j], Q[j + 1], i - j) },
      /** Đường tim của cái tua dài lúc ta, A: vai. */
      duong(ta, A) {
        const G = (cuoi) => qua([A, ...SONG, cuoi]), B = this.cho(ta)
        if (ta < 4.62) return { P: G([644, 215]), k: khoa(ta, [[1.6, 0], [1.95, 0.16], [2.5, 0.36], [2.75, 0.38], [3.35, 0.62], [3.6, 0.64], [4.25, 0.92], [4.62, 1]]) }
        // Chót sờ sờ mặt tủ.
        const so = (t) => { const u = kep((t - 4.62) / 0.55), n = Math.abs(S(u * PI * 3)); return [644 - 44 * S(u * PI), 215 - 40 * n] }
        if (ta < 5.15) return { P: G(so(ta)), k: 1 }
        const vong = qua([A, ...SONG, ...TREN.map(([a, b]) => cong2(B0, a, b)), ...DUOI.map(([a, b]) => cong2(B0, a, b))])
        if (ta < 5.72) { const cu = G(so(5.15)), tong = doDai(vong).at(-1), k0 = doDai(cu).at(-1) / tong, moi = ong(vong, { k: k0 }).Q, u = muot((ta - 5.15) / 0.14); return u < 1 ? { P: tronTua(cu, moi, u), k: 1 } : { P: vong, k: tron(k0, 1, muot((ta - 5.29) / 0.38)) } }
        // Thu về: khúc sóng duỗi thẳng ra, khúc vòng qua hộp đi theo hộp; hộp xuống thấp hơn vai thì tua thôi vắt qua nóc hộp.
        const v = muot((ta - 5.72) / 0.3), thap = muot((B[1] - 480) / 340), ngan = cong(A, 10, cong2(B, ...DUOI[0]), 100, 0.5, 10)
        const tren = TREN.map(([a, b]) => cong2(B, a, b))
        return { P: qua([A, ...SONG.map((d, i) => nua(cong2(d, ((B[0] - B0[0]) * (i + 1)) / 6, ((B[1] - B0[1]) * (i + 1)) / 6), nua(nua(A, tren[0], (i + 1) / 6), ngan[i + 1], thap), v)), ...tren.map((d, i) => nua(d, ngan[6 + i], thap)), ...DUOI.map(([a, b]) => cong2(B, a, b))]), k: 1 }
      },
      vaiPhai(m, p) { return m.raSan(p, [27, -60]) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.hop, h = vai.hop.m, D = this.D
        for (const [t0, cao] of [[0.55, 27], [1.0, 32]]) { const u = (ta - t0) / 0.42; if (u > 0 && u < 1) { p.dy -= cao * S(u * PI); p.q -= 0.08 * S(u * PI) } p.q += 0.09 * xung(ta, t0 - 0.12, t0 + 0.02) + 0.1 * xung(ta, t0 + 0.4, t0 + 0.56) }
        const voi = khoang(ta, 0.5, 1.44, 0.1); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 36, -126], k: 0.55, dai: 62 }, voi)
        giauTay(p, 'TP', muot((ta - 1.45) / 0.15))
        const gang = khoang(ta, 1.7, 5.7, 0.3); p.q += -0.035 * gang + 0.009 * S(ta * 34) * khoang(ta, 2.2, 4.5, 0.2); p.rot += -4 * gang
        p.q += 0.1 * xung(ta, 6.2, 6.55)
        const B = this.cho(ta); h.x = B[0]; h.y = B[1]; nin(h, q, ta, D, 0); q.q += 0.012 * S(ta * 40) * khoang(ta, 5.3, 5.72, 0.1) + 0.12 * xung(ta, 6.25, 6.55)
        if (ta > 1.55 && ta < 6.1) { const P = this.duong(ta, this.vaiPhai(m, p)), o = ong(P.P, { k: Math.max(0.05, P.k) }), e = o.Q.at(-1), mat = m.raSan(p, [0, -52]), dx = e[0] - mat[0], dy = e[1] - mat[1], l = Math.hypot(dx, dy) || 1, u = khoang(ta, 1.75, 6.05, 0.2); p.gx = tron(p.gx, dx / l, u); p.gy = tron(p.gy, dy / l, u) }
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), dai = tuaVai(x, 'muc'), tai = tuaVai(x, 'muc'), m = x.vai.muc.m, dat = this.dat
        let s = nenDat(dat)
        s += hop(640, 250, 984, 912, 14, TU, `stroke="${TU_DAM}" stroke-width="8"`) + hop(664, 910, 706, dat + 4, 6, TU_DAM) + hop(918, 910, 960, dat + 4, 6, TU_DAM)
        for (const X of [668, 818]) s += hop(X, 280, X + 138, 640, 10, TU_SANG, `stroke="${TU_DAM}" stroke-width="7"`) + hop(X, 668, X + 138, 884, 10, TU_SANG, `stroke="${TU_DAM}" stroke-width="7"`) + vach(`M${X + 22} 776h94`, TU_DAM, 6)
        s += cham(786, 470, 15, '#f0d9a8') + cham(838, 470, 15, '#f0d9a8') + hop(618, 232, 1006, 262, 9, TU_DAM)
        nen.innerHTML = s
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, q = the.hop, hm = x.vai.hop.m; nen.setAttribute('opacity', f(h * 100) / 100)
          const A = this.vaiPhai(m, p), P = ta > 1.55 ? this.duong(ta, A) : null, dan = P ? (ta < 4.62 ? P.k : 1) : 0
          const o = dai(the, P?.P, { w: [tron(31, 25, dan), tron(17, 12, dan)], k: (P?.k ?? 0) * h })
          // Tay trái áp vào sườn hộp khi hộp đã về tới lòng.
          const kT = khoa(ta, [[6.1, 0], [6.45, 1]]), AT = m.raSan(p, [-27, -60]), oT = tai(the, kT > 0 ? TUA.ap(AT, 140, cong2(this.cho(ta), -96, -58), 8, { c: 0.5 }) : null, { w: [29, 14], k: kT, la: 8 })
          let g = ''
          // Nắp hộp: đậy là một dải trên miệng; mở thì dựng lên phía sau, bánh thò lên trước nắp.
          const mo = nay((ta - 6.62) / 0.3) * (ta > 6.62 ? 1 : 0), mat = maTran(hm, q), cao = 33 * mo
          const banh = nay((ta - 6.85) / 0.35) * (ta > 6.85 ? 1 : 0), nhip = 2.5 * S((ta - 7.2) * 6) * khoang(ta, 7.2, 8.9, 0.2)
          const cai = (a, b, r) => `<g transform="translate(${a} ${f(b)}) rotate(${f(8 * S(ta * 5 + a) * khoang(ta, 7.2, 8.9, 0.2))})">${cham(0, 0, r, '#e7ad5c', `stroke="${GIAY}" stroke-width="4"`)}${[[-0.4, -0.4], [0.35, -0.5], [0.45, 0.25], [-0.25, 0.35], [0.05, -0.08]].map(([u, v]) => cham(f(u * r), f(v * r), 3.4, '#6d4422')).join('')}</g>`
          let ruot = ''
          if (mo > 0.03) ruot += mien(`M-50-62L-44 ${f(-64 - cao)}H44L50-62Z`, '#a8382f', `stroke="#e2705f" stroke-width="7" stroke-linejoin="round"`)
          else ruot += hop(-54, -78, 54, -61, 6, '#e2705f', `stroke="${GIAY}" stroke-width="3"`) + vach('M-44-72h50', '#f4a99d', 3.4) + hop(-10, -85, 10, -76, 4, '#f0d9a8')
          if (banh > 0.02) ruot += cai(-18, -46 - 24 * banh - nhip, 19) + cai(17, -46 - 32 * banh + nhip, 22)
          if (mo > 0.03) ruot += mien('M-50-63H50V-47H-50Z', HOP) + vach('M-50-62H50', '#8e2f27', 4)
          g += `<g opacity="${f(h * 100) / 100}" transform="${mat}">${ruot}</g>`
          if (o && ta >= 5.29) { const L = o.Q.length; let i0 = 0; if (ta < 5.72) { const e = cong2(B0, ...TREN[0]); while (i0 < L - 1 && !(o.Q[i0][0] > e[0] - 40 && o.Q[i0][1] < 150)) i0++; if (i0 >= L - 1) i0 = -1 } else { const e = cong2(this.cho(ta), ...DUOI[0]); let best = 1e9; for (let i = 0; i < L; i++) { const d = Math.hypot(o.Q[i][0] - e[0], o.Q[i][1] - e[1]); if (d < best) { best = d; i0 = i } } } if (i0 >= 0) g += deLen(o, i0 / L) }
          if (oT) g += deLen(oT, 0.45)
          // Vệt "vụt" sau hộp, tia khi hộp về tới, tia khi bánh thò ra.
          const vut = khoang(ta, 5.8, 6.15, 0.08); if (vut > 0) { const B = this.cho(ta), C0 = this.cho(ta - 0.07), dx = C0[0] - B[0], dy = C0[1] - B[1], l = Math.hypot(dx, dy) || 1; for (const o2 of [-60, 0, 60]) g += vach(`M${f(B[0] + (dx / l) * 130 - (dy / l) * o2)} ${f(B[1] - 60 + (dy / l) * 130 + (dx / l) * o2)}l${f((dx / l) * 80)} ${f((dy / l) * 80)}`, M.muc, 9 * vut) }
          const t1 = (ta - 6.27) / 0.35; if (t1 > 0 && t1 < 1) g += toe(488, 956, t1, { n: 5, r: 26, d: 36, w: 9, g0: -70, g1: 30 })
          const t2 = (ta - 7.0) / 0.45; if (t2 > 0 && t2 < 1) g += toe(...hm.raSan(q, [14, -76]), t2, { n: 5, r: 52, d: 34, w: 8, g0: -100, g1: 20, mau: '#dda033' })
          viet(tr, g)
        }
      },
    },
  })

  /* ---------------- đồ dùng cho các cảnh sau ---------------- */
  const { muiTen } = DO_CANH, { duongDut, muiTenTheo } = DO_CANH.dt
  const khoaV = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1]; return Array.isArray(a) ? a.map((v, j) => tron(v, K[i][1][j], u)) : tron(a, K[i][1], u) } return K.at(-1)[1] }
  /** Chỗ tua mọc ra trên thân: s -1 bên trái, 1 bên phải; y, xx theo đơn vị của mực. */
  const goc2 = (vai, the, ten, s, y = -60, xx = 25) => vai[ten].m.raSan(the[ten], [s * xx, y])
  /** Đặt chuỗi SVG ở (X, Y), xoay g độ, phóng k. */
  const dat = (s, X, Y, g = 0, kx = 1, ky = kx) => (Math.abs(kx) <= 0.01 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${kx.toFixed(3)} ${ky.toFixed(3)})">${s}</g>`)
  const VG = `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"`
  const lop = (e, s, h) => viet(e, h >= 0.999 ? s : `<g opacity="${f(Math.max(0, h) * 100) / 100}">${s}</g>`)
  /** Tấm vẽ nền và tấm vẽ trên cùng, kèm độ bung h. */
  const hai = (x) => ({ sau: x.el(x.sau, 'g'), truoc: x.el(x.truoc, 'g') })
  const tuong = (mau, san, mauSan, vachSan) => hop(-20, -20, 1044, san, 0, mau) + hop(-20, san, 1044, 1060, 0, mauSan) + vach(`M-20 ${san + 3}H1044`, vachSan, 10)
  /** Trái tim, tâm (X, Y). */
  const tim = (X, Y, k) => dat(mien('M0 18C-34-6-30-36-13-36Q-3-36 0-24Q3-36 13-36C30-36 34-6 0 18Z', M.son, VG), X, Y, 0, k)
  /** Tia lấp lánh bốn cánh. */
  const lap = (X, Y, k, mau = '#f0b429') => dat(mien('M0-26Q4-4 26 0Q4 4 0 26Q-4 4-26 0Q-4-4 0-26Z', mau, VG), X, Y, 0, k)
  const giot = (X, Y, k) => dat(mien('M0-20C6-9 11-3 11 4A11 11 0 1 1-11 4C-11-3-6-9 0-20Z', '#7cc3ea', `stroke="${GIAY}" stroke-width="4" paint-order="stroke"`), X, Y, 0, k)

  /* ================= 托: bồi bàn, một tua võng làm đế đỡ khay bảy cái cốc ================= */
  const APRON = mien('M-21-30H21L27 6H-27Z', '#fffdf6') + vach('M-21-30H21', '#c9bfa6', 2.2) + mien('M-10-21H10V-12Q0-8-10-12Z', '#e9dfc6')
  const NOCO = mien('M0-31L-11-37V-24ZM0-31L11-37V-24Z', '#c93a2e', `stroke="${GIAY}" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"`) + cham(0, -31, 3.2, '#8f2318')
  NHAN_VAT.mucboiban = { ...NHAN_VAT.muctinh, ten: 'Mực bồi bàn', mon: (...a) => [...NHAN_VAT.muctinh.mon(...a), { lop: 'ao', thu: 0, goc: [0, -20], ve: APRON }, { lop: 'than', thu: 1, goc: [0, -31], ve: NOCO }] }
  const MAU_COC = ['#c93a2e', '#dda033', '#5b8a4c', '#5a8fb8', '#d4607f', '#3b8279', '#d0703a']
  const coc = (X, Y, i, g = 0) => dat(vach('M22-44q22 2 16 20q-4 10-18 8', MAU_COC[i], 9) + mien('M-24-58H24L19-4Q18 0 13 0H-13Q-18 0-19-4Z', MAU_COC[i], VG) + `<ellipse cx="0" cy="-58" rx="24" ry="6" fill="#fffdf6" stroke="${MAU_COC[i]}" stroke-width="4"/>` + vach('M-13-46L-10-14', '#fffdf6', 5, 'opacity=".6"'), X, Y, g)
  Object.assign(CANH, {
    托: {
      lon: 5.2, dat: 950, D: 9,
      vai: { muc: { ai: 'mucboiban', x: 250, them: ['mieng -41:1.05 0.3 cuoi 3.15 ha 4.05 cuoi 5.4 cuoito 8.95 0'] } },
      dien: ['0.4 muc nhin trenphai', '3.15 muc mat tron 0.9', '4.1 muc mat vui 0.8', '5.4 muc nhin ta', '5.55 muc mat vui 2.8'],
      /** Đáy giữa của khay (toạ độ sân) và độ nghiêng. */
      khay(ta) { const [X, Y] = khoaV(ta, [[0.6, [722, 782]], [1.25, [620, 382]], [1.35, [620, 382]], [2.45, [710, 362]], [3.2, [738, 380]], [4.2, [704, 368]], [5.1, [620, 382]]]); const g = khoaV(ta, [[3.1, 0], [3.4, 9], [3.6, 9], [3.85, -10], [4.1, -8], [4.45, 0]]); return [X, Y + 5 * S(ta * 9) * khoang(ta, 1.3, 5.1, 0.3), g] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; giauTay(p)
        const di = khoang(ta, 1.35, 5.05, 0.25); buoc(vai, the, 'muc', ta, [[1.35, 250], [2.45, 340], [3.15, 372], [4.2, 330], [5.1, 250]], { dai: 24, nhin: 0.3 }); p.rot += 4 * S(ta * 4.4) * di
        const chao = khoang(ta, 5.55, 6.5, 0.3); p.q += 0.14 * chao; p.rot += -9 * chao
        const u = khoang(ta, 1.2, 5.2, 0.2); p.gx = tron(p.gx, 0.8, u); p.gy = tron(p.gy, -0.8, u)
      },
      dung(x) {
        const { sau, truoc } = hai(x), phai = tuaVai(x, 'muc'), trai = tuaVai(x, 'muc'), m = x.vai.muc.m, san = this.dat
        sau.innerHTML = ''
        const nen = tuong('#efe3cd', san - 40, '#b98a5c', '#9c6f45') + hop(604, 812, 660, san - 6, 8, '#8d5a2e') + hop(790, 812, 846, san - 6, 8, '#8d5a2e') + hop(556, 782, 894, 818, 10, '#a8703c') + [90, 300].map((X) => hop(X, 150, X + 140, 330, 12, '#8d5a2e') + hop(X + 14, 164, X + 126, 316, 6, '#bfe0f0') + vach(`M${X + 70} 164V316M${X + 14} 240H${X + 126}`, '#8d5a2e', 9)).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, [X, Y, g] = this.khay(ta)
          lop(sau, nen, h)
          // Đúng một tua đỡ khay: trườn phẳng dưới đáy, chót buông nhẹ xuống.
          const k = khoa(ta, [[0.25, 0], [0.65, 1]]), A = goc2(x.vai, the, 'muc', 1, -62)
          phai(the, [...cong(A, 20, [X - 62, Y + 19], -8, 0.6), ...qua([[X - 62, Y + 19], [X, Y + 15], [X + 62, Y + 17], [X + 112, Y + 27], [X + 146, Y + 48]]).slice(1)], { w: [29, 13], k: k * h })
          // Tua kia chống bên hông.
          const B = goc2(x.vai, the, 'muc', -1, -54), H = m.raSan(p, [-27, -24])
          trai(the, cong(B, 160, H, 20, 0.7), { w: [26, 13], k: khoa(ta, [[0.3, 0], [0.8, 1]]) * h })
          // Khay và bảy cái cốc hai tầng.
          let s = hop(-176, -22, 176, 0, 11, '#c9c4ba', VG) + vach('M-160-16H160', '#fffdf6', 5)
          s += hop(-9, -122, 9, -20, 4, '#a39d91') + hop(-112, -104, 112, -90, 7, '#c9c4ba', VG)
          const lac = khoang(ta, 1.3, 5.1, 0.3), truot = khoa(ta, [[3.15, 0], [3.55, 40], [3.85, 40], [4.25, 0]])
          for (let i = 0; i < 4; i++) { const cx = [-130, -68, 56, 118][i]; s += coc(cx + 2.5 * S(ta * 11) * lac + (i === 3 ? truot : 0), -22 - (i === 3 ? 5 * khoang(ta, 3.45, 3.95, 0.15) : 0), i, 3 * S(ta * 11) * lac + (i === 3 ? truot * 0.22 : 0)) }
          for (let i = 0; i < 3; i++) s += coc(-70 + i * 70 + 2.5 * S(ta * 11) * lac, -104, 4 + i, 3 * S(ta * 11) * lac)
          // Quầy bên phải, nơi khay nằm chờ.
          let tr = dat(s, X, Y, g, 1.25)
          if (ta > 3.3 && ta < 3.8) { const u = (ta - 3.3) / 0.5; tr += toe(X + 232, Y - 56, u, { n: 4, r: 14, d: 26, w: 8, g0: -70, g1: 40, mau: M.muc }) }
          for (const [t0, a, b] of [[5.8, -262, -110], [6.15, 224, -170], [6.5, -60, -256], [6.9, 248, -44]]) { const u = (ta - t0) / 0.9; if (u > 0 && u < 1) tr += lap(X + a, Y + b, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 接: hai tua võng thành nôi bắt gọn quả bóng da ================= */
  /** Bóng da có mắt, tâm (0, 0), bán kính R. */
  const bongDa = (R, kieu, xoay = 0, gx = 0, gy = 0) => cham(0, 0, R, '#c9793d', VG) + `<g transform="rotate(${f(xoay)})">` + vach(`M${-R * 0.86} ${-R * 0.5}Q0 ${-R * 0.12} ${R * 0.86} ${-R * 0.5}M${-R * 0.86} ${R * 0.5}Q0 ${R * 0.12} ${R * 0.86} ${R * 0.5}`, '#7c4326', 6) + [-0.45, -0.15, 0.15, 0.45].map((u) => vach(`M${f(u * R)} ${f(-R * 0.4)}l0 ${f(R * 0.17)}M${f(u * R)} ${f(R * 0.4)}l0 ${f(-R * 0.17)}`, '#f8edd6', 5)).join('') + '</g>' + mk(0, -2, R * 0.36, R * 0.19, kieu, gx, gy)
  Object.assign(CANH, {
    接: {
      lon: 5.2, dat: 940, D: 8.6,
      vai: { muc: { ai: 'muctinh', x: 660, them: ['aomau lam', 'mieng -41:1 0.3 ha 2.3 cuoi 4.2 ha 5.6 cuoito 8.55 0'] } },
      dien: ['0.35 muc nhin trentrai', '1.75 muc mat tron 0.4', '2.3 muc mat vui 1.4', '3.85 muc nhin trentrai', '4.75 muc mat chat 0.45', '6.1 muc nhin ta', '6.3 muc mat vui 2.2'],
      bongMot(ta, X, Y) { // quả thứ nhất: bay vòng cung vào rồi nằm trong nôi
        if (ta < 1.7) { const u = kep((ta - 0.35) / 1.35), v = 1 - u, a = [96, 170], b = [380, 40], c = [330, 860], d = [634, 876]; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c[j] + u * u * u * d[j]) }
        return [X, Y]
      },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p)
        buoc(vai, the, 'muc', ta, [[0.45, 660], [0.95, 745], [1.55, 640], [1.75, 640], [2.15, 690], [4.3, 690], [4.75, 610], [5.45, 610], [5.9, 640]], { dai: 26, nhanh: 0.5, nhin: 0.4 })
        p.rot += 7 * xung(ta, 1.7, 2.35); p.q += 0.14 * xung(ta, 1.68, 2.05)
        const u = (ta - 4.45) / 0.75; p.q += 0.12 * xung(ta, 4.28, 4.5); if (u > 0 && u < 1) { p.dy -= 46 * S(u * PI); p.q -= 0.08 * S(u * PI) } p.q += 0.11 * xung(ta, 5.18, 5.5)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tT = tuaVai(x, 'muc'), tP = tuaVai(x, 'muc'), m = x.vai.muc.m, san = this.dat
        const nen = tuong('#cfe6f0', san - 30, '#9fbf72', '#7fa255') + [[150, 130], [800, 210]].map(([X, Y]) => mien(`M${X - 70} ${Y}q4-36 40-30q14-40 56-22q38-6 40 30q30 4 26 22z`, '#f7fbfd')).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; lop(sau, nen, h)
          const R = 84, giua = [m.x - 6, m.y - 64 + p.dy * m.s + 4 * S(ta * 3) * khoang(ta, 2.3, 3.6, 0.3)]
          // Lòng ôm: lúc có hai quả thì quả thứ nhất dạt sang phải, quả thứ hai nằm bên trái.
          const dat2 = muot((ta - 5.2) / 0.5), O1 = [giua[0] + 92 * muot((ta - 3.9) / 0.6), giua[1]], B1 = this.bongMot(ta, ...O1)
          const den2 = kep((ta - 3.9) / 1.05), bay2 = [0, 1].map((j) => (1 - den2) ** 2 * [96, 190][j] + 2 * den2 * (1 - den2) * [230, 60][j] + den2 * den2 * [350, 420][j])
          const O2 = [giua[0] - 96, giua[1]], B2 = ta < 4.95 ? bay2 : [(1 - dat2) ** 2 * 350 + 2 * dat2 * (1 - dat2) * (O2[0] - 150) + dat2 * dat2 * O2[0], (1 - dat2) ** 2 * 420 + 2 * dat2 * (1 - dat2) * (O2[1] - 110) + dat2 * dat2 * O2[1]]
          // Hai tua: vươn ra võng dưới quả bóng. Quả thứ hai thì tua trái rời ra, vươn lên quấn.
          const AT = goc2(x.vai, the, 'muc', -1, -60), AP = goc2(x.vai, the, 'muc', 1, -60), k = khoa(ta, [[1.05, 0], [1.5, 1]])
          const nP = TUA.vong(AP, 40, [O1[0] - 6, O1[1] + R + 6], { rong: 116, chieu: -1, c: 0.6 })
          let nT = TUA.vong(AT, 140, [(ta < 3.9 ? O1[0] + 6 : O2[0] + 6), giua[1] + R + 14], { rong: 112, chieu: 1, c: 0.6 }), kT = k, wT = [29, 13]
          if (ta > 4.4) { const q = TUA.quan(AT, 200, B2, { r: R + 14, tu: -60, chieu: -1, vong: 215, c: 0.5 }), v = muot((ta - 4.68) / 0.27) * (1 - muot((ta - 5.25) / 0.45)); nT = v <= 0 ? nT : tronTua(nT, q, v); kT = 1 }
          const oT = tT(the, nT, { w: wT, k: kT * h }), oP = tP(the, nP, { w: [29, 13], k: k * h })
          let tr = ''
          // Đường bay nét đứt.
          if (ta < 3.4) tr += `<g opacity="${f(1 - muot((ta - 2.4) / 0.9)) }">${duongDut('M96 170C380 40 330 860 634 876', kep((ta - 0.35) / 1.35) * 0.86, { mau: '#5d6b78' })}</g>`
          if (ta > 3.9 && ta < 6) tr += `<g opacity="${f(1 - muot((ta - 5.1) / 0.8))}">${duongDut('M96 190Q230 60 350 420', den2 * 0.88, { mau: '#5d6b78' })}</g>`
          const tho = khoang(ta, 2.3, 3.4, 0.2), vui = ta > 6.1
          tr += dat(bongDa(R, ta < 1.7 ? 'tron' : tho > 0.5 ? 'vui' : ta < 2.3 ? 'nham' : vui ? 'vui' : nhay(ta), ta < 1.7 ? ta * 260 : 0, ta < 1.7 ? 0.6 : 0, ta < 1.7 ? 0.6 : -0.6), B1[0], B1[1], 0, 1 + 0.09 * xung(ta, 1.68, 1.95), 1 - 0.09 * xung(ta, 1.68, 1.95))
          if (ta > 3.9) tr += dat(bongDa(R, ta < 4.95 ? 'tron' : vui ? 'vui' : ta < 5.4 ? 'nham' : nhay(ta, 1.4), ta < 4.95 ? -ta * 260 : 0, ta < 4.95 ? 0.6 : 0.2, ta < 4.95 ? 0.4 : -0.5), B2[0], B2[1])
          // Tua vắt dưới và quanh bóng: vẽ đè lại khúc ôm.
          if (k > 0.9) { tr += deLen(oP, 0.5); if (ta < 4.45 || ta > 4.95) tr += deLen(oT, ta > 4.5 && ta < 5.45 ? 0.62 : ta < 5.45 || ta > 5.75 ? 0.5 : 0.8) }
          const bup = (ta - 1.7) / 0.4; if (bup > 0 && bup < 1) tr += toe(B1[0], B1[1], bup, { n: 7, r: 96, d: 52, w: 12, g0: 175, g1: 365, mau: '#f0b429' })
          const b2 = (ta - 4.95) / 0.4; if (b2 > 0 && b2 < 1) tr += toe(350, 420, b2, { n: 7, r: 96, d: 46, w: 11, mau: '#f0b429' })
          const th = (ta - 2.4) / 0.8; if (th > 0 && th < 1) tr += `<g opacity="${f(1 - th)}">${[[0, 14], [24, 18], [52, 13]].map(([a, r]) => cham(f(B1[0] - 100 - a - 40 * th), f(B1[1] - 24 - 30 * th - a * 0.3), r, GIAY, `stroke="${M.muc}" stroke-width="4"`)).join('')}</g>`
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 递: đưa tận tay cốc nước: có lúc cả bốn tua cùng đỡ ================= */
  /** Cốc thuỷ tinh có mắt, đáy giữa (0, 0). muc: mực nước 0…1. */
  const cocNuoc = (muc, kieu, gx = 0) => mien('M-74-196H74L58-8Q56 0 46 0H-46Q-56 0-58-8Z', '#e4f4fa', `stroke="#3f728f" stroke-width="9" stroke-linejoin="round"`) + (muc > 0.02 ? mien(`M${f(-57 - 14 * muc)} ${f(-8 - 160 * muc)}Q0 ${f(6 - 160 * muc)} ${f(57 + 14 * muc)} ${f(-8 - 160 * muc)}L54-10Q52-6 44-6H-44Q-52-6-54-10Z`, '#8fd0ee') : '') + vach('M-50-176L-40-30', '#fffdf6', 10, 'opacity=".75"') + mk(4, -84, 24, 14, kieu, gx, 0)
  Object.assign(CANH, {
    递: {
      lon: 5.2, dat: 940, D: 8.6,
      vai: { muc: { ai: 'muctinh', x: 226, lon: 0.82, them: ['aomau cam', 'mieng -39:1.1 0.3 cuoi 8.55 0', 'maHong 5.6 8.5'] }, ban: { ai: 'muctinh', x: 812, lon: 0.82, them: ['aomau luc', 'mieng -39:1.1 0.2 leluoi 2.3 cuoito 4.6 hau 6.7 cuoito 8.55 0', 'mohoi 0.3 2.6 ban'] } },
      dien: ['0.3 ban nhin muc', '0.5 muc nhin phai', '0.6 ban mat buon 1', '1.7 ban mat sao 0.8', '3.3 muc nhin ban', '4.6 ban mat vui 2', '5.4 muc nhun', '6.6 muc mat vui 1.9', '6.7 ban nhin ta', '6.9 ban mat vui 1.6'],
      /** Đáy cốc và độ nghiêng. */
      cho(ta) { return khoaV(ta, [[0.5, [424, 936, 0]], [0.95, [424, 936, 0]], [1.7, [512, 762, 0]], [3.3, [512, 762, 0]], [4.3, [606, 772, 0]], [4.55, [606, 772, 0]], [5.1, [584, 924, 12]], [6.2, [584, 924, 12]], [6.8, [580, 800, 0]]]) },
      sua(the, ta, vai) {
        giauTay(the.muc); giauTay(the.ban)
        const p = the.muc, q = the.ban, dua = khoang(ta, 0.95, 3.4, 0.4), doi = khoang(ta, 1.85, 3.2, 0.4)
        p.rot += 6 * dua - 3 * khoang(ta, 3.4, 4.4, 0.3); p.q += 0.09 * khoang(ta, 0.55, 1.05, 0.25); q.rot += -6 * doi; p.gy = tron(p.gy, 0.4, dua); q.q += 0.03 * S(ta * 8) * khoang(ta, 4.8, 6.1, 0.2)
        q.rot += 4 * khoang(ta, 4.7, 6.3, 0.3); p.q += 0.07 * Math.abs(S((ta - 6.6) * 6)) * khoang(ta, 6.6, 7.6, 0.15)
      },
      dung(x) {
        const { sau, truoc } = hai(x), T = [tuaVai(x, 'muc'), tuaVai(x, 'muc')], B = [tuaVai(x, 'ban'), tuaVai(x, 'ban')], san = this.dat
        const nen = tuong('#f3e2c4', san - 36, '#c99a62', '#a8703c') + hop(312, 190, 712, 214, 8, '#a8703c') + [360, 440, 520].map((X, i) => hop(X, 134, X + 56, 190, 14, ['#5a8fb8', '#d4607f', '#dda033'][i])).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien); lop(sau, nen, h)
          const [X, Y, g] = this.cho(ta), P = (a, b) => { const c = C(g * PI / 180), s = S(g * PI / 180); return [X + a * c - b * s, Y + a * s + b * c] }
          const kT = khoa(ta, [[0.4, 0], [0.9, 1], [3.3, 1], [3.95, 0]]), kB = khoa(ta, [[1.85, 0], [2.45, 1]])
          let tr = dat(cocNuoc(khoa(ta, [[4.9, 1], [6.2, 0.08]]), ta > 6.8 ? 'vui' : ta > 1.7 && ta < 3.3 ? 'tron' : nhay(ta), ta < 3.3 ? -0.5 : 0.6), X, Y, g)
          // Mỗi con hai tua ở phía cốc: tua trên áp đầu bầu vào sườn cốc, tua dưới võng đỡ đáy.
          for (const [bo, ten, s, k] of [[T, 'muc', 1, kT], [B, 'ban', -1, kB]]) {
            const A1 = goc2(x.vai, the, ten, s, -64), A2 = goc2(x.vai, the, ten, s, -36, 27)
            const tren = bo[0](the, TUA.ap(A1, 90 - s * 120, P(-s * 74, -136), 90 - s * 72, { c: 0.5 }), { w: [23, 13], la: 6, k: k * h })
            const duoi = bo[1](the, TUA.vong(A2, 90 - s * 74, P(-s * 40, 14), { rong: 44, chieu: s, sau: 12, c: 0.34 }), { w: [23, 12], k: k * h })
            if (k > 0.85) tr += (ta > 1.35 && ta < 4.55 ? deLen(tren, 0.84) : '') + deLen(duoi, 0.66)
          }
          // Mũi tên đỏ từ bên đưa sang bên nhận.
          const mt = khoang(ta, 3.35, 4.8, 0.2); if (mt > 0) tr += muiTen(tron(420, 560, muot((ta - 3.3) / 1.3)), 320, 0, 260, mt)
          // Ống hút từ miệng cốc vòng xuống miệng bạn đang khát.
          const hut = khoang(ta, 4.95, 6.08, 0.16), m2 = x.vai.ban.m
          if (hut > 0) { const [a, b] = m2.raSan(the.ban, [-2, -36]), [c, d] = P(34, -186), e = P(38, -138), duong = `M${f(e[0])} ${f(e[1])}L${f(c)} ${f(d)}Q${f(c + 46)} ${f(d - 14)} ${f(c + 60)} ${f(d + 50)}C${f(c + 70)} ${f(b + 44)} ${f(a - 20)} ${f(b + 46)} ${f(a)} ${f(b)}`; const net = (mau, w) => vach(duong, mau, w, `pathLength="1" stroke-dasharray="${f(hut)} 2"`); tr += net(GIAY, 20) + net('#d4607f', 11) }
          for (const [t0, a, b] of [[2.6, 0, -250], [2.75, -120, -220], [2.9, 130, -225]]) { const u = (ta - t0) / 0.55; if (u > 0 && u < 1) tr += lap(X + a, Y + b, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 换: hai con giống hệt nhau đổi mũ, hai mũi tên xoay vòng ================= */
  /** Mũ lưỡi trai có mắt. Gốc (0, 0) là giữa mép dưới; lưỡi chìa về phía s. */
  const muLuoiTrai = (mau, dam, s, kieu, gx = 0) => `<g transform="scale(${s} 1)">${mien('M40-22Q104-30 128-6Q132 4 120 5Q84-6 44 2Z', dam, VG)}</g>` + mien('M-82 0C-84-56-52-96 0-96C52-96 84-56 82 0Q40-12 0-12Q-40-12-82 0Z', mau, VG) + cham(0, -100, 12, dam, `stroke="${GIAY}" stroke-width="4"`) + vach('M0-94Q-30-66-36-12M0-94Q30-66 36-12', dam, 4, 'opacity=".55"') + mk(0, -46, 27, 15, kieu, gx, 0)
  const DO = ['#d5443a', '#9c2b24'], XANH = ['#4586c4', '#2a5d8f']
  Object.assign(CANH, {
    换: {
      lon: 5, dat: 950, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 262, lon: 0.9, them: ['mieng -39:1.15 0.4 cuoi 1.1 ha 1.8 cuoi 5 cuoito 8.75 0'] }, ban: { ai: 'muctinh', x: 762, lon: 0.9, them: ['mieng -39:1.15 0.4 cuoi 1.1 ha 1.8 cuoi 5 cuoito 8.75 0', 'maHong 5.2 8.6'] } },
      dien: ['0.5 muc nhin ban', '0.5 ban nhin muc', '1.05 muc mat sao 0.7', '1.05 ban mat sao 0.7', '2.2 muc nhin trenphai', '2.2 ban nhin trentrai', '5 muc mat vui 0.9', '5 ban mat vui 0.9', '6.1 muc nhin ban', '6.1 ban nhin muc', '7 muc mat vui 1.7', '7 ban mat vui 1.7'],
      /** Mép dưới giữa của mũ đỏ (i = 0) và mũ xanh (i = 1). dau: chỗ đội trên đầu [trái, phải]. */
      mu(i, ta, dau) {
        const [a, b] = i ? [dau[1], dau[0]] : dau, giua = i ? [512, 610] : [512, 300], truoc = i ? [610, 600] : [420, 320], sau = i ? [430, 610] : [600, 300]
        return khoaV(ta, [[1.8, a], [2.55, truoc], [2.95, giua], [3.35, sau], [4.05, b]])
      },
      sua(the, ta, vai) {
        giauTay(the.muc); giauTay(the.ban)
        for (const [ten, s] of [['muc', 1], ['ban', -1]]) {
          const p = the[ten]; p.rot += 6 * s * khoang(ta, 0.55, 1.6, 0.3) + 5 * s * khoang(ta, 2.3, 3.6, 0.35); p.q += 0.1 * xung(ta, 4.15, 4.5) + 0.04 * Math.abs(S((ta - 6.1) * 4.5)) * khoang(ta, 6.1, 8, 0.2)
          p.rot += 7 * S((ta - 5.1) * 3.6) * khoang(ta, 5.1, 6.9, 0.25); p.gx = tron(p.gx, 0.9 * s * S((ta - 5.1) * 3.6), khoang(ta, 5.1, 6.1, 0.2)); p.dy -= 9 * Math.abs(S((ta - 6.1) * 4.5)) * khoang(ta, 6.1, 8, 0.2)
        }
      },
      dung(x) {
        const { sau, truoc } = hai(x), tM = tuaVai(x, 'muc'), tB = tuaVai(x, 'ban'), san = this.dat
        const nen = tuong('#e9e0f0', san - 30, '#b7a58d', '#998668') + [[150, 130], [330, 84], [690, 84], [874, 130]].map(([X, Y]) => cham(X, Y, 15, '#d9cbe6')).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien); lop(sau, nen, h)
          const dau = ['muc', 'ban'].map((ten) => { const m = x.vai[ten].m; return m.raSan(the[ten], [0, -103]) })
          const M0 = this.mu(0, ta, dau), M1 = this.mu(1, ta, dau)
          let tr = '', de = ''
          // Mỗi con một tua ở phía giữa: đỡ mũ mình đưa ra, rồi chuyển sang đỡ mũ mới đem về đội.
          for (const [ten, s, mine, moi, ve] of [['muc', 1, M0, M1, tM], ['ban', -1, M1, M0, tB]]) {
            const v = muot((ta - 2.75) / 0.45), dich = [tron(mine[0], moi[0], v), tron(mine[1], moi[1], v)]
            const A = goc2(x.vai, the, ten, s, -66), k = khoa(ta, [[1.35, 0], [1.8, 1], [4.5, 1], [5, 0]])
            const gan = 1 - khoang(ta, 1.85, 4.05, 0.45) // mũ còn trên đầu: tua vòng ra ngoài, nắm mép mũ phía giữa
            const o = ve(the, TUA.moc(A, 90 - s * tron(140, 105, gan), [dich[0] + s * tron(-40, 104, gan), dich[1] + tron(12, 6, gan)], 90 - s * (90 + 135 * gan), { r: 22, chieu: -s, vong: tron(105, 30, gan), c: tron(0.5, 0.85, gan) }), { w: [26, 11], k: k * h })
            if (k > 0.9 && (v <= 0.02 || v >= 0.98)) de += deLen(o, 0.84)
          }
          // Mũ: đội thì ôm đầu; rời đầu thì nghiêng theo đường bay.
          const lech = (i) => 9 * S((ta - 1.8) * 3) * khoang(ta, 1.9, 3.9, 0.2) * (i ? -1 : 1), vui = ta > 5
          tr += dat(muLuoiTrai(...DO, ta < 3 ? -1 : 1, vui ? 'vui' : ta < 1.05 ? nhay(ta) : ta < 1.8 ? 'sao' : 'tron', 0.5), M0[0], M0[1], lech(0), 1.2, 1.2 - 0.14 * xung(ta, 4.15, 4.45))
          tr += dat(muLuoiTrai(...XANH, ta < 3 ? 1 : -1, vui ? 'vui' : ta < 1.05 ? nhay(ta, 1.5) : ta < 1.8 ? 'sao' : 'tron', -0.5), M1[0], M1[1], lech(1), 1.2, 1.2 - 0.14 * xung(ta, 4.15, 4.45))
          tr += de
          const mt = khoang(ta, 2, 4.6, 0.3); if (mt > 0) tr += `<g transform="rotate(${f((ta - 2) * 85)} 512 138)" opacity="${f(mt)}">${muiTenTheo('M442 138A70 70 0 0 1 548 78', 1, { mau: M.muc, s: 0.55 })}${muiTenTheo('M582 138A70 70 0 0 1 476 198', 1, { mau: M.muc, s: 0.55 })}</g>`
          const bup = (ta - 4.28) / 0.4; if (bup > 0 && bup < 1) for (const [a, b] of dau) tr += toe(a, b - 56, bup, { n: 6, r: 118, d: 40, w: 10, g0: 190, g1: 350, mau: '#f0b429' })
          for (const [t0, a, b] of [[5.6, 110, 360], [5.9, 920, 340], [6.3, 500, 420], [6.8, 440, 520], [7.3, 590, 470]]) { const u = (ta - t0) / 0.8; if (u > 0 && u < 1) tr += lap(a, b, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 抬: hai con khiêng sofa có mèo ngủ ================= */
  const meo = (mat, ngap, duoi) => vach(`M-70-12C-112-8-104 ${f(-56 + duoi)}-82 ${f(-44 + duoi)}`, GIAY, 27) + vach(`M-70-12C-112-8-104 ${f(-56 + duoi)}-82 ${f(-44 + duoi)}`, '#e6a552', 19) + mien('M-78 0C-82-48-48-70-6-68C36-66 52-40 50 0Z', '#e6a552', VG) + vach('M-44-62q4 14-2 22M-22-68q4 12 0 22M2-66q2 10-2 18', '#b9742f', 6)
    + mien('M14-78L20-116L44-96ZM62-96L86-116L90-76Z', '#e6a552', VG) + cham(52, -60, 40, '#e6a552', VG) + mien('M22-102L24-108L33-98ZM74-98L83-108L82-92Z', '#eba0ae')
    + mk(52, -66, 16, 9.5, mat) + mien('M48-52h8l-4 5z', '#c9556a') + (ngap > 0.03 ? `<ellipse cx="52" cy="${f(-40 + 3 * ngap)}" rx="${f(6 + 6 * ngap)}" ry="${f(2 + 13 * ngap)}" fill="#8f2318"/>` : vach('M45-42q4 4 7 0q3 4 7 0', M.muc, 2.6)) + vach('M22-52l-20-3M22-44l-20 5M82-52l20-3M82-44l20 5', '#8a5a26', 2.6)
  const sofa = () => hop(-190, -226, 190, -70, 34, '#b8342b', VG) + vach('M-60-206V-96M70-206V-96', '#8f231d', 7) + hop(-200, -100, 200, -24, 20, '#c93a2e', VG) + vach('M-150-86H150', '#e2685a', 8) + hop(-214, -156, -156, -24, 24, '#d5473a', VG) + hop(156, -156, 214, -24, 24, '#d5473a', VG) + hop(-184, -28, -160, 0, 6, '#6b4423') + hop(160, -28, 184, 0, 6, '#6b4423')
  const du = (v, n) => ((v % n) + n) % n // chia lấy dư, luôn dương
  const zz = (X, Y, k) => dat(vach('M-12-12H12L-12 12H12', '#5d6b78', 6), X, Y, 0, k)
  Object.assign(CANH, {
    抬: {
      lon: 5, dat: 940, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 130, lon: 0.74, them: ['aomau luc', 'mieng -39:1.15 0.3 cuoi 0.9 ha 1.35 bi 2.3 cuoi 5.6 ha 6.2 cuoito 6.5 hau 7.25 cuoito 8.75 0', 'mohoi 2.4 6.9'] }, ban: { ai: 'muctinh', x: 710, lon: 0.74, them: ['aomau nghe', 'mieng -39:1.15 0.3 cuoi 0.9 ha 1.35 bi 2.3 cuoi 5.6 ha 6.2 cuoito 6.5 hau 7.25 cuoito 8.75 0', 'mohoi 2.6 6.9'] } },
      dien: ['0.5 muc nhin ban', '0.5 ban nhin muc', '0.7 muc nhun', '0.75 ban nhun', '1.4 muc mat chat 0.5', '1.4 ban mat chat 0.5', '2.4 muc nhin phai', '6.3 muc mat vui 0.6', '6.3 ban mat vui 0.6', '7.6 muc nhin ban', '7.6 ban nhin muc', '7.8 muc mat vui 1', '7.8 ban mat vui 1'],
      cao(ta) { return muot((ta - 1.5) / 0.6) * (1 - muot((ta - 5.8) / 0.35)) },
      sua(the, ta, vai) {
        giauTay(the.muc); giauTay(the.ban)
        const cui = khoang(ta, 0.9, 1.5, 0.3) + 0.8 * khoang(ta, 5.8, 6.15, 0.2), di = khoang(ta, 2.3, 5.55, 0.25)
        for (const [ten, X0, s] of [['muc', 130, 1], ['ban', 710, -1]]) {
          const p = the[ten]; p.q += 0.13 * cui + 0.05 * this.cao(ta) - 0.015 * S(ta * 30) * khoang(ta, 1.5, 2.2, 0.1); p.rot += -4 * s * this.cao(ta)
          buoc(vai, the, ten, ta, [[2.35, X0], [5.55, X0 + 172]], { dai: 22, nhin: 0.4 }); p.dy -= 5 * Math.abs(S((ta - 2.35) * PI * 2.4)) * di
        }
      },
      dung(x) {
        const { sau, truoc } = hai(x), T = { muc: tuaVai(x, 'muc'), ban: tuaVai(x, 'ban') }, san = this.dat
        const nen = tuong('#efe6d2', san - 40, '#c3a67c', '#a08358') + hop(380, 210, 560, 360, 10, '#8d5a2e') + hop(396, 226, 544, 344, 4, '#cfe6f0') + mien('M396 344q50-90 90-20q30-40 58 20z', '#8fb26b')
        return (ta, the, { hien }) => {
          const h = kep(hien), cao = 142 * this.cao(ta), di = khoang(ta, 2.3, 5.55, 0.25), ph = (ta - 2.35) * PI * 2 * 1.2; lop(sau, '', 1)
          const X = (x.vai.muc.m.x + x.vai.ban.m.x) / 2, Y = san - cao, g = 3.2 * S(ph) * di, P = (a, b) => [X + a * C(g * PI / 180) - b * S(g * PI / 180), Y + a * S(g * PI / 180) + b * C(g * PI / 180)]
          const truot = 14 * S(ph - 0.8) * di, mat = ta > 6.45 && ta < 7.75 ? ['nham', 'mo'] : 'nham', ngap = khoang(ta, 6.7, 7.25, 0.25)
          let s = nen + bong(X, san + 4, 230 - 0.9 * cao, 0.26) + dat(sofa() + dat(meo(mat, ngap, 8 * S(ta * 2)), truot - 6, -96, 0, 1.2, 1.2 + 0.035 * S(ta * 2.6)), X, Y, g)
          if (ta < 6.4 || ta > 7.8) for (let i = 0; i < 3; i++) { const u = du(ta + i * 0.55, 1.65) / 1.65; s += zz(...P(112 + truot + 46 * u, -234 - 70 * u), 0.5 + 0.6 * u * (u < 0.85 ? 1 : (1 - u) / 0.15)) }
          lop(sau, s, h)
          let tr = ''
          for (const [ten, c] of [['muc', 1], ['ban', -1]]) {
            const m = x.vai[ten].m, k = khoa(ta, [[0.85, 0], [1.35, 1], [6.25, 1], [6.55, 0]])
            // Tua phía trong võng dưới gầm sofa. Đặt xuống rồi thì thở phào: hơi bay ra, giọt mồ hôi rơi xuống đất.
            T[ten](the, TUA.vong(goc2(x.vai, the, ten, c, -58), 90 - c * 40, P(-c * 132, -12), { rong: 96, chieu: c, sau: 14, c: 0.55 }), { w: [23, 11], k: k * h })
            const [MX, MY] = m.raSan(the[ten], [0, -39])
            for (let i = 0; i < 3; i++) { const u = (ta - 6.5 - i * 0.13) / 0.75; if (u > 0 && u < 1) { const e = 1 - (1 - u) ** 2; tr += cham(f(MX - c * (62 + 80 * e - 14 * i)), f(MY + 6 - 40 * e * e + 7 * i), f((17 + 22 * e - 3 * i) * kep(u / 0.12) * kep((1 - u) / 0.35)), M.trang) } }
            for (const [t0, a, d] of [[6.4, 36, 0], [6.7, 27, 1], [7.0, 39, 0]]) { const u = (ta - t0) / 0.7; if (u > 0 && u < 1) { const [GX, GY] = m.raSan(the[ten], [-c * (a + 8 * u), -84 + 14 * d]); tr += giot(GX, tron(GY, san - 14, u * u), 0.9 * kep(u / 0.15) * kep((1 - u) / 0.15)) } }
          }
          for (const [t0, c] of [[2.05, 0], [6.12, 1]]) { const u = (ta - t0) / 0.45; if (u > 0 && u < 1) for (const d of [-1, 1]) tr += toe(X + d * 190, san - 4, u, { n: 4, r: 20, d: 30, w: 9, g0: d < 0 ? 180 : -60, g1: d < 0 ? 240 : 0, mau: M.muc }) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 担: gánh hai thúng lúa, đòn tre nhún theo bước ================= */
  const thung = (kieu, gx) => mien('M-88-8Q-60-66 0-70Q60-66 88-8Z', '#e8b93c', VG) + [[-50, -28], [-22, -48], [8, -56], [36, -38], [60, -22], [-6, -30]].map(([a, b]) => vach(`M${a} ${b}l7-6`, '#fbe08a', 7)).join('') + mien('M-90-10H90L66 88Q62 98 50 98H-50Q-62 98-66 88Z', '#b8874a', VG) + vach('M-82 22H82M-74 54H74', '#8d6231', 6) + vach('M-48-6L-36 92M0-6V94M48-6L36 92', '#8d6231', 4, 'opacity=".6"') + hop(-96, -16, 96, 4, 9, '#9a6d37', VG) + mk(0, 36, 27, 15, kieu, gx, 0)
  const chim = (canh) => mien('M-30-6C-30-32 2-40 20-28L36-34L30-18C36 4 10 16-8 12C-22 10-30 4-30-6Z', '#8a6a4f', VG) + mien('M-28-4L-52-14L-46 6Z', '#6b4f39', VG) + mien('M34-30L52-24L32-18Z', '#e2a23c') + dat(mien('M-18-4Q0-14 14-4Q2 16-18 12Z', '#6b4f39'), -2, -6, canh) + cham(18, -20, 4.6, M.muc) + cham(16.6, -21.4, 1.6, M.trang) + vach('M-8 12v10M8 10v11', '#7c4326', 4)
  Object.assign(CANH, {
    担: {
      lon: 4.6, dat: 950, D: 9,
      vai: { muc: { ai: 'muctinh', x: 512, them: ['aomau cam', 'mieng -39:1.1 0.3 cuoi 0.55 bi 2 cuoi 6.3 hau 6.9 cuoito 8.95 0', 'mohoi 2.6 6.6'] } },
      dien: ['0.45 muc nhin phai', '0.95 muc mat chat 0.6', '1.7 muc nhin phai', '5.2 muc nhin ta', '6.5 muc nhin trenphai', '7.1 muc nhin phai', '7.3 muc mat vui 1.6'],
      cui(ta) { return khoang(ta, 0.4, 0.95, 0.35) + muot((ta - 6.15) / 0.45) * (1 - muot((ta - 6.75) / 0.45)) },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const cui = this.cui(ta), di = khoang(ta, 1.6, 6.0, 0.3), ph = (ta - 1.6) * PI * 2 * 1.5
        p.q += 0.15 * cui + 0.03 * Math.abs(S(ph)) * di + 0.035 * khoang(ta, 1.2, 6.3, 0.3); p.dy += 9 * cui - 5 * Math.abs(C(ph)) * di; p.rot += 2.5 * S(ph) * di
        datChan(vai, the, 'muc', 512, this.dat, 150 * Math.max(0, Math.min(ta, 6) - 1.6), di, 17)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tay = tuaVai(x, 'muc'), san = this.dat
        const nen = hop(-20, -20, 1044, 620, 0, '#d9eef5') + mien('M-20 640Q200 480 440 640Q700 440 1044 620V700H-20Z', '#b9d39a') + hop(-20, 660, 1044, 1060, 0, '#8fb95f') + vach('M-20 760H1044M-20 850H1044', '#a9cb72', 14) + hop(-20, san - 26, 1044, san + 26, 0, '#b08a58') + hop(-20, san + 26, 1044, 1060, 0, '#6f9e48')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc, m = x.vai.muc.m, D = this.D, di = khoang(ta, 1.6, 6.0, 0.3), ph = (ta - 1.6) * PI * 2 * 1.5
          // Bờ ruộng trôi về sau.
          const troi = 150 * Math.max(0, Math.min(ta, 6) - 1.6); let s = nen
          for (let i = 0; i < 9; i++) { const X = du(i * 137 + 60 - troi, 1233) - 100; s += vach(`M${f(X - 16)} ${san + 32}l8 12l8-22l8 22l8-12`, '#4d7a32', 6) + (i % 2 ? vach(`M${f(X + 40)} 782l6-22M${f(X + 56)} 782v-28M${f(X + 72)} 782l-6-22`, '#5f8f3d', 7) : '') }
          lop(sau, s, h)
          // Đòn đặt trên vai, ngay dưới vành đầu; càng nặng đầu đòn càng võng.
          const [X, Yv] = m.raSan(p, [0, -72]), treo = muot((ta - 0.95) / 0.35) * (1 - muot((ta - 6.2) / 0.5)), vong2 = (t) => (44 + 28 * S((t - 1.6) * PI * 4.5 ) * khoang(t, 1.6, 6.0, 0.3)) * muot((t - 0.95) / 0.35) * (1 - muot((t - 6.2) / 0.5))
          const b = vong2(ta), tre = vong2(ta - 0.1), Y = (a) => Yv + b * (a / 318) ** 2, don = (a0, a1) => 'M' + Array.from({ length: 25 }, (_, i) => { const a = tron(a0, a1, i / 24); return `${f(X + a)} ${f(Y(a))}` }).join('L')
          const k = khoa(ta, [[0.3, 0], [0.75, 1], [6.9, 1], [7.4, 0]]), A = goc2(x.vai, the, 'muc', 1, -52), O = [X + 168, Y(168)]
          const o = tay(the, TUA.quan(A, 20, O, { r: 25, tu: -90, chieu: 1, vong: 290, c: 0.55 }), { w: [25, 10], k: k * h })
          let tr = ''
          for (const d of [-1, 1]) {
            const ex = X + d * 312, ey = Y(312), ry = Math.min(san - 108, Yv + tre + 108), rx = ex + d * 4 * S(ph - 1) * di
            tr += vach(`M${f(ex - d * 6)} ${f(ey)}L${f(rx - 84)} ${f(ry - 8)}M${f(ex - d * 6)} ${f(ey)}L${f(rx + 84)} ${f(ry - 8)}`, '#7d6249', 6)
            tr += bong(rx, san + 6, 92 - (san - 98 - ry) * 0.8, 0.22) + dat(thung(ta > 7.1 ? 'vui' : ta < 0.95 ? 'mo' : treo > 0.5 && di > 0.5 ? (S(ph + d) > 0.6 ? 'nham' : 'mo') : nhay(ta, d), ta > 6.9 && d > 0 ? 0 : d * -0.3), rx, ry, d * 3 * S(ph - 1.2) * di, 1.08)
          }
          tr += vach(don(-326, 326), GIAY, 32) + vach(don(-326, 326), '#c9a24e', 22) + vach(don(-318, 318), '#e6c879', 5) + [-236, -96, 92, 244].map((a) => vach(`M${f(X + a)} ${f(Y(a) - 11)}v22`, '#8d6a24', 6)).join('')
          if (k > 0.97) tr += deLen(o, 0.55) + vach(don(132, 160), '#c9a24e', 20)
          // Nón lá.
          const n = (a, b2) => m.raSan(p, [a, b2]).map(f).join(' ')
          tr += mien(`M${n(0, -146)}L${n(56, -106)}Q${n(0, -94)} ${n(-56, -106)}Z`, '#ecd59a', `stroke="#a8823f" stroke-width="6" stroke-linejoin="round"`) + vach(`M${n(0, -144)}L${n(-28, -103)}M${n(0, -144)}L${n(0, -101)}M${n(0, -144)}L${n(28, -103)}`, '#c6a25c', 4)
          // Vài hạt lúa rơi.
          for (const [t0, d] of [[2.2, -1], [2.9, 1], [3.6, -1], [4.3, 1], [5.0, -1], [5.7, 1]]) { const u = (ta - t0) / 0.6; if (u > 0 && u < 1) for (let i = 0; i < 3; i++) tr += cham(f(X + d * (380 + 12 * i) + d * 36 * u - 150 * u * u * 0.4), f(Math.min(san - 6, Yv + 120 + 30 * i + 230 * u * u)), 8, '#e8b93c', `stroke="${GIAY}" stroke-width="3"`) }
          // Chim sẻ đậu xuống thúng.
          if (ta > 6.5) { const u = muot((ta - 6.55) / 0.85), rx = X + 312, ry = Math.min(san - 108, Yv + tre + 108); const a = tron(990, rx + 36, u), b2 = tron(330, ry - 62, u) - 60 * S(u * PI); tr += dat(chim(u < 1 ? -50 * Math.abs(S(ta * 26)) : 0), a, b2 - 4 * Math.abs(S((ta - 7.5) * 7)) * khoang(ta, 7.5, 8.4, 0.1), 0, -1.15, 1.15) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 扶: mực trẻ đỡ bà cụ chống gậy, dìu đi từng bước ================= */
  NHAN_VAT.bacu = { ...NHAN_VAT.ba, ten: 'Mực bà áo tím', mon: (...a) => NHAN_VAT.ba.mon(...a).map((o) => (typeof o.ve === 'string' ? { ...o, ve: o.ve.replaceAll(M.ngoc, M.tia).replaceAll('#2b655e', '#6b3660') } : o)) }
  Object.assign(CANH, {
    扶: {
      lon: 5, dat: 940, D: 9.2,
      vai: { muc: { ai: 'muctinh', x: 160, lon: 0.92, them: ['aomau lam', 'mieng -39:1.1 0.3 cuoi 1.4 ha 2.6 cuoi 9.15 0', 'maHong 6.9 9'] }, ba: { ai: 'bacu', x: 732, lon: 0.9, them: ['mieng -36:1.1 0.4 meo 1.2 ha 2.5 cuoi 6.3 cuoito 9.15 0', 'mohoi 0.8 2.6 ba'] } },
      dien: ['0.5 muc nhin phai', '1.4 muc mat tron 0.6', '1.9 ba mat chat 0.5', '2.5 muc nhin ba', '2.7 ba mat vui 0.9', '3.8 ba nhin muc', '5 muc nhin ba', '6.4 ba nhin muc', '6.6 muc mat vui 2.4', '6.6 ba mat vui 2.4'],
      
      xb(ta) { return khoaV(ta, [[0.4, 732], [0.9, 700], [1.3, 718], [1.9, 672], [2.7, 672], [6.0, 612]]) },
      sua(the, ta, vai) {
        const p = the.muc, q = the.ba; giauTay(p); giauTay(q)
        const nga = khoa(ta, [[0.4, 0], [0.8, -7], [1.15, -1], [1.55, -10], [1.75, -6], [2.05, -15], [2.5, 0]]), di = khoang(ta, 2.75, 5.95, 0.25), ph = (ta - 2.75) * PI * 2 * 1.1
        q.rot += nga + 2.2 * S(ph) * di + 1.5 * S(ta * 30) * khoang(ta, 1.4, 2.1, 0.1); q.q += 0.035 - 0.02 * khoang(ta, 2.4, 9, 0.3)
        buoc(vai, the, 'muc', ta, [[1.9, 160], [2.38, 254], [2.75, 254], [6.0, 194]], { dai: ta < 2.6 ? 30 : 13, nhanh: ta < 2.4 ? 0.8 : 0, nhin: ta < 2.6 ? 0.6 : 0 })
        datChan(vai, the, 'ba', this.xb(ta), this.dat, 732 - this.xb(ta), Math.max(khoang(ta, 0.4, 1.9, 0.15), di), 11)
        p.rot += 4 * khoang(ta, 2.3, 6.2, 0.3) + 1.6 * S(ph) * di; p.q += 0.05 * khoang(ta, 2.3, 2.7, 0.2)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tDo = tuaVai(x, 'muc'), tLung = tuaVai(x, 'muc'), tGay = tuaVai(x, 'ba'), tBa = tuaVai(x, 'ba'), san = this.dat, ba = x.vai.ba.m
        const nen = tuong('#e8efe0', san - 34, '#c9b48d', '#a8926a') + [[120, 1], [870, 0.8]].map(([X, k]) => dat(hop(-16, -20, 16, 190, 6, '#8a6a45') + cham(0, -90, 90, '#8fb26b') + cham(-62, -44, 60, '#8fb26b') + cham(64, -50, 62, '#8fb26b'), X, 650, 0, k)).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = the.ba, p = the.muc; let s = nen
          // Gậy: run khi bà loạng choạng.
          const di = khoang(ta, 2.75, 5.95, 0.25), run = 9 * S(ta * 34) * khoang(ta, 0.7, 2.2, 0.2), chong = 16 * S((ta - 2.75) * PI * 2.2) * di
          const tay = [ba.x + 192 + run - chong * 0.4, san - 168], mui = [ba.x + 208 + run * 0.2 - chong, san - 4 - Math.max(0, -chong) * 0.6]
          const gay = `M${f(mui[0])} ${f(mui[1])}L${f(tay[0])} ${f(tay[1])}Q${f(tay[0] - 6)} ${f(tay[1] - 40)} ${f(tay[0] - 42)} ${f(tay[1] - 22)}`
          s += vach(gay, GIAY, 26) + vach(gay, '#a8673a', 17)
          lop(sau, s, h)
          const k0 = khoa(ta, [[0.2, 0], [0.5, 1]])
          const oG = tGay(the, TUA.quan(goc2(x.vai, the, 'ba', 1, -44, 24), 10, tay, { r: 25, tu: 90, chieu: 1, vong: 280, c: 0.5 }), { w: [24, 11], k: k0 * h })
          // Tay trong của bà: chới với, rồi gác lên tua đỡ; cuối cảnh đưa lên xoa đầu cháu.
          const xoa = muot((ta - 6.3) / 0.5), Ab = goc2(x.vai, the, 'ba', -1, -38, 22), nghi = [Ab[0] - 148, Ab[1] + 14 - 46 * khoang(ta, 0.7, 2.1, 0.3) + 20 * S(ta * 9) * khoang(ta, 0.8, 2.0, 0.2)]
          const dau = x.vai.muc.m.raSan(p, [17 + 7 * S((ta - 6.8) * 8) * khoang(ta, 6.8, 8.6, 0.2), -109 + 4 * S((ta - 6.8) * 8) * khoang(ta, 6.8, 8.6, 0.2)])
          const tayBa = [tron(nghi[0], dau[0], xoa), tron(nghi[1], dau[1], xoa)]
          const oB = tBa(the, cong(Ab, tron(175, 250, xoa), tayBa, tron(180, 158, xoa), tron(0.45, 0.55, xoa)), { w: [25, 12], k: k0 * h })
          let tr = ''
          // Hai tua của cháu: một đỡ dưới tay bà, một vòng ra sau lưng.
          const k = khoa(ta, [[1.95, 0], [2.4, 1]]), giu = 1 - muot((ta - 8.4) / 0.4) * 0
          const Ay = goc2(x.vai, the, 'muc', 1, -52), T = [Ab[0] - 112, Ab[1] + 42]
          const oD = tDo(the, TUA.vong(Ay, 55, T, { rong: 70, chieu: 1, sau: 14, c: 0.5 }), { w: [24, 11], k: k * h * giu })
          tLung(the, qua([goc2(x.vai, the, 'muc', 1, -68, 20), [Ay[0] + 80, Ay[1] - 92], [ba.x - 170, san - 240], [ba.x - 60, san - 226]]), { w: [23, 13], k: k * h })
          if (ta > 6.8) for (const [t0, a] of [[6.9, -30], [7.4, 40], [7.9, -10]]) { const u = (ta - t0) / 1.2; if (u > 0 && u < 1) { const X0 = (x.vai.muc.m.x + ba.x) / 2; tr += tim(X0 + a + 16 * S(u * 6), 470 - 150 * u, nay(u * 3) * (u < 0.8 ? 1 : (1 - u) / 0.2)) } }
          if (ta > 0.6 && ta < 2.2) for (const [a, b] of [[-168, -330], [150, -360]]) { const u = du(ta + a * 0.01, 0.7) / 0.7; tr += vach(`M${f(ba.x + a)} ${f(san + b)}q${a < 0 ? -18 : 18} ${f(14 + 8 * u)} 0 ${f(34 + 8 * u)}`, M.muc, 7, `opacity="${f(S(u * PI) * 100) / 100}"`) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 移: đẩy chậu cây từ chỗ râm sang chỗ nắng, chỗ cũ còn nét đứt ================= */
  const lacay = (mau, g, s) => `<g transform="rotate(${f(g)}) scale(${s} 1)">${mien('M0 0C18-30 58-34 84-10C62 14 24 18 0 0Z', mau, VG)}${vach('M8-1Q40-10 70-9', '#2f6b3a', 4, 'opacity=".6"')}</g>`
  /** Chậu cây, gốc ở giữa đáy. tuoi 0 héo, 1 tươi; hoa 0…1. */
  const chau = (tuoi, hoa, kieu, gx, lac) => {
    const mau = `color-mix(in srgb, #4f9a4c ${f(tuoi * 100)}%, #a39a55)`, ngon = [tron(34, 0, tuoi) + lac * 6, tron(-196, -236, tuoi)], than = `M0-128C${f(-4)}-170 ${f(ngon[0] * 0.3)} ${f(ngon[1] - 20)} ${f(ngon[0])} ${f(ngon[1])}`
    let s = vach(than, GIAY, 22) + vach(than, mau, 13)
    s += `<g transform="translate(2 -158)">${lacay(mau, tron(52, -24, tuoi) + lac * 5, 1)}${lacay(mau, -tron(46, -28, tuoi) - lac * 5, -1)}</g><g transform="translate(${f(ngon[0])} ${f(ngon[1])})">${lacay(mau, tron(70, -52, tuoi), 0.66)}${hoa < 0.03 ? lacay(mau, -tron(10, -58, tuoi), -0.6) : ''}</g>`
    if (hoa > 0.03) s += `<g transform="translate(${f(ngon[0])} ${f(ngon[1] - 8)}) scale(${f(hoa * 100) / 100})">${[0, 72, 144, 216, 288].map((a) => cham(f(25 * C((a - 90) * PI / 180)), f(25 * S((a - 90) * PI / 180)), 21, '#e56f8c', `stroke="${GIAY}" stroke-width="4"`)).join('')}${cham(0, 0, 17, '#f4c430')}</g>`
    return s + mien('M-72-108H72L52-6Q50 0 42 0H-42Q-50 0-52-6Z', '#c8703f', VG) + hop(-84, -136, 84, -102, 10, '#d9814c', VG) + mk(0, -62, 27, 15, kieu, gx, tuoi < 0.5 ? 0.6 : -0.3)
  }
  const VIEN_CHAU = 'M-84-136H-20C-70-150-96-176-66-196C-42-206-14-188 0-172C14-188 42-206 66-196C96-176 70-150 20-136H84V-102H72L52-4H-52L-72-102H-84Z'
  Object.assign(CANH, {
    移: {
      lon: 4.6, dat: 940, D: 8.6,
      vai: { muc: { ai: 'muctinh', x: 480, them: ['aomau luc', 'mieng -39:1.1 0.3 meo 1.05 cuoito 1.7 bi 4.1 cuoi 6.2 cuoito 8.55 0'] } },
      dien: ['0.45 muc nhin trai', '0.85 muc nhin trenphai', '1.05 muc mat sao 0.55', '1.7 muc nhin trai', '4.2 muc mat vui 0.8', '5.3 muc nhin trai', '6.4 muc mat vui 2.1'],
      xm(ta) { return khoaV(ta, [[1.8, 480], [4.0, 826]]) },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const day = khoang(ta, 1.5, 4.1, 0.3)
        buoc(vai, the, 'muc', ta, [[1.8, 480], [4.0, 826]], { dai: 20, nhin: 0.3 }); p.rot += 8 * day; p.q += 0.09 * day + 0.012 * S(ta * 30) * day + 0.1 * xung(ta, 0.55, 0.9)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tAp = tuaVai(x, 'muc'), tOm = tuaVai(x, 'muc'), m = x.vai.muc.m, san = this.dat
        const nen = hop(-20, -20, 450, san - 50, 0, '#b4c2c6') + hop(450, -20, 1044, san - 50, 0, '#fbeab4') + hop(-20, san - 50, 450, 1060, 0, '#8e9a96') + hop(450, san - 50, 1044, 1060, 0, '#e6c27a') + hop(730, 110, 960, 390, 12, '#8d5a2e') + hop(748, 128, 942, 372, 5, '#bfe6f6') + cham(892, 186, 40, '#f7c531') + vach('M845 128V372M748 250H942', '#8d5a2e', 11)
          + mien(`M480 ${san - 50}H1010L1044 ${san + 40}H450Z`, '#f8d98c')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; const X = m.x - 260, di = khoang(ta, 1.8, 4.0, 0.15), Y = san - 4
          const tuoi = muot((ta - 4.3) / 1.6), hoa = nay((ta - 6.2) / 0.55) * (ta > 6.2 ? 1 : 0), dx = X - 220
          let s = nen + bong(X, Y + 4, 100, 0.24)
          // Chỗ cũ: hình chậu cây bằng nét đứt trắng, còn mãi tới hết cảnh; mũi tên đứt nối sang chỗ mới.
          if (dx > 20) s += `<g transform="translate(220 ${Y}) scale(1.34)" opacity="${f(kep((dx - 20) / 120) * 100) / 100}"><path d="${VIEN_CHAU}" fill="none" stroke="#fffdf6" stroke-width="9" stroke-dasharray="20 18" stroke-linecap="round" stroke-linejoin="round"/></g>`
          const noi = kep((ta - 4.15) / 0.6); if (noi > 0) s += duongDut('M220 540C250 250 536 250 566 520', noi, { mau: '#5d6b78', w: 11 }) + (noi > 0.96 ? vach('M538 494L567 523L582 486', '#5d6b78', 11) : '')
          lop(sau, s, h)
          // Mực đi trước kéo chậu: một tua đầu bầu áp vào sườn chậu, tua kia vòng sau chậu ôm sang bên kia. Chỗ cũ trống hẳn.
          const k = khoa(ta, [[1.3, 0], [1.75, 1], [4.1, 1], [4.55, 0]])
          const o1 = tAp(the, TUA.ap(goc2(x.vai, the, 'muc', -1, -62), 172, [X + 96, Y - 66], 140, { c: 0.62 }), { w: [26, 14], la: 7, k: k * h })
          const A2 = goc2(x.vai, the, 'muc', -1, -34, 22), o2 = tOm(the, qua([A2, [X + 108, Y - 24], [X + 8, Y - 8], [X - 80, Y - 22], [X - 102, Y - 70], [X - 72, Y - 92]]), { w: [24, 11], k: k * h })
          let tr = dat(chau(tuoi, hoa, ta > 6.3 ? 'vui' : ta > 5 ? 'mo' : ta > 4.5 ? 'tron' : di > 0.5 ? 'nham' : 'buon', ta < 1.6 ? 0.5 : 0, di * S(ta * 14) + 0.3 * S(ta * 2)), X, Y, 4 * di, 1.34)
          if (k > 0.9) tr += deLen(o1, 0.94) + deLen(o2, 0.72)
          if (di > 0.3) for (let i = 0; i < 3; i++) tr += vach(`M${f(X - 130)} ${f(Y - 20 - i * 46)}h${f(-34 - 16 * S(ta * 20 + i))}`, M.muc, 7, `opacity="${f(di * 50) / 100}"`) 
          // Nảy ra ý.
          const y = (ta - 1.1) / 0.55; if (y > 0 && y < 1) { const [a, b] = m.raSan(p, [34, -132]); tr += lap(a, b, 1.7 * S(y * PI)) }
          if (tuoi > 0.1) for (const [t0, a, b] of [[4.7, -150, -310], [5.2, 120, -260], [5.7, -120, -400], [6.6, 100, -390], [7.3, -160, -300]]) { const u = (ta - t0) / 0.75; if (u > 0 && u < 1) tr += lap(X + a, Y + b, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 选: lướt tua qua ba cái mũ rồi chạm vào mũ vàng ================= */
  const VANG = ['#e8b32e', '#b07f12'], LUC_MU = ['#5a9a4c', '#37692e'], MX = [228, 512, 796]
  Object.assign(CANH, {
    选: {
      lon: 5.4, dat: 832, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -39:1.1 0.3 ngang 1 meo 2.1 ngang 2.8 meo 3.8 cuoi 4.6 cuoito 8.75 0', 'maHong 5.6 8.6'] } },
      dien: ['4.5 muc mat vui 0.6', '6 muc mat vui 2.2'],
      /** Tua đang chỉ mũ nào: [giây, mũ, bên tua]. */
      LUOT: [[0.55, 0], [1.3, 1], [2.05, 2], [2.75, 1], [3.3, 0], [3.95, 1]],
      chi(ta) { let i = -1; for (const [t, m] of this.LUOT) if (ta >= t - 0.12) i = m; return ta > 4.8 ? 1 : i },
      nhom(ta, i) { let v = 0; this.LUOT.forEach(([t, m], j) => { if (m === i) v = Math.max(v, khoang(ta, t - 0.12, (this.LUOT[j + 1]?.[0] ?? 4.75) - 0.12, 0.18)) }); return v },
      /** Đáy giữa của mũ vàng lúc được đội lên đầu. */
      vang(ta, dinh) { return khoaV(ta, [[4.75, [512, 852]], [4.9, [586, 756]], [5.05, [712, 700]], [5.2, [764, 610]], [5.5, [722, 330]], [5.95, dinh]]) },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const c = this.chi(ta), xem = khoang(ta, 0.45, 4.7, 0.25)
        const gx = khoaV(ta, [[0.3, 0], [0.6, -1], [1.0, -1], [1.35, 0], [1.75, 0], [2.1, 1], [2.45, 1], [2.8, 0], [3.0, 0], [3.35, -1], [3.65, -1], [4.0, 0]])
        p.gx = tron(p.gx, gx, xem); p.gy = tron(p.gy, 0.95, xem); p.rot += 7 * gx * xem; p.q += 0.07 * xung(ta, 4.2, 4.5) + 0.09 * xung(ta, 5.9, 6.25) + 0.03 * Math.abs(S((ta - 6.3) * 5)) * khoang(ta, 6.3, 8.4, 0.2)
        p.rot += 6 * S((ta - 6.4) * 4) * khoang(ta, 6.4, 8.3, 0.2)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tay = { '-1': tuaVai(x, 'muc'), 1: tuaVai(x, 'muc') }, m = x.vai.muc.m
        const nen = tuong('#f0e4d4', 960, '#b98a5c', '#9c6f45') + [110, 390, 670].map((X) => hop(X, 150, X + 244, 176, 8, '#a8703c')).join('') + [150, 232, 300].map((X, i) => hop(X, 96, X + 52, 150, 16, ['#5a8fb8', '#d4607f', '#3b8279'][i])).join('') + [712, 800].map((X, i) => hop(X, 82, X + 66, 150, 6, ['#d0703a', '#8a4a7c'][i])).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; lop(sau, nen, h)
          const dinh = m.raSan(p, [0, -104]), V = this.vang(ta, dinh), c = this.chi(ta)
          // Kệ gỗ thấp ở phía trước.
          let tr = hop(96, 888, 134, 1010, 8, '#7d4f28') + hop(890, 888, 928, 1010, 8, '#7d4f28') + hop(56, 848, 968, 898, 12, '#c98d56', VG) + hop(56, 882, 968, 904, 8, '#a8703c')
          // Tua: chót lướt trên đỉnh mũ, bên nào với bên ấy; mũ giữa thì tua phải.
          const dich = (i) => [MX[i] + [0, 84, 0][i], 852 - [138, 116, 138][i] - 14 * this.nhom(ta, i)]
          const PHAI = khoaV(ta, [[0.9, [800, 640]], [1.3, dich(1)], [1.7, dich(1)], [2.05, dich(2)], [2.45, dich(2)], [2.75, dich(1)], [3.3, [724, 700]], [3.7, [724, 700]], [3.95, [588, 746]], [4.6, [588, 746]]])
          const TRAI = khoaV(ta, [[0.55, dich(0)], [1.05, dich(0)], [1.5, [190, 640]], [2.9, [190, 640]], [3.3, dich(0)], [3.7, dich(0)], [4.1, [200, 660]]])
          const len2 = muot((ta - 4.52) / 0.24), doi = muot((ta - 5.25) / 0.45), giu = [V[0] + tron(72, 152, doi), V[1] + tron(14, 0, doi)], Pm = [tron(PHAI[0], giu[0], len2), tron(PHAI[1], giu[1], len2)]
          const kT = khoa(ta, [[0.3, 0], [0.6, 1], [4.2, 1], [4.7, 0]]), kP = khoa(ta, [[0.8, 0], [1.3, 1], [6.05, 1], [6.5, 0]])
          let de = ''
          for (const [s, diem, k] of [[-1, TRAI, kT], [1, Pm, kP]]) {
            const A = goc2(x.vai, the, 'muc', s, -58), gan = muot((600 - diem[0]) / 90) * (s > 0 ? 1 - len2 : 0)
            const P = cong(A, tron(90 - s * 112, 66, gan), diem, tron(tron(90, s > 0 ? 196 : 90, gan), 280 - 55 * doi, s > 0 ? len2 : 0), s > 0 ? 0.55 + 0.3 * doi : 0.55)
            const o = tay[s](the, P, { w: [27, 13], la: 4, k: k * h }); de += deLen(o, s > 0 ? tron(0.3, 0.84, muot((ta - 4.5) / 0.1)) : 0.55)
          }
          // Ba cái mũ: được chỉ thì nhổm lên đầy hy vọng, lướt qua thì xẹp xuống.
          for (const i of [0, 2, 1]) {
            const n = this.nhom(ta, i), chon = i === 1 && ta > 4.2, mo = i === 1 ? 1 : 1 - 0.45 * muot((ta - 4.35) / 0.4), xep = 1 - n, dang = this.LUOT.some(([t, mm]) => mm === i && ta > t + 0.3)
            const kieu = chon ? (ta > 5.9 ? 'vui' : 'sao') : ta > 4.4 ? 'buon' : n > 0.5 ? 'tron' : dang ? 'buon' : nhay(ta, i)
            const [X, Y] = i === 1 ? V : [MX[i], 852], mu = muLuoiTrai(...[DO, VANG, LUC_MU][i], i === 0 ? -1 : 1, kieu === 'sao' ? 'tron' : kieu, i === 1 ? 0 : (1 - i) * 0.5)
            tr += bong(MX[i], 854, i === 1 && ta > 4.8 ? 0 : 104 - 30 * n, 0.2) + `<g opacity="${f(mo * 100) / 100}">${dat(mu, X, Y - 14 * n, 0, 1.34 * (1 - 0.04 * n), 1.34 * (1 + 0.05 * n - (dang && !chon ? 0.08 * xep : 0)))}</g>`
          }
          tr += de
          // Dấu tích xanh to hiện trên mũ được chọn.
          const tich = nay((ta - 4.35) / 0.3) * (ta > 4.35 ? 1 : 0) * (1 - muot((ta - 6.4) / 0.4))
          if (tich > 0.02) { const [X, Y] = V; tr += dat(vach('M-44 2L-14 34L50-40', GIAY, 44) + vach('M-44 2L-14 34L50-40', '#2f9e44', 28), X + 140, Y - 150, 0, tich) }
          const b = (ta - 4.15) / 0.4; if (b > 0 && b < 1) tr += toe(Pm[0], Pm[1], b, { n: 6, r: 34, d: 34, w: 9, g0: 180, g1: 360, mau: M.muc })
          for (const [t0, a, b2] of [[6.1, -200, 30], [6.5, 190, 90], [7.0, -170, 190], [7.6, 200, 250]]) { const u = (ta - t0) / 0.8; if (u > 0 && u < 1) tr += lap(dinh[0] + a, dinh[1] + b2, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 取: bấm bốn phím, tiền thè ra, tua quấn lấy mà rút ================= */
  const PHIM = [588, 668, 748, 828], BAM = [0.7, 1.05, 1.4, 1.75]
  const toTien = (x, y, g) => dat(hop(0, -52, 196, 52, 9, '#7fbf6a', VG) + hop(12, -40, 184, 40, 5, 'none', 'stroke="#3f7f3a" stroke-width="5"') + mien('M66-28C82-14 90-4 82 2L86 10C84 18 80 14 78 24L74 12L70 26L66 12L62 24L58 12L54 24C52 14 48 18 46 10L50 2C42-4 50-14 66-28Z', '#2f5e2c') + cham(60, -4, 3.4, '#dff0d4') + cham(72, -4, 3.4, '#dff0d4') + cham(136, 0, 24, 'none', 'stroke="#2f5e2c" stroke-width="6"') + cham(136, 0, 9, '#2f5e2c'), x, y, g)
  Object.assign(CANH, {
    取: {
      lon: 4.7, dat: 950, D: 8.6,
      vai: { muc: { ai: 'muctinh', x: 214, them: ['aomau cam', 'mieng -39:1.1 0.3 ngang 2.2 ha 3.9 cuoi 5 cuoito 8.55 0', 'maHong 5.8 8.5'] } },
      dien: ['0.4 muc nhin phai', '2.3 muc nhin trenphai', '3.2 muc mat tron 0.5', '4 muc nhin phai', '5.4 muc mat vui 0.9', '6.4 muc nhin trenphai', '6.9 muc mat vui 1.7'],
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const bam = khoang(ta, 0.55, 2.0, 0.2), keo = khoang(ta, 4.5, 5.1, 0.2)
        p.rot += 5 * bam - 9 * keo + 3 * S((ta - 6) * 3.4) * khoang(ta, 6, 8.2, 0.3); p.q += 0.06 * xung(ta, 4.55, 4.9) + 0.03 * Math.abs(S((ta - 5.8) * 4.5)) * khoang(ta, 5.8, 8, 0.2); p.dy -= 14 * Math.abs(S((ta - 5.9) * 4.2)) * khoang(ta, 5.9, 7.3, 0.2)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tay = tuaVai(x, 'muc'), m = x.vai.muc.m
        const nen = tuong('#dfe9ef', 920, '#b6b0a4', '#98928a') + hop(440, 120, 1044, 150, 8, '#9fb4c2')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc
          const rung = 7 * S(ta * 40) * khoang(ta, 2.25, 3.0, 0.1), X = rung
          // Máy rút tiền: màn hình có mắt, bốn phím, khe tiền.
          let s = nen + `<g transform="translate(${f(X)} 0)">` + hop(508, 216, 968, 950, 34, '#3f6f9e', VG) + hop(530, 176, 946, 236, 18, '#2f5784') + hop(554, 256, 922, 528, 22, '#cfe9f7', 'stroke="#23446a" stroke-width="12"')
          const nghi = ta > 2.25 && ta < 3.05, kieu = ta > 5.3 ? (ta > 5.6 && ta < 6.4 ? ['mo', 'vui'] : 'vui') : ta > 4.4 ? 'tron' : nhay(ta)
          s += mk(738, 350, 66, 36, kieu, nghi ? C(ta * 11) : -0.7, nghi ? S(ta * 11) : 0.4)
          for (let i = 0; i < 4; i++) { const co = ta > BAM[i] && ta < 3.2; s += cham(648 + i * 60, 466, 15, co ? '#23446a' : '#eef7fc', 'stroke="#23446a" stroke-width="5"') }
          s += hop(540, 588, 888, 694, 18, '#2f5784')
          for (let i = 0; i < 4; i++) { const nhan = xung(ta, BAM[i] - 0.05, BAM[i] + 0.22); s += hop(PHIM[i] - 31, 608 + 7 * nhan, PHIM[i] + 31, 674 + 7 * nhan, 13, nhan > 0.1 ? '#ffd45a' : '#f3efe4') + cham(PHIM[i], 641 + 7 * nhan, 8, '#59606c') }
          s += hop(604, 738, 906, 790, 14, '#23446a') + hop(628, 756, 882, 772, 7, '#101c2b') + '</g>'
          lop(sau, s, h)
          // Tiền thè ra khỏi khe rồi được rút về, xoè thành quạt.
          const the2 = khoaV(ta, [[3.1, 0], [3.4, 0.55], [3.55, 0.4], [3.95, 1]]), rut = muot((ta - 4.55) / 0.3), xoe = muot((ta - 5.25) / 0.4)
          const G = khoaV(ta, [[4.55, [682, 872]], [4.85, [492, 726]], [5.25, [470, 668]]]), lac = 6 * S((ta - 6) * 5) * khoang(ta, 6, 8.2, 0.3)
          let tr = ''
          if (the2 > 0.02 && rut <= 0) { const Y = 768; for (const [i, d] of [[0, -16], [1, 16], [2, 0]]) tr += `<g transform="translate(${f(X)} 0)">${dat(toTien(-60, 0, 0), 755 + d, Y + 4 + 100 * the2 - 40, 84 + d * 0.5, the2, 1)}</g>` }
          else if (rut > 0) for (let i = 0; i < 3; i++) { const goc3 = tron(10 + i * 4, [-52, -22, 8][i], xoe) + lac; tr += toTien(G[0] - 12, G[1] - 8 * i * (1 - xoe), goc3) }
          // Một tua: bấm từng phím, rồi quấn lấy tiền mà kéo "roẹt".
          const A = goc2(x.vai, the, 'muc', 1, -58), dau = khoaV(ta, [[0.45, [470, 640]], [0.7, [PHIM[0], 640]], [0.88, [PHIM[0], 604]], [1.05, [PHIM[1], 640]], [1.23, [PHIM[1], 604]], [1.4, [PHIM[2], 640]], [1.58, [PHIM[2], 604]], [1.75, [PHIM[3], 640]], [2.1, [520, 660]], [3.6, [520, 690]], [4.3, [682, 872]]])
          const cam = muot((ta - 4.05) / 0.35), diem = [tron(dau[0], G[0], rut), tron(dau[1], G[1], rut)]
          const bamP = cong(A, -15, diem, 62, 0.5), quanP = TUA.quan(A, 20, diem, { r: 25, tu: tron(90, -20, muot((ta - 4.6) / 0.45)), chieu: 1, vong: 285, c: 0.55 })
          const o = tay(the, cam <= 0 ? bamP : cam >= 1 ? quanP : tronTua(bamP, quanP, cam), { w: [27, 11], k: khoa(ta, [[0.3, 0], [0.7, 1]]) * h })
          if (ta > 4.25) tr += deLen(o, 0.62)
          for (let i = 0; i < 4; i++) { const u = (ta - BAM[i]) / 0.35; if (u > 0 && u < 1) tr += toe(PHIM[i], 596, u, { n: 3, r: 16, d: 30, w: 8, g0: 225, g1: 315, mau: M.muc }) }
          const roet = khoang(ta, 4.6, 4.95, 0.08); if (roet > 0) for (const d of [-44, 0, 44]) tr += vach(`M${f(G[0] + 230)} ${f(G[1] + d + 20)}l70 20`, M.muc, 9 * roet)
          for (const [t0, a, b] of [[5.6, 60, -200], [6.0, 240, -110], [6.5, -40, -230], [7.1, 260, 40], [7.6, 110, -190]]) { const u = (ta - t0) / 0.75; if (u > 0 && u < 1) tr += lap(G[0] + a, G[1] + b, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 带: bỏ ô, bình nước, điện thoại vào balo rồi đeo đi ================= */
  const NGOC = '#2fa39a', NGOC_DAM = '#1f7a73'
  const oDu = () => vach('M0 62C0 86 30 86 30 62', '#7c4326', 14) + mien('M-30-96L0-150L30-96L22 34Q0 50-22 34Z', '#d4607f', VG) + vach('M0-150V42M-18-92L-12 36M18-92L12 36', '#9c3a57', 5) + vach('M0 46V64', '#7c4326', 14) + vach('M0-150V-166', '#7c4326', 10) + hop(-27, -46, 27, -26, 8, '#fffdf6')
  const binh = () => hop(-34, -96, 34, 40, 20, '#5a8fb8', VG) + hop(-20, -122, 20, -94, 8, '#fffdf6', VG) + hop(-34, -44, 34, -8, 2, '#8fc3e6') + vach('M-18-76V26', '#fffdf6', 7, 'opacity=".55"')
  const dienThoai = () => hop(-30, -54, 30, 54, 12, '#2c2c34', VG) + hop(-23, -43, 23, 40, 4, '#bfe6f6') + cham(0, 47, 4, '#fffdf6')
  /** Balo có mắt, gốc ở giữa đáy. mo: nắp mở 0…1; no: phồng. */
  const balo = (mo, no, kieu, gx, can) => {
    let s = vach('M-52-246C-52-300 52-300 52-246', NGOC_DAM, 20)
    if (can) s += dat(vach('M0 0V-66C0-94 34-94 34-66', GIAY, 24) + vach('M0 0V-66C0-94 34-94 34-66', '#7c4326', 14), 74, -218, 24)
    if (mo > 0.05) s += mien(`M-100-226Q0 ${f(-226 - 130 * mo)} 100-226Z`, NGOC_DAM, VG) + `<ellipse cx="0" cy="-226" rx="${f(88 + 6 * no)}" ry="${f(22 * mo)}" fill="#14524d"/>`
    s += mien(`M-112 0C${f(-128 - 22 * no)}-90 ${f(-122 - 16 * no)}-190-96-228Q0 ${f(-238 + 20 * mo)} 96-228C${f(122 + 16 * no)}-190 ${f(128 + 22 * no)}-90 112 0Q0 12-112 0Z`, NGOC, VG) + hop(-78, -92, 78, -16, 24, NGOC_DAM) + vach('M-60-72H60', '#f0c94a', 8) + cham(60, -72, 9, '#f0c94a')
    if (mo <= 0.05) s += mien('M-102-226Q0-268 102-226Q104-190 86-182Q0-200-86-182Q-104-190-102-226Z', NGOC_DAM, VG) + hop(-14, -196, 14, -170, 6, '#f0c94a')
    return s + (kieu ? mk(0, -138, 40, 22, kieu, gx, 0) : '')
  }
  Object.assign(CANH, {
    带: {
      lon: 4.6, dat: 950, D: 9.3,
      vai: { muc: { ai: 'muctinh', x: 204, them: ['aomau cam', 'mieng -39:1.1 0.3 cuoi 6.7 cuoito 9.25 0'] } },
      dien: ['0.45 muc nhin phai', '4.3 muc mat vui 0.6', '5.35 muc nhin phai', '7.05 muc nhin ta', '7.3 muc mat vui 1.8'],
      xm(ta) { return khoaV(ta, [[5.35, 204], [6.85, 628]]) },
      /** Ba món: chỗ nằm trên sàn, góc, lúc nhặt. */
      MON: [[oDu, [440, 850], 18, 0.55], [binh, [536, 898], 0, 1.75], [dienThoai, [368, 920], -14, 2.95]],
      mon(ta, i) { const [, o, g, t] = this.MON[i]; if (ta <= t + 0.35) return { X: o[0], Y: o[1], g }; const [X, Y] = khoaV(ta, [[t + 0.35, o], [t + 0.65, [540, 540]], [t + 0.9, [692, 520]], [t + 1.15, [698, 790]]]); return { X, Y, g: tron(g, 0, muot((ta - t - 0.4) / 0.4)) } },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const nhat = khoang(ta, 0.6, 3.95, 0.3), deo = khoang(ta, 4.4, 5.2, 0.3)
        p.rot += 5 * nhat + 2 * S((ta - 0.55) * 5.2) * nhat - 8 * xung(ta, 4.5, 5.2); p.q += 0.08 * xung(ta, 4.95, 5.3) + 0.04 * deo
        buoc(vai, the, 'muc', ta, [[5.35, 204], [6.85, 628]], { dai: 24, nhin: 0.5 }); p.dy -= 6 * Math.abs(S((ta - 5.35) * PI * 2.4)) * khoang(ta, 5.4, 6.8, 0.15)
        p.rot += 3 * S((ta - 7.2) * 8) * khoang(ta, 7.2, 8.8, 0.2)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tay = tuaVai(x, 'muc'), vayT = tuaVai(x, 'muc'), m = x.vai.muc.m, san = this.dat
        const nen = tuong('#f2e6cf', san - 40, '#c2955f', '#9c6f45') + hop(748, 236, 1000, san - 30, 16, '#8d5a2e') + hop(770, 260, 978, san - 34, 6, '#bfe6f6') + mien(`M770 ${san - 170}Q850 ${san - 240} 978 ${san - 150}V${san - 34}H770Z`, '#8fbf6a') + cham(920, 340, 36, '#f7c531') + mien('M800 420q8-34 40-26q18-30 46-8q34-4 30 34z', '#fffdf6') + mien(`M978 260L1040 ${236}V${san + 20}L978 ${san - 34}Z`, '#a8703c') + hop(120, 180, 330, 204, 8, '#a8703c')
        return (ta, the, { hien }) => {
          const h = kep(hien), p = the.muc; let s = nen, tr = ''
          const vao = [0.55, 1.75, 2.95].map((t) => muot((ta - t - 1.0) / 0.15)), no = vao.reduce((a, b) => a + b, 0) / 3, phich = [0.55, 1.75, 2.95].reduce((a, t) => a + xung(ta, t + 1.1, t + 1.4), 0)
          const dong = muot((ta - 4.2) / 0.3), lung = muot((ta - 4.5) / 0.55)
          // Balo: đứng giữa sàn, rồi được nhấc qua vai ra sau lưng.
          const sauLung = m.raSan(p, [0, -10]), B = khoaV(ta, [[4.5, [698, 958]], [4.75, [510, 760]], [5.05, sauLung]]), K = tron(1.16, 1.6, lung)
          const kieu = ta > 6.9 ? 'vui' : phich > 0.2 ? 'tron' : ta > 4.3 && ta < 5.1 ? 'nham' : nhay(ta)
          const tui = dat(balo(1 - dong, no, ta < 4.62 ? kieu : null, ta < 4.3 ? -0.6 : 0.3, ta > 1.6), B[0], B[1], 0, K * (1 + 0.06 * phich), K * (1 - 0.06 * phich))
          const sauNguoi = ta > 4.72
          if (lung < 0.05) s += bong(698, 958, 152, 0.22)
          if (sauNguoi) s += ta > 5.05 ? dat(balo(0, 1, null, 0, 1), sauLung[0], sauLung[1], 0, 1.6, 1.6) : tui
          lop(sau, s, h)
          // Món đang bay vào thì chui sau miệng balo.
          const mon = [0, 1, 2].map((i) => ({ i, ...this.mon(ta, i), t: this.MON[i][3] }))
          for (const o of mon) if (ta > o.t + 0.9 && ta < o.t + 1.15) tr += dat(this.MON[o.i][0](), o.X, o.Y, o.g, 1.2 * (1 - 0.3 * muot((ta - o.t - 0.9) / 0.25)))
          if (!sauNguoi) tr += tui
          for (const o of mon) if (ta <= o.t + 0.9) tr += dat(this.MON[o.i][0](), o.X, o.Y, o.g, 1.2)
          // Tua phải: nhặt từng món thả vào balo, rồi quàng balo qua người.
          const A = goc2(x.vai, the, 'muc', 1, -58), nghi = [430, 720]
          const dauT = (() => { for (const o of mon) if (ta > o.t && ta <= o.t + 0.9) { const u = muot((ta - o.t) / 0.35); return [tron(nghi[0], o.X + 8, u), tron(nghi[1], o.Y - 24, u)] } const c = mon.find((o) => ta > o.t + 0.9 && ta < o.t + 1.2); if (c) { const u = muot((ta - c.t - 0.9) / 0.3); return [tron(700, nghi[0], u), tron(500, nghi[1], u)] } return ta < 4.1 ? nghi : khoaV(ta, [[4.1, nghi], [4.4, [684, 660]], [4.55, [698, 650]], [4.75, [500, 560]], [5.05, goc2(x.vai, the, 'muc', 1, -12, 42)]]) })()
          const k = khoa(ta, [[0.35, 0], [0.6, 1], [5.05, 1], [5.35, 0]])
          const o = tay(the, TUA.moc(A, -35, dauT, 75, { r: 22, chieu: 1, vong: 150, c: 0.55 }), { w: [26, 11], k: k * h })
          if (k > 0.9) tr += deLen(o, 0.6)
          // Hai quai đeo ôm hai bên thân.
          const quai = muot((ta - 4.95) / 0.25)
          if (quai > 0) for (const d of [-1, 1]) { const q = (a, b) => m.raSan(p, [d * a, b]).map(f).join(' '); const duong = `M${q(33, -66)}C${q(27, -58)} ${q(27, -36)} ${q(32, -22)}`; tr += vach(duong, GIAY, 30, `opacity="${f(quai * 100) / 100}"`) + vach(duong, NGOC_DAM, 20, `opacity="${f(quai * 100) / 100}"`) }
          // Vẫy chào.
          const vy = khoang(ta, 7.05, 8.9, 0.3), Av = goc2(x.vai, the, 'muc', -1, -56), dv = [m.x - 250 + 46 * S((ta - 7) * 9), 560 + 14 * C((ta - 7) * 9)]
          const ov = vayT(the, vy > 0 ? cong(Av, 185, dv, 280 + 24 * S((ta - 7) * 9), 0.55) : null, { w: [25, 12], la: 5, k: vy * h })
          if (vy > 0.5) tr += deLen(ov, 0.35)
          for (const [i, t] of [0.55, 1.75, 2.95].entries()) { const u = (ta - t - 1.1) / 0.4; if (u > 0 && u < 1) tr += toe(698, 670, u, { n: 5, r: 66, d: 40, w: 10, g0: 200, g1: 340, mau: M.muc }) }
          lop(truoc, tr, h)
        }
      },
    },
  })

  /* ================= 挥: hai tua quấn cán, vung lá cờ đỏ trên đầu ================= */
  Object.assign(CANH, {
    挥: {
      lon: 4.2, dat: 960, D: 8.8,
      vai: { muc: { ai: 'muctinh', x: 462, them: ['aomau cam', 'mieng -39:1.15 0.3 cuoi 1.3 ha 5.6 cuoito 8.75 0'] } },
      dien: ['0.4 muc nhin len', '1.3 muc mat chat 0.35', '2 muc nhin len', '5.6 muc mat vui 0.9', '7.1 muc nhin ta', '7.3 muc mat vui 1.4'],
      /** Góc cán (độ, 0 là thẳng đứng, dương là ngả phải). */
      goc(t) { const u = t - 1.3; return khoang(t, 1.15, 5.75, 0.35) * 56 * -S((u * PI * 2) / 2.2) },
      /** Cán cờ: điểm cầm O, hướng (dx, dy), dài (co lại khi chĩa về phía mình). */
      can(t) {
        const nhac = muot((t - 0.5) / 0.6), g = this.goc(t) * PI / 180
        let O = [tron(700, 462, nhac), tron(760, 354, nhac)], d = [tron(0, S(g), nhac), tron(-1, -C(g), nhac)]
        const x = muot((t - 5.8) / 0.95); if (x > 0 && x < 1) { const a = x * PI * 2, q = muot(Math.min(x, 1 - x) / 0.2); d = [S(a), tron(-1, -0.5 - 0.2 * C(a), q)]; O = [462, 354 - 20 * S(x * PI)] }
        const c = muot((t - 6.8) / 0.4); if (c > 0) { O = [tron(462, 690, c), tron(354, 640, c)]; d = [0, -1] }
        return { O, d }
      },
      sua(the, ta, vai) {
        const p = the.muc; giauTay(p); const g = this.goc(ta)
        p.rot += 0.17 * g; p.q += 0.07 * xung(ta, 0.45, 0.8) - 0.03 * khoang(ta, 1, 1.4, 0.2) + 0.12 * xung(ta, 7.15, 7.5) - 0.025 * khoang(ta, 7.5, 9, 0.2); p.gx = tron(p.gx, g / 60, khoang(ta, 1.6, 5.6, 0.3))
        p.dy -= 9 * Math.abs(g / 56) * khoang(ta, 1.3, 5.6, 0.3)
      },
      dung(x) {
        const { sau, truoc } = hai(x), tT = tuaVai(x, 'muc'), tP = tuaVai(x, 'muc'), san = this.dat
        const nen = tuong('#cfe6f5', san - 36, '#8fbf6a', '#6f9e48') + [[140, 620, 1], [880, 190, 0.8], [110, 190, 0.7]].map(([X, Y, k]) => dat(mien('M-70 0q4-36 40-30q14-40 56-22q38-6 40 30q30 4 26 22z', '#f7fbfd'), X, Y, 0, k)).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), { O, d } = this.can(ta), P = (l) => [O[0] + d[0] * l, O[1] + d[1] * l]; lop(sau, nen, h)
          const cam = muot((ta - 6.8) / 0.4), lenCan = 238, duoiCan = tron(-70, -320, cam)
          let tr = ''
          // Vệt cung mờ phía sau đầu cờ.
          const om = (this.goc(ta - 0.23) - this.goc(ta - 0.27)) / 0.04
          if (ta > 1.3 && ta < 5.7) { const v = []; for (let i = 0; i <= 12; i++) { const c = this.can(ta - i * 0.035); v.push(`${f(c.O[0] + c.d[0] * 250)} ${f(c.O[1] + c.d[1] * 250)}`) } const mo = kep(Math.abs(om) / 130) * 0.4; tr += vach('M' + v.join('L'), M.son, 46, `opacity="${f(mo * 40) / 100}"`) + vach('M' + v.slice(0, 7).join('L'), M.son, 24, `opacity="${f(mo * 100) / 100}"`) }
          // Vải cờ: bay ngược hướng vung, gợn sóng; cắm xuống đất thì phấp phới sang phải.
          const xoay = khoang(ta, 5.9, 6.65, 0.15), bay = tron(tron(tron(0.95, -Math.tanh(om / 70), khoang(ta, 1.2, 5.8, 0.3)), -0.6 * Math.tanh(d[0] * 3), xoay), 1, cam)
          const n = [-d[1], d[0]], a = P(lenCan), b = P(lenCan - 168), rong = 246 * (bay >= 0 ? 1 : -1) * Math.max(0.45 - 0.2 * xoay, Math.abs(bay) * (1 - 0.25 * xoay)), ru = (1 - Math.abs(bay)) * 70 * (1 - xoay)
          const mep = (g0, u, song) => { const w = 22 * u * S(u * 7 - ta * 11 + song); return `${f(g0[0] + n[0] * rong * u + d[0] * w * -1)} ${f(g0[1] + n[1] * rong * u + d[1] * w * -1 + ru * u * u)}` }
          const tren = Array.from({ length: 11 }, (_, i) => mep(a, i / 10, 0)), duoi = Array.from({ length: 11 }, (_, i) => mep(b, i / 10, 0.7)).reverse()
          tr += mien('M' + [...tren, ...duoi].join('L') + 'Z', '#d63a2b', VG) + vach('M' + Array.from({ length: 11 }, (_, i) => mep(P(lenCan - 92), i / 10, 0.35)).join('L'), '#b02a1f', 16, 'opacity=".55"')
          const g0 = P(duoiCan), g1 = P(lenCan + 14)
          tr += vach(`M${g0.map(f).join(' ')}L${g1.map(f).join(' ')}`, GIAY, 34) + vach(`M${g0.map(f).join(' ')}L${g1.map(f).join(' ')}`, '#b07c48', 23) + cham(f(g1[0]), f(g1[1]), 17, '#e8b32e', `stroke="${GIAY}" stroke-width="5"`)
          // Hai tua cùng quấn cán; cắm cờ rồi thì một tua giữ, một tua chống hông.
          const k = khoa(ta, [[0.2, 0], [0.55, 1]]), m = x.vai.muc.m
          const qT = P(-34), qP = [P(30)[0], tron(P(30)[1], 650, cam)], H = m.raSan(the.muc, [-27, -24])
          const AT = goc2(x.vai, the, 'muc', -1, -60), AP = goc2(x.vai, the, 'muc', 1, -60), len3 = muot((ta - 0.5) / 0.6)
          // Giơ cờ: mỗi tua vòng hẳn ra ngoài đầu rồi khép lại ở cán, giữa tua và đầu hở trời.
          const gio = (A, s, O2, tu) => { const G = [462 + s * 232 + d[0] * 24, O[1] + 165]; return [...cong(A, 90 - s * 125, G, -90, 0.5), ...TUA.quan(G, -90, O2, { r: 25, tu, chieu: -s, vong: 285, c: 0.5 }).slice(1)] }
          let oT = gio(AT, -1, qT, -40), oP = gio(AP, 1, qP, 220)
          if (len3 < 1) { oT = tronTua(TUA.quan(AT, 30, qT, { r: 27, tu: 100, chieu: 1, vong: 285, c: 0.55 }), oT, len3); oP = tronTua(TUA.quan(AP, 30, qP, { r: 27, tu: 100, chieu: -1, vong: 285, c: 0.55 }), oP, len3) }
          if (cam > 0) { oT = tronTua(oT, cong(AT, 160, H, 20, 0.95), cam); oP = tronTua(oP, TUA.quan(AP, 10, qP, { r: 27, tu: 80, chieu: -1, vong: 285, c: 0.55 }), cam) }
          const vT = tT(the, oT, { w: [27, 11], k: k * h }), vP = tP(the, oP, { w: [27, 11], k: k * h })
          if (k > 0.9) { tr += (cam < 0.15 ? deLen(vT, 0.66) : '') + deLen(vP, cam > 0 ? 0.9 : 0.66)
            // Một nửa cán nằm đè lên vòng tua: nhìn ra là tua quấn quanh cán.
            const doan = (C0, dx, dy) => vach(`M${f(C0[0] + dx * 8)} ${f(C0[1] + dy * 8)}l${f(dx * 36)} ${f(dy * 36)}`, '#b07c48', 23); if (cam <= 0) tr += doan(qT, d[0], d[1]); if (cam <= 0 || cam >= 1) tr += doan(cam >= 1 ? [690, 650] : qP, cam >= 1 ? 0 : d[0], cam >= 1 ? -1 : d[1]) }
          const c2 = (ta - 7.2) / 0.45; if (c2 > 0 && c2 < 1) tr += toe(690, san - 6, c2, { n: 6, r: 24, d: 44, w: 10, g0: 180, g1: 360, mau: M.muc })
          for (const [t0, a2, b2] of [[7.4, -310, 420], [7.75, 280, 360], [8.0, -250, 250]]) { const u = (ta - t0) / 0.75; if (u > 0 && u < 1) tr += lap(462 + a2, b2, S(u * PI)) }
          lop(truoc, tr, h)
        }
      },
    },
  })
}
