/* CHỮ TRỪU TƯỢNG · 40. Phó từ, mức độ   (giao-viec-18.md)
   Mẻ 1: 不 否 别 太 最 极 超 再 还 · Mẻ 2: 就 刚 忽 突 正 悄 渐 暂 在 */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien, { toe, muiTenTheo, duongDut, nhayNguoi, so, bongThoai, vetGio } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const anHien = (m, t, hien) => { m.tay[t].g.style.display = hien ? '' : 'none' }
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  /** Một xúc tu vẽ tay qua các điểm Q (toạ độ sân), có viền giấy. mau: màu thân tua. */
  const tua = (Q, k = 1, w = [25, 15], mau = 'var(--muc)', vien = 12) => {
    if (k < 0.04) return ''
    const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
    if (Qs.length < 2) return ''
    Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    const d = 'M' + [...T, ...R.reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', dau = (q, r, m) => cham(f(q[0]), f(q[1]), r, m)
    return (vien ? mien(d, GIAY, `stroke="${GIAY}" stroke-width="${vien}" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + vien / 2, GIAY) : '') + mien(d, mau) + dau(Qs.at(-1), w[1], mau) + dau(Qs[0], w[0], mau)
  }
  const tronD = (A, B, u) => A.map((a, i) => [tron(a[0], B[i][0], u), tron(a[1], B[i][1], u)])
  /** Điểm trên đường cong Bézier bậc ba. */
  const bez = (P, u) => { const v = 1 - u; return [0, 1].map((k) => v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k]) }

  /* ================= 不: đĩa ớt, lắc đầu, bắt chéo hai tua ================= */
  CANH.不 = {
    lon: 4.5, dat: 896, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 292 }, ban: { ai: 'muctinh', x: 838, lon: 0.86, them: ['aomau cam'] }, ot: { ai: 'otdo', x: 640, y: 752, lon: 0.45, them: ['mieng -55:1.05 0.2 cuoi 0.8 cuoito 3.2 ha 3.6 meo 4.9 cuoito 5.5 ha 5.9 meo 8.2'] } },
    dien: ['0.3 muc nhin phai', '0.3 ban nhin muc', '3.2 ban mat tron 0.8', '4.2 ban nhin ot', '6.1 ot mat buon 2.1', '6.1 ban mat buon 2.1', '6.2 ban nhin xuong'],
    /** Đĩa chìa về phía mực bao nhiêu (0 cầm ở nhà, 1 sát mực). */
    chia: (t) => muot((t - 0.5) / 0.9) * (1 - 0.6 * muot((t - 1.9) / 0.6)) + 0.45 * muot((t - 4.85) / 0.35) * (1 - muot((t - 5.9) / 0.6)),
    dia(t) { const c = this.chia(t); return [tron(690, 590, c), 774 - 26 * S(kep(c) * PI)] },
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban, o = the.ot, [X, Y] = this.dia(ta), lac = khoang(ta, 1.62, 3.02, 0.12)
      // Lắc đầu lia lịa: bốn nhịp.
      if (lac > 0) { const s = S(((ta - 1.62) / 0.35) * 2 * PI); p.gx = 1.15 * s * lac; p.nhinRot = 0; p.rot += 11 * s * lac; p.dx += 5 * s * lac; p.mat = 'chat' }
      const x = len(ta, 3.0, 0.3)
      if (x > 0) { p.nhinRot *= 1 - x; p.gx = tron(p.gx, 0.5, x); p.gy = tron(p.gy, 0, x); p.mat = ta > 3.1 && ta < 6 ? 'gian' : p.mat; anTay(p, 'T'); anTay(p, 'P'); p.rot -= 4 * xung(ta, 3.0, 3.3); p.q += 0.07 * rung(ta, 3.22, 18, 5) }
      const day = khoang(ta, 5.0, 6.0, 0.18); p.dx += 7 * day; p.rot += 4 * day; b.rot += 5 * day; b.dx += 5 * day
      tayToi(vai, the, 'ban', 'T', [X + 34, Y + 20], 1, { k: 0.3, tr: 1, dai: 30 })
      vai.ot.m.x = X - 12; vai.ot.m.y = Y - 4; o.dat = 0; o.rot += -6 * this.chia(ta) + 3 * S(ta * 7) * khoang(ta, 0.9, 2.8, 0.2)
      const xiu = len(ta, 6.1, 0.6); o.q += 0.2 * xiu; o.rot += -28 * xiu; o.nhinRot = 0
      o.q += 0.1 * rung(ta, 3.22, 20, 4)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y] = this.dia(ta), z = len(ta, 3.0, 0.3)
        sau(mo(h, E(X, Y + 6, 122, 30, '#c9b99a') + E(X, Y - 2, 122, 30, M.trang) + `<ellipse cx="${f(X)}" cy="${f(Y - 2)}" rx="94" ry="21" fill="none" stroke="${M.cham}" stroke-width="7"/>`))
        anHien(m, 'T', z < 0.02); anHien(m, 'P', z < 0.02)
        let s = ''
        if (z > 0.02) {
          const p = the.muc, u = nay(kep((ta - 3.0) / 0.36)), to = 1 + 0.16 * khoang(ta, 5.0, 6.4, 0.16), do1 = nhayDo(3.3, 5.9)(ta)
          for (const i of [1, -1]) {
            const nghi = [[23, -34], [33, -36], [40, -31], [42, -25], [41, -19], [40, -13]], cheo = [[25, -27], [38, -19], [30, -7], [2, -17], [-22, -31], [-45, -46]]
            const Q = tronD(nghi, cheo, u).map(([a, c]) => m.raSan(p, [i * a * tron(1, to, u), -25 + (c + 25) * tron(1, to, u)]))
            s += tua(Q, 1, [26, 19], 'var(--muc)', 18) + mo(do1, tua(Q, 1, [26, 19], M.son, 0))
          }
        }
        ve(h > 0.5 ? s : '')
      }
    },
  }

  /* ================= 否: ấn nút X ================= */
  const NUT = { T: 214, P: 810, y: 694, r: 116 }
  CANH.否 = {
    lon: 4.5, dat: 874, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512 } },
    dien: ['0.4 muc nhin trai', '1.05 muc nhin phai', '1.55 muc nhin trai', '2.1 muc nhin phai', '2.45 muc nhin trai', '2.75 muc nhin phai', '3.55 muc nhin ta', '6.7 muc gat', '7.25 muc gat'],
    lun: (t) => 34 * muot((t - 3.14) / 0.1) - 6 * muot((t - 3.5) / 0.3),
    sua(the, ta, vai) {
      const p = the.muc
      // Tua trái lơ lửng trên nút xanh.
      const t1 = khoang(ta, 0.5, 2.85, 0.35)
      if (t1 > 0) buong(p, 'T', vai.muc.m.vaoRieng(p, [NUT.T + 62 + 8 * S(ta * 4), NUT.y - 150 + 20 * S(ta * 6)]), t1, { dai: 56, k: 0.35, tr: 1 })
      // Tua phải giơ cao rồi giáng xuống nút X.
      const gio = len(ta, 2.6, 0.4), dap = muot((ta - 3.08) / 0.13), thu = len(ta, 3.95, 0.45)
      if (gio > 0) {
        const C0 = vai.muc.m.vaoRieng(p, [NUT.P - 74, NUT.y - 108 + this.lun(ta)])
        buong(p, 'P', [tron(56, C0[0], dap), tron(-112, C0[1], dap)], gio * (1 - thu), { dai: tron(62, 50, dap), k: tron(0.8, 0.3, dap), tr: 1 })
      }
      p.rot += -5 * t1 + 4 * xung(ta, 3.05, 3.75) - 4 * xung(ta, 2.7, 3.1); p.q += 0.08 * rung(ta, 3.2, 18, 5); if (ta > 3.55 && ta < 6.6) p.mat = 'vui'
      if (ta > 0.4 && ta < 2.6) p.gy = 0.5
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), sauM = x.vai.muc.m
      const nut = (X, xanh, ta, lun) => {
        const buon = !xanh ? 0 : len(ta, 3.35, 0.35), hi = xanh ? khoang(ta, 0.55, 2.8, 0.25) : 0, mau = xanh ? '#5b9a4a' : M.son, dam = xanh ? '#3f7334' : '#8f2a22', y = NUT.y + lun - (hi ? 12 * Math.abs(S(ta * 6.5)) * hi : 0), r = NUT.r
        const so1 = !xanh ? khoang(ta, 2.85, 3.14, 0.12) : 0, X1 = X + 4 * S(ta * 55) * so1
        const mat = [-1, 1].map((s) => {
          const mx = X1 + s * 32, my = y - 60
          if (!xanh && ta > 3.15 && ta < 4.1) return net(`M${f(mx - s * 12)} ${f(my - 10)}L${f(mx + s * 8)} ${f(my)}L${f(mx - s * 12)} ${f(my + 10)}`, M.trang, 8)
          if (hi > 0.5) return net(`M${f(mx - 13)} ${f(my + 4)}Q${f(mx)} ${f(my - 15)} ${f(mx + 13)} ${f(my + 4)}`, M.trang, 9)
          const nhin = !xanh ? kep((ta - 2.6) * 3) : 1 - kep((ta - 2.7) * 3)
          return cham(f(mx), f(my), 15, M.trang) + cham(f(mx + (xanh ? 6 : -6) * nhin), f(my + 3 * nhin + 5 * buon), 7.5, M.muc) + (buon > 0.02 ? mien(`M${f(mx - s * 20)} ${f(my - 24)}L${f(mx + s * 20)} ${f(my - 24)}L${f(mx + s * 20)} ${f(my - 24 + 30 * buon)}L${f(mx - s * 20)} ${f(my - 24 + 8 * buon)}Z`, mau) : '')
        }).join('')
        const dau = xanh ? net(`M${f(X1 - 46)} ${f(y + 24)}l32 34l62-70`, M.trang, 27) : net(`M${f(X1 - 38)} ${f(y - 8)}l76 76M${f(X1 + 38)} ${f(y - 8)}l-76 76`, M.trang, 27)
        return E(X, NUT.y + 56, r + 12, r - 14, dam, VN) + cham(f(X1), f(y), r, mau, `stroke="${GIAY}" stroke-width="10"`) + mat + dau + (buon > 0.5 ? net(`M${f(X1 - 18)} ${f(y + 90)}q18-16 36 0`, M.trang, 7) : '')
      }
      return (ta, the, { hien }) => {
        const h = kep(hien), lun = this.lun(ta)
        // Dấu X to bật ra sau lưng mực.
        const k = nay((ta - 3.4) / 0.4) * (1 - muot((ta - 6.55) / 0.35)), d = 'M-232-232L232 232M232-232L-232 232'
        sau(mo(h, G(512, 418, 3 * rung(ta, 3.5, 20, 5), k * (1 + 0.02 * S(ta * 5)), net(d, GIAY, 160) + net(d, M.son, 134))))
        let s = hop(64, 806, 960, 852, 18, '#a8703c', VN) + hop(96, 850, 928, 930, 10, '#7d4f28') + net('M108 820H916', '#c08a55', 8)
        s += nut(NUT.T, true, ta, 0) + nut(NUT.P, false, ta, lun)
        s += toe(NUT.P, NUT.y - 112 + lun, (ta - 3.18) / 0.36, { n: 7, r: 60, d: 80, w: 15, g0: 185, g1: 355 })
        ve(mo(h, s))
        // Tua đang ấn nằm đè lên nút.
        if (!this.de || this.de.m !== sauM) { const ds = ['T', 'P'].map((t) => { const g = el(x.truoc, 'g'), h0 = '#' + sauM.tay[t].da.id; el(g, 'use', { href: h0, stroke: 'var(--giay)', 'stroke-width': f(7 / sauM.s), 'stroke-linejoin': 'round' }); el(g, 'use', { href: h0 }); return g }); this.de = { ds, m: sauM } }
        this.de.ds.forEach((g, i) => { const hien1 = h > 0.5 && (i ? ta > 3 && ta < 4.35 : ta > 0.6 && ta < 2.8); g.style.display = hien1 ? '' : 'none'; if (hien1) DO_CANH.theo(g, sauM, the.muc, ta, this.D) })
      }
    },
  }

  /* ================= 别: ấm sôi, mẹ chắn ================= */
  const AM = { x: 570, y: 722 }
  CANH.别 = {
    lon: 3.4, dat: 900, D: 8.4,
    vai: {
      am: { ai: 'amnuoc', x: AM.x, y: AM.y, lon: 0.42 },
      be: { ai: 'mucbe', x: 184, lon: 0.92 },
      me: { ai: 'mecam', x: 848, lon: 0.98 },
    },
    dien: ['0.3 be nhin phai', '0.3 me nhin trai', '1.95 be mat tron 1.4', '1.95 me mat gian 2.2', '4.6 be giatminh', '4.75 be mat tron 1.2', '6.2 me mat vui 2.2', '6.4 be nhin me', '7.3 be gat'],
    sua(the, ta, vai) {
      const a = the.am, p = the.be, q = the.me
      DO_CANH.duong.lat && (a.nhinRot = 0)
      nin(vai.am.m, a, ta, this.D, 0); a.dat = 0; a.dx += 1.2 * S(ta * 47) * khoang(ta, 0.3, 8.2, 0.3); a.q += 0.07 * rung(ta, 4.55, 18, 4) - 0.05 * xung(ta, 4.4, 4.6); a.gx = 0.9
      // Bé chìa tua về ấm, khựng, rồi rụt ra sau lưng.
      const chia = muot((ta - 0.6) / 1.3), rut = muot((ta - 3.55) / 0.3)
      if (ta > 0.6) {
        const c = vai.be.m.vaoRieng(p, [tron(280, 356, chia) + 4 * S(ta * 30) * khoang(ta, 2, 2.6, 0.2), tron(800, 648, chia)])
        if (rut < 1) buong(p, 'P', c, (1 - rut) * len(ta, 0.6, 0.25), { dai: 58, k: 0.45, tr: 1 }); else anTay(p, 'P')
        if (rut > 0 && rut < 1) buong(p, 'P', [8, -30], rut, { dai: 30, k: 1 })
        if (rut >= 0.6) anTay(p, 'P')
      }
      p.rot += 9 * chia * (1 - muot((ta - 1.95) / 0.25)) - 5 * rut * (1 - len(ta, 6.3, 0.4)); p.dx += 4 * chia * (1 - rut)
      p.dx -= 6 * xung(ta, 4.6, 5.1); p.dy -= 16 * xung(ta, 4.6, 5.0)
      // Mẹ giấu tua phải tự nhiên khi tua chắn đang vươn.
      if (ta > 1.75) anTay(q, 'T')
      q.rot += -4 * xung(ta, 1.7, 2.3)
      const lac = khoang(ta, 4.9, 6.1, 0.2); if (lac > 0) { const s = S((ta - 4.9) * 9); q.gx = -0.3 + 0.8 * s * lac; q.rot += 6 * s * lac; q.nhinRot *= 1 - lac }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), me = x.vai.me.m
      const lat = DO_CANH.duong.lat(x.vai.am)
      return (ta, the, { hien }) => {
        const h = kep(hien); lat(-1)
        const lua = [-58, -20, 20, 58].map((d, i) => { const k = 1 + 0.25 * S(ta * 14 + i * 2); return G(AM.x + d, AM.y + 6, 0, k, mien('M-13 4C-16-12-4-16 0-32C4-16 16-12 13 4Z', '#e8782f') + mien('M-6 4C-7-6-2-8 0-17C2-8 7-6 6 4Z', '#f7c948')) }).join('')
        sau(mo(h, hop(432, 724, 748, 902, 16, '#8d999c', VN) + hop(432, 724, 748, 752, 8, '#66737c') + [478, 540, 640, 702].map((X) => cham(X, 802, 15, '#43505a')).join('') + hop(480, 836, 700, 878, 8, '#aab5b8')))
        let s = lua
        // Hơi ở vòi (ấm lật: vòi bên trái).
        const [vx, vy] = x.vai.am.m.raSan(the.am, [96, -92]), vx1 = 2 * AM.x - vx
        for (let i = 0; i < 3; i++) { const u = (ta * 0.9 + i / 3) % 1; s += mo((1 - u) * 0.95 * (ta < 4.4 || ta > 6 ? 1 : 0), cham(f(vx1 - 8 - 30 * u + 6 * S(u * 7 + i)), f(vy - 14 - 96 * u), f(9 + 17 * u), M.trang)) }
        const phut = (ta - 4.5) / 1.5
        if (phut > 0 && phut < 1) { const l = 1 - (1 - kep(phut * 2)) ** 3, to = kep((1 - phut) / 0.35); for (const [dx, dy, r, tre] of [[0, 0, 70, 0], [62, -46, 50, 0.1], [56, 46, 44, 0.2], [-42, -50, 42, 0.15], [124, 6, 34, 0.3]]) s += cham(f(tron(vx1, 336 + dx, l * (1 - tre * 0.4))), f(tron(vy, 640 + dy, l) - 26 * phut), f(r * (0.3 + 0.7 * l) * to), M.trang, `stroke="#c9d3d6" stroke-width="5"`); s += net(`M${f(vx1 - 6)} ${f(vy)}Q${f(vx1 - 50)} ${f(vy - 8)} ${f(tron(vx1, 396, l))} ${f(tron(vy, 640, l))}`, M.trang, f(30 * to)) }
        // Tua của mẹ vừa dựng lên: tia chạm ở chót.
        const [ax, ay] = me.raSan(the.me, [-22, -34]), k = muot((ta - 1.75) / 0.3), lac = 12 * S((ta - 4.9) * 9) * khoang(ta, 4.9, 6.1, 0.2) + 9 * rung(ta, 2.05, 24, 4)
        const Q = [[ax, ay], [712, 690], [672, 520], [560, 436], [446, 466], [404 + lac * 0.3, 590], [402 + lac, 800]], do1 = nhayDo(2.05, 4.3)(ta)
        const chan = k > 0 ? tua(Q, k, [25, 22], 'var(--muc)', 16) + mo(do1, tua(Q, k, [25, 22], M.son, 0)) : ''
        anHien(me, 'T', ta <= 1.75)
        s = chan + toe(402, 806, (ta - 2.05) / 0.35, { n: 5, r: 38, d: 56, w: 13, g0: 20, g1: 160 }) + s
        ve(mo(h, s))
      }
    },
  }

  /* ================= 太: kem chất cao quá, đổ ụp ================= */
  const MAU_KEM = ['#eba0ae', '#f2b632', '#7fbfae', '#fffdf6', '#c58a5a', '#9ec7e0', '#d4607f', '#b9d36b', '#c9a0d0', '#f08a5a']
  const vienKem = (mau, r = 48) => mien(`M${-r} 6C${-r} ${-r * 0.62} ${-r * 0.6} ${-r * 0.94} 0 ${-r * 0.94}C${r * 0.6} ${-r * 0.94} ${r} ${-r * 0.62} ${r} 6C${r + 5} 22 ${r * 0.62} 30 ${r * 0.46} 17C${r * 0.3} 36 ${r * 0.02} 34 ${-r * 0.1} 20C${-r * 0.3} 38 ${-r * 0.64} 32 ${-r * 0.62} 18C${-r * 0.82} 30 ${-r - 5} 20 ${-r} 6Z`, mau, vienGiay(10)) + net(`M${-r * 0.62}-6Q${-r * 0.5} ${-r * 0.62} ${-r * 0.06} ${-r * 0.7}`, '#ffffff', 9)
  const ROI = [0.5, 0.8, 1.1, 1.38, 1.62, 1.86, 2.2, 2.55, 2.9, 3.2]
  const MU = [[-92, 78, -20], [92, 80, 20], [-50, 36, -10], [52, 38, 12], [0, 58, 0], [2, -16, 0]], VUNG = [[120, 950, -30], [720, 956, 25], [196, 966, 12], [596, 968, -15]]
  CANH.太 = {
    lon: 4.1, dat: 976, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 372, them: ['mieng 0 cuoi 1.9 hau 2.4 luon 4.5 hau 5.2 0 6.4 ngang 8.4 0', 'mohoi 2.4 4.5 ban'] } },
    dien: ['0.3 muc nhin trenphai', '3.6 muc mat hoang 0.9', '5.2 muc nhin ta'],
    /** Chỗ nón kem (miệng nón) theo giờ. */
    non(t) { const a = khoang(t, 2.1, 4.45, 0.3); return [650 + 30 * S(t * 7.2) * a * (t < 3.6 ? 1 : 1 - muot((t - 3.6) / 0.3)), 734 + 6 * S(t * 14.4) * a] },
    thap(t) {
      const [X, Y] = this.non(t), cong = muot((t - 3.45) / 0.7), P = []; let x = X, y = Y - 20
      for (let i = 0; i < 10; i++) {
        const u = i / 9, lac = muot((t - 2.0) / 0.6) * (1 - cong) * S(t * 7.2 - 0.6) * 13 * u, hoi = [0, -7, -16, -21, -15, 4, 34, 68, 102, 134][i]
        const g = ((lac + hoi * cong + 2.5 * S(i * 2.6) * (1 - cong)) * PI) / 180
        P.push([x, y, -g * 57.3]); x -= S(g) * 56; y -= C(g) * 56
      }
      return P
    },
    sua(the, ta, vai) {
      const p = the.muc, [X, Y] = this.non(ta), can = khoang(ta, 2.1, 3.7, 0.3)
      tayToi(vai, the, 'muc', 'P', [X - 10, Y + 66], 1, { k: 0.5, tr: 1, dai: 56 })
      if (can > 0) { const s = S(ta * 7.2 + 0.4); p.dx += 11 * s * can; p.rot += 6 * s * can; p.chan = (i, [a, b]) => [a + 5 * s * can, b - Math.max(0, i % 2 ? s : -s) * 11 * can] ; buong(p, 'T', [-58, -56 + 16 * s], can, { dai: 56 }) }
      if (ta < 3.6 && ta > 0.5) { const n = ROI.filter((t) => t < ta).length; p.gy = tron(-0.3, -1, n / 10); p.gx = 0.8 }
      const nin1 = khoang(ta, 3.65, 4.5, 0.15); if (nin1 > 0) { p.gx = 0.2; p.gy = -1.1; p.q += 0.05 * nin1; anTay(p, 'T') ; buong(p, 'T', [-52, -48], 1, { dai: 52 }) }
      p.q += 0.24 * rung(ta, 4.72, 17, 4) + 0.1 * rung(ta, 5.8, 20, 6)
      if (ta > 4.55 && ta < 5.2) p.mat = 'chat'
      if (ta > 5.2) { p.gx *= 0.1; p.gy = 0; p.nhinRot = 0; p.rot *= 0.2; p.mat = 'tron'; p.nham = Math.max(xung(ta, 6.3, 6.52), xung(ta, 6.72, 6.94), xung(ta, 7.55, 7.77)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      const non = (X, Y, g) => G(X, Y, g, 1, mien(goc([[-58, -4, 6], [58, -4, 6], [6, 150, 8], [-6, 150, 8]]), '#d9a35c', VN) + net('M-44 18L18 108M-20 0L32 80M14 0L46 40M44 18L-18 108M20 0L-32 80M-14 0L-46 40', '#a8703c', 6) + hop(-62, -14, 62, 6, 8, '#c48a44'))
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y] = this.non(ta), P = this.thap(ta), dinh = m.raSan(the.muc, [0, -112])
        sau(mo(h, E(440, 982, 360, 22, '#d9c9a8')))
        let s = ''
        ROI.forEach((t0, i) => {
          const u = (ta - t0 + 0.26) / 0.26
          if (u <= 0) return
          const [px, py, pg] = P[i]
          let bx = px, by = py, bg = pg, k = 1, q = 0
          if (u < 1) by = tron(-80, py, u * u); else q = rung(ta, t0, 26, 9) * 0.2
          const d = ta - 4.45 - (9 - i) * 0.015
          if (d > 0) {
            if (i === 9) { const v = kep((ta - 4.47) / 1.33); if (ta < 5.8) { bx = tron(px, dinh[0] + 2, v); by = tron(py, dinh[1] + 8, v) - 560 * S(v * PI) * (v < 0.5 ? 1 : 1); bg = 540 * v } else { bx = dinh[0] + 2; by = dinh[1] + 8; bg = 0; q = rung(ta, 5.8, 22, 6) * 0.35 } }
            else {
              const tren = i < 5, dich = tren ? [dinh[0] + MU[i][0] * 1.0, dinh[1] + MU[i][1], MU[i][2]] : VUNG[i - 5] ?? VUNG[0], T = tren ? 0.3 : 0.45, v = kep(d / T)
              bx = tron(px, dich[0], v); by = tron(py, dich[1], v * v) - 90 * S(v * PI); bg = tron(pg, dich[2], v)
              if (v >= 1) { q = rung(ta, 4.45 + T, 20, 5) * 0.3 + (tren ? rung(ta, 5.8, 22, 6) * 0.2 : 0); if (!tren) { k = 1; q += 0.3 } }
              if (tren) k = 1.14
            }
          }
          s += `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(bg)}) scale(${r2(k * (1 + q))} ${r2(k * (1 - q))})">${vienKem(MAU_KEM[i])}</g>`
        })
        // Kem chảy trên đầu và vũng dưới đất.
        const chay = muot((ta - 4.9) / 1.6)
        // Lớp kem tan phủ chóp đầu, chảy xuống quá trán nhưng chừa mắt.
        const phu = nay((ta - 4.74) / 0.3)
        let kemMu = ''
        if (phu > 0.02) { const q = m.maTran(the.muc); kemMu = `<g transform="matrix(${q.map((v) => v.toFixed(3)).join(' ')})"><g transform="translate(0 -104) scale(${r2(phu)}) translate(0 104)">${mien('M0-116C14-112 30-96 33-82C36-72 30-68 26-72C25-60 17-60 16-72C12-78 6-76 4-70C2-62-7-64-8-73C-11-79-17-77-19-72C-22-65-31-68-30-77C-38-78-34-88-30-92C-24-106-12-115 0-116Z', '#eba0ae', `stroke="${GIAY}" stroke-width="2.200"`)}</g></g>` }
        let giot = ''
        if (chay > 0) for (const [dx, i, L] of [[-104, 0, 44], [102, 1, 56]]) giot += net(`M${f(dinh[0] + dx)} ${f(dinh[1] + MU[i][1] + 14)}v${f(L * chay)}`, MAU_KEM[i], 18)
        let vung = ''
        if (ta > 4.8) for (const [vx, vy, , ] of VUNG) vung += E(vx, vy + 14, 62 * muot((ta - 4.8) / 0.4), 13, MAU_KEM[VUNG.findIndex((v) => v[0] === vx) + 5] ?? M.hong)
        const toeK = toe(dinh[0], dinh[1] + 30, (ta - 4.74) / 0.45, { n: 11, r: 90, d: 120, w: 18, mau: '#eba0ae' })
        ve(mo(h, vung + non(X, Y, (X - 650) * 0.25) + kemMu + giot + s + toeK))
        const tay = m.tay.P.da
        if (!this.de || this.de.m !== tay) { const g = el(x.truoc, 'g'); el(g, 'use', { href: '#' + tay.id, stroke: 'var(--giay)', 'stroke-width': f(8 / m.s), 'stroke-linejoin': 'round' }); el(g, 'use', { href: '#' + tay.id }); this.de = { g, m: tay, v: el(x.truoc, 'g') } }
        this.de.g.style.display = h > 0.5 ? '' : 'none'; if (h > 0.5) DO_CANH.theo(this.de.g, m, the.muc, ta, this.D)
        // Chót tua quấn ngang thân nón.
        sua1(this.de.v, mo(h, tua([[X - 56, Y + 74], [X - 20, Y + 62], [X + 18, Y + 66], [X + 36, Y + 80]], 1, [18, 11])))
      }
    },
  }

  /* ================= 最: vương miện chọn quả to nhất ================= */
  const DUA = '#5f9150', SOC = '#325c39'
  const VIEN_DUA = outline([[0, -116], [24, -110], [39, -88], [44, -58], [39, -28], [23, -5], [0, 0], [-23, -5], [-39, -28], [-44, -58], [-39, -88], [-24, -110]])
  NHAN_VAT.duadung40 = vat('Quả dưa hấu dáng đứng', 88, 116, VIEN_DUA, { x: 12, y: -62, to: 1.75 }, () => [
    { lop: 'sau', thu: 0, goc: [0, -114], ve: net('M0-113C-2-122 6-127 11-124', '#7a9f4f', 4.6) },
    { lop: 'ao', thu: 0, goc: [0, -58], ve: vach('M-22-106C-34-86-22-74-32-58S-22-30-24-10M22-106C34-86 22-74 32-58S22-30 24-10M0-114Q-5-102 2-94T0-80M0-40Q-5-28 2-20T0-2', SOC, 8) },
  ], { mau: { mau: DUA } })
  const DUA5 = [[68, 1.04], [170, 1.42], [316, 1.95], [516, 2.64], [808, 4.02]], TOI = [0.8, 1.5, 2.2, 2.9, 3.6]
  const vuongMien = () => mien(goc([[-66, 0, 7], [66, 0, 7], [78, -78, 4], [38, -42, 4], [0, -98, 4], [-38, -42, 4], [-78, -78, 4]]), '#f2b632', VN) + [[-78, -80], [0, -100], [78, -80]].map(([a, b]) => cham(a, b, 11, '#f7d66a', VN)).join('') + hop(-66, -22, 66, 2, 6, '#d99a22') + cham(0, -11, 9, M.trang) + cham(-36, -11, 7, M.ngoc) + cham(36, -11, 7, M.ngoc)
  CANH.最 = {
    lon: 1, dat: 892, D: 8,
    vai: Object.fromEntries(DUA5.map(([X, l], i) => ['d' + i, { ai: 'duadung40', x: X, y: 892, lon: l }])),
    dien: ['5.6 d4 nhin ta'],
    dinh(i) { return 892 - 116 * DUA5[i][1] },
    mien(t) {
      const D = [[-110, 560], ...DUA5.map(([X], i) => [X, i < 4 ? this.dinh(i) - 84 : this.dinh(4) + 22])], T = [0.1, ...TOI]
      let i = 0; while (i < 4 && t > T[i + 1]) i++
      const u = kep((t - T[i] - (i ? 0.12 : 0)) / (T[i + 1] - T[i] - (i ? 0.12 : 0))), v = muot(u)
      return [tron(D[i][0], D[i + 1][0], v), tron(D[i][1], D[i + 1][1], v) - (i === 4 ? 140 : 56) * S(v * PI) - (t > 3.6 ? 0 : 5 * S(t * 9)), 12 * S(v * PI)]
    },
    sua(the, ta, vai) {
      const [mx, my] = this.mien(ta)
      DUA5.forEach(([X], i) => {
        const p = the['d' + i], m = vai['d' + i].m, mat = this.dinh(i) + 60 * DUA5[i][1]
        nin(m, p, ta, this.D, 0); p.dat = 1; p.nhinRot = 0
        const dx = mx - X, dy = my - mat, L = Math.hypot(dx, dy) || 1
        if (ta > 0.3) { p.gx = dx / L; p.gy = dy / L * 0.9 }
        if (i < 4) {
          const t = TOI[i], hy = khoang(ta, t - 0.3, t + 0.22, 0.16), xiu = muot((ta - t - 0.3) / 0.22) * (1 - muot((ta - 4.7) / 0.35))
          p.q -= 0.12 * hy; p.dy -= 9 * hy; if (hy > 0.4) p.mat = 'long'
          p.q += 0.15 * xiu + 0.07 * rung(ta, t + 0.42, 16, 6); if (xiu > 0.5) { p.mat = 'buon'; p.gy = 0.5; p.gx *= 0.5 }
          if (ta > 4.9) { const u = len(ta, 4.95 + i * 0.1, 0.35); p.gx = tron(p.gx, 0.95, u); p.gy = tron(p.gy, -0.9, u); p.rot += 7 * u; p.mat = ta > 5.4 ? 'long' : 'cham' }
          p.dy -= 9 * xung(ta, 5.5 + i * 0.12, 5.9 + i * 0.12)
        } else {
          if (ta < 3.55) { if (ta > 0.3) p.gy *= 0.6 } else { const u = len(ta, 3.6, 0.2); p.gx = tron(p.gx, 0, u); p.gy = tron(p.gy, -0.6, u) * (ta < 4.6 ? 1 : 0); p.mat = ta > 3.75 ? 'vui' : 'tron' }
          p.q += 0.1 * rung(ta, 3.6, 18, 5); const uon = len(ta, 4.9, 0.4); p.q -= 0.05 * uon; p.rot -= 4 * uon; if (ta > 5.6) p.gx = tron(0, -0.5, uon)
        }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), M4 = x.vai.d4.m
      const nd = [0, 1].map(() => null)
      const g = el(x.truoc, 'g'), id = maId('d5')
      let to = null
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y, q] = this.mien(ta)
        const [cx, cy] = M4.raSan(the.d4, [0, -112])
        const k = muot((ta - 3.6) / 0.3)
        let tia = ''
        for (let i = 0; i < 9; i++) { const a = PI + ((i + 0.5) / 9) * PI, r0 = 130 + 12 * S(ta * 4 + i * 2), r1 = r0 + 56 * (i % 2 ? 0.6 : 1); tia += `M${f(cx + C(a) * r0)} ${f(cy + S(a) * r0)}L${f(cx + C(a) * r1)} ${f(cy + S(a) * r1)}` }
        sau(mo(h, E(512, 896, 520, 14, '#d9c9a8') + mo(k, net(tia, '#f2b632', 20))))
        ve(mo(h, G(X, Y + 4 * rung(ta, 3.62, 22, 6) * 3, q + (ta > 3.6 ? 0 : 0), 1, vuongMien()) + toe(808, this.dinh(4) + 4, (ta - 3.62) / 0.45, { n: 10, r: 100, d: 90, w: 16, mau: '#f2b632', g0: 160, g1: 380 })))
        const s = nhayDo(3.75, 6.3)(ta)
        if (!this.to || this.to.m !== M4) { const P = el(M4.g, 'path', { d: VIEN_DUA, fill: M.son }); const truoc = M4.mon.filter((o) => o.lop === 'ao' || o.lop === 'than').at(-1); if (truoc) truoc.g.after(P); this.to = { m: M4, P } }
        this.to.P.style.opacity = r2(s); this.to.P.style.display = s > 0.01 ? '' : 'none'
      }
    },
  }

  /* ================= 极: đồng hồ đo đập kịch chốt ================= */
  const R = 100, TAM = -52
  const diem = (a, r) => [r * C((a * PI) / 180), TAM - r * S((a * PI) / 180)]
  const vanh = (a, b, r0, r1) => { const P = [], n = 12; for (let i = 0; i <= n; i++) P.push(diem(tron(a, b, i / n), r1)); for (let i = 0; i <= n; i++) P.push(diem(tron(b, a, i / n), r0)); return 'M' + P.map((p) => p.map(f).join(' ')).join('L') + 'Z' }
  const VIEN_DO = goc([[-108, 4, 6], ...Array.from({ length: 25 }, (_, i) => [...diem(180 - i * 7.5, 108), 2]), [108, 4, 6]])
  const kim = (t) => {
    if (t < 0.5) return 160
    if (t < 1.6) return tron(160, 146, muot((t - 0.5) / 1.1)) + 1.5 * S(t * 5)
    if (t < 2.8) return (t < 2.2 ? tron(146, 112, muot((t - 1.6) / 0.45)) : tron(112, 70, muot((t - 2.2) / 0.45))) + 2 * S(t * 23)
    if (t < 3.7) return tron(70, 30, muot((t - 2.8) / 0.55)) + 4 * S(t * 34)
    if (t < 4.0) return tron(30, 0, ((t - 3.7) / 0.3) ** 2) + (t < 3.85 ? 8 : 0)
    if (t < 4.22) return 1 + 15 * S(((t - 4.0) / 0.22) * PI)
    if (t < 4.36) return 1 + 6 * S(((t - 4.22) / 0.14) * PI)
    return 1 + (t < 6 ? 2.6 * Math.abs(S(t * 41)) : 3 * Math.abs(rung(t, 6, 30, 4)))
  }
  NHAN_VAT.dongho40 = vat('Đồng hồ đo cực độ', 216, 164, VIEN_DO, { x: 40, y: -28, to: 2.9 }, () => [
    { lop: 'ao', thu: 0, goc: [0, TAM], ve: mien(vanh(180, 0, 0, 100), M.kem) + [['#6c9f56', 180, 135], ['#f2c230', 135, 90], ['#e8842f', 90, 45], ['#b8453c', 45, 0]].map(([m, a, b]) => mien(vanh(a, b, 66, 96), m)).join('') + vach([150, 120, 60, 30].map((a) => 'M' + diem(a, 55).map(f).join(' ') + 'L' + diem(a, 62).map(f).join(' ')).join(''), '#6b6258', 2.6) + vach('M-104-52H104', '#2f3d3b', 5) },
    { lop: 'ao', thu: 1, goc: [0, TAM], ve: '', song: (g, t) => {
      const a = kim(t), no = khoang(t, 4.0, 9, 0.02), sang = nhayDo(4.15, 6.0)(t)
      const vet = no > 0 ? vach('M62-60L44-78L50-92L34-108M50-92L66-112M44-78L20-86M-4-148L-14-124L2-112L-10-96M-14-124L-30-116', '#4a4238', 2.4) : ''
      const chot = mien(goc([[72, TAM - 3, 2], [100, TAM - 3, 3], [100, TAM + 8, 3], [72, TAM + 8, 2]]), '#43505a', `stroke="${GIAY}" stroke-width="2"`) + (sang > 0.01 ? mo(sang, mien(vanh(14, 0, 62, 108), M.son, `stroke="${GIAY}" stroke-width="3"`)) : '')
      const [x, y] = diem(a, 88), [bx, by] = diem(a + 90, 5.5), [cx, cy] = diem(a - 90, 5.5), [ox, oy] = [0, 0]
      const kimD = `M${f(bx)} ${f(by)}L${f(x + ox)} ${f(y + oy)}L${f(cx)} ${f(cy)}Z`
      g.innerHTML = vet + chot + mien(kimD, M.muc, `stroke="${GIAY}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`) + cham(0, TAM, 10, M.muc, `stroke="${GIAY}" stroke-width="3"`) + cham(0, TAM, 3.5, M.nghe)
    } },
  ], { mau: { mau: '#48615f' } })
  CANH.极 = {
    lon: 3.4, dat: 842, D: 8,
    vai: { ho: { ai: 'dongho40', x: 512, them: ['mieng -9:0.75 0.2 cuoi 1.7 ngang 2.3 meo 2.9 luon 3.5 hato 4.1 rang 6 meo 8', 'mohoi 2.9 5.9 ban'] } },
    dien: ['1.7 ho mat tron 1.1', '2.8 ho mat hoang 1.2', '4 ho mat chat 2', '6 ho mat xoay 2'],
    sua(the, ta, vai) {
      const p = the.ho; nin(vai.ho.m, p, ta, this.D, 0); p.dat = 1; p.nhinRot = 0
      const [a, b] = diem(kim(ta), 1); if (ta > 0.5 && ta < 4) { p.gx = a * 0.7; p.gy = -0.7 }
      const run = 0.5 * khoang(ta, 1.6, 2.8, 0.2) + 1.6 * khoang(ta, 2.8, 4, 0.15) + 2.2 * khoang(ta, 4.2, 6, 0.1)
      p.dx += run * S(ta * 57); p.dy += run * 0.4 * S(ta * 71)
      p.q += 0.12 * rung(ta, 4.0, 20, 5) + 0.08 * rung(ta, 6.02, 18, 4) - 0.02 * khoang(ta, 2.9, 3.95, 0.3)
      p.rot += 6 * xung(ta, 4.0, 4.3) + (ta > 6 ? 3 * S((ta - 6) * 7) * muot((7.9 - ta) / 0.5) : 0)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.ho.m
      return (ta, the, { hien }) => {
        const h = kep(hien), P = (u, v) => m.raSan(the.ho, [u, v])
        sau(mo(h, E(512, 866, 420, 20, '#d9c9a8')))
        let s = ''
        if (ta > 4.2 && ta < 6.1) for (const sg of [-1, 1]) for (let i = 0; i < 4; i++) { const u = ((ta * 1.8 + i / 4) % 1), [X, Y] = P(sg * 108, -62); s += cham(f(X + sg * (8 + 110 * u)), f(Y - 46 * u + 8 * S(u * 9 + i)), f((12 + 26 * u) * kep((1 - u) / 0.4) * kep((ta - 4.2) * 4) * kep((6.1 - ta) * 4)), M.trang, `stroke="#c9bda4" stroke-width="4"`) }
        // Lò xo và ốc bật tung.
        const bat = ta - 6.02
        if (bat > 0) {
          const k = nay(bat / 0.4), loXo = (gx, gy, ex, ey, n) => { let d = `M${f(gx)} ${f(gy)}`; const L = Math.hypot(ex - gx, ey - gy) || 1, nx = -(ey - gy) / L, ny = (ex - gx) / L; for (let i = 1; i <= n; i++) { const u = (i - 0.5) / n, s1 = (i % 2 ? 1 : -1) * 34; d += `L${f(tron(gx, ex, u) + nx * s1)} ${f(tron(gy, ey, u) + ny * s1)}` } d += `L${f(ex)} ${f(ey)}`; return net(d, GIAY, 24) + net(d, '#66737c', 13) + cham(f(ex), f(ey), 22, '#8d999c', VN) + net(`M${f(ex - 10)} ${f(ey)}h20`, '#43505a', 6) }
          const lac = 26 * rung(ta, 6.1, 14, 1.8)
          const [a0, b0] = P(-52, -130), [a1, b1] = P(46, -138)
          s += loXo(a0, b0, a0 - (100 + lac) * k, b0 - 150 * k - lac * 0.5, 8) + loXo(a1, b1, a1 + (120 - lac) * k, b1 - 120 * k + lac, 7)
          const u = kep(bat / 0.9); if (u < 1) s += G(512 + 330 * u, 360 - 520 * u + 520 * u * u, 500 * u, 1, cham(0, 0, 28, '#d99a22', VN) + cham(0, 0, 9, M.kem) + net('M0-36V36M-36 0H36', '#d99a22', 12))
        }
        const [ix, iy] = P(90, TAM + 0)
        s += toe(ix, iy - 8, (ta - 4.0) / 0.4, { n: 11, r: 34, d: 120, w: 18, mau: '#f2b632', g0: 150, g1: 360 })
        ve(mo(h, s))
      }
    },
  }

  /* ================= 超: xe mui trần vượt xe tải ================= */
  const LX = 2.66, Y1 = 768, Y2 = 944
  CANH.超 = {
    lon: LX, dat: Y1, D: 8.2,
    vai: { tai: { ai: 'xetai', x: 750, y: Y1, lon: 0.97 }, muc: { ai: 'muctinh', x: 236, y: 700, lon: 1.08, them: ['mieng 0 ngang 1.1 meo 1.8 cuoi 2.3 cuoito 4.4 cuoi 4.6 cuoito 8.2'] }, xe: { ai: 'xemui', x: 250, y: Y1, lon: 0.95 } },
    dien: ['0.2 tai nhin phai', '2.6 tai mat tron 3', '5.7 tai mat tron 2.5'],
    /** Chỗ hai xe theo giờ: [x, y bánh, cỡ] */
    cho(t) {
      const xuong = muot((t - 1.75) / 0.55), vot = muot((t - 2.2) / 2.1)
      return { muc: [250 + 8 * S(t * 5) * khoang(t, 0.5, 1.6, 0.3) + 24 * muot((t - 0.5) / 1.1) + 488 * vot, tron(Y1, Y2, xuong), tron(1, 1.06, xuong)], tai: [750 - 460 * muot((t - 2.6) / 2.2), Y1, 1] }
    },
    lan: (t) => t * 760 + 900 * muot((t - 2.2) / 2.1),
    sua(the, ta, vai) {
      const c = this.cho(ta), a = the.xe, b = the.tai, p = the.muc, m = vai.xe.m
      nin(m, a, ta, this.D, 0); nin(vai.tai.m, b, ta, this.D, 0); a.dat = 0; b.dat = 0; a.nhinRot = 0; b.nhinRot = 0
      vai.tai.m.x = c.tai[0]; vai.tai.m.y = c.tai[1]
      m.s0 ??= m.s; m.s = m.s0 * c.muc[2]; m.x = c.muc[0]; m.y = c.muc[1]
      a.dy += 1.2 * S(ta * 17); b.dy += 1.1 * S(ta * 13 + 1)
      a.rot += -3 * xung(ta, 2.2, 3.2) + 4 * xung(ta, 1.75, 2.3)
      a.gx = 0.9; if (ta > 4.5) a.gx = -0.6
      if (ta > 2.6) { b.gx = ta > 3.9 ? 0.95 : 0.3; b.gy = ta > 3.9 ? 0.5 : 0.8 }
      const n = vai.muc.m; n.s0 ??= n.s; n.s = n.s0 * c.muc[2]
      const [X, Y] = m.raSan(a, [-6, -24]); n.x = X; n.y = Y; p.rot += a.rot; p.dat = 0; p.nhinRot *= 0.3
      if (ta < 1.7) { p.gx = 0.9; if (ta > 0.9) p.mat = 'chat'; p.dx += 2.5 * S(ta * 26) * khoang(ta, 0.9, 1.6, 0.1) }
      else if (ta < 4.45) { p.gx = 0.95; if (ta > 2.3) { p.mat = 'vui'; p.rot += 8 * khoang(ta, 2.3, 4.2, 0.3) } }
      else { const u = len(ta, 4.45, 0.3); p.gx = tron(0.9, -1, u); p.rot -= 9 * u; p.mat = ta > 5.6 ? 'vui' : 'cham' }
      // Một tua lái xe, tua kia vẫy ngoái lại.
      tayToi(vai, the, 'muc', 'P', m.raSan(a, [30, -66]), 1, { k: 0.8 })
      const vay = khoang(ta, 4.6, 8.2, 0.3); if (vay > 0) buong(p, 'T', [-58 + 14 * S(ta * 11), -86 + 4 * C(ta * 22)], vay, { dai: 66, k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      const { banh } = DO_CANH.xe
      for (const q of x.vai.tai.m.mon) if (q.lop === 'than' && q.thu === 2) q.song = (g, t) => { const a = this.lan(t) * 0.5; g.innerHTML = banh(-66, -19, 19, a) + banh(66, -19, 19, a) }
      for (const q of x.vai.xe.m.mon) if (q.lop === 'than' && q.thu === 1) q.song = (g, t) => { const a = this.lan(t) * 0.5; g.innerHTML = banh(-54, -18, 18, a) + banh(60, -18, 18, a) }
      return (ta, the, { hien }) => {
        const h = kep(hien), L = this.lan(ta), c = this.cho(ta)
        const vong = (v, n) => ((v % n) + n) % n
        let s = ''
        for (let i = 0; i < 4; i++) { const u = vong(i * 390 - L * 0.4, 1560) - 260, k = 1 + 0.25 * (i % 2); s += G(u, 668, 0, k, hop(-8, -70, 8, 6, 3, '#7d4f28') + mien(outline([[0, -188], [44, -160], [60, -106], [40, -58], [0, -48], [-42, -58], [-58, -108], [-42, -162]]), i % 2 ? '#6f9a56' : '#86ab6c')) }
        s += hop(-20, 662, 1044, 700, 0, '#a5bd8f') + hop(-20, 696, 1044, 1010, 0, '#7d8284') + net('M-20 704H1044M-20 1000H1044', M.trang, 7)
        for (let i = 0; i < 8; i++) { const u = vong(i * 180 - L, 1440) - 200; s += hop(u, 808, u + 96, 824, 6, M.trang) }
        const mt = muot((ta - 2.0) / 2.2)
        s += muiTenTheo('M190 806C300 820 290 978 480 978S800 990 930 966', mt * (1 - muot((ta - 7.8) / 0.3)), { s: 0.95 })
        sau(mo(h, s))
        let o = ''
        // Khói xe tải phả vào mặt mực.
        const k = khoang(ta, 0.4, 1.9, 0.2)
        if (k > 0) { const [ex, ey] = x.vai.tai.m.raSan(the.tai, [-102, -22]); for (let i = 0; i < 5; i++) { const u = (ta * 1.5 + i / 5) % 1; o += cham(f(ex - 10 - 190 * u), f(ey - 70 * u + 9 * S(u * 9 + i)), f((12 + 30 * u) * kep((1 - u) / 0.3) * k), i % 2 ? '#c9c2b4' : '#b5ada0') } }
        const [mx, my] = x.vai.xe.m.raSan(the.xe, [-96, -44])
        o += vetGio(mx - 190, my - 130, 180, 170, ta, khoang(ta, 2.3, 4.6, 0.25), { n: 6, day: 11 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 再: trượt cầu trượt lần nữa ================= */
  const LT = 2.75, XT = 318, YT = 906, MANG = [[-22, -80], [6, -82], [22, -20], [96, -12]]
  const sanT = ([a, b]) => [XT + a * LT, YT + b * LT]
  CANH.再 = {
    lon: LT, dat: YT, D: 8.6,
    vai: { truot: { ai: 'cautruot', x: XT }, be: { ai: 'mucbe', x: sanT([-42, -80])[0], y: sanT([-42, -80])[1], lon: 1.07, them: ['mieng 0 cuoi 0.5 cuoito 1.7 cuoi 4 cuoito 5.3 cuoi 8.6'] }, bo: { x: 866, y: 916, lon: 1.1 } },
    dien: ['0.3 bo nhin trai', '1.7 be nhin phai', '1.9 bo mat vui 0.5', '2.15 bo gat', '2.5 bo gat', '3.1 bo nhin be', '5.6 bo mat chat 1.6', '7.4 bo mat buon 1.2'],
    /** Đường đi của bé: [x, y, độ nghiêng, kiểu dáng] */
    di(t) {
      const dinh = sanT([-40, -80]), mieng = sanT([-20, -80]), cuoi = sanT([96, -12]), ngoi = [604, 908], chan = [sanT([-52, 0])[0] - 20, 912]
      const truot = (a) => {
        if (t < a + 0.25) return [tron(dinh[0], mieng[0], muot((t - a) / 0.25)), dinh[1], 6, 1]
        const u = kep((t - a - 0.25) / 0.7)
        if (u < 1) { const s = u * u * (0.6 + 0.4 * u), q = bez(MANG, s), q2 = bez(MANG, Math.min(1, s + 0.04)), g = (Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180) / PI; const [X, Y] = sanT(q); return [X, Y - 4, g * 0.55 - 6, 2] }
        const v = kep((t - a - 0.95) / 0.3); return [tron(cuoi[0], ngoi[0], v), tron(cuoi[1], ngoi[1], v * v) - 50 * S(v * PI), -8 * (1 - v), v < 1 ? 2 : 3]
      }
      const veLai = (a, d) => {
        const u = kep((t - a) / d)
        if (u < 0.52) { const v = u / 0.52; return [tron(ngoi[0], chan[0], v), tron(ngoi[1], chan[1], v) - 16 * Math.abs(S(v * PI * 4)), -12, 4] }
        const v = (u - 0.52) / 0.48
        if (v < 0.78) { const w = v / 0.78; return [tron(chan[0], dinh[0] - 40, w), tron(chan[1], dinh[1], w) - 10 * Math.abs(S(w * PI * 4)), 8 * S(w * PI * 8), 5] }
        const w = (v - 0.78) / 0.22; return [tron(dinh[0] - 40, dinh[0], w), dinh[1] - 36 * S(w * PI), 0, 5]
      }
      if (t < 0.4) return [dinh[0], dinh[1], 0, 0]
      if (t < 2.6) return truot(0.4)
      if (t < 3.95) return veLai(2.6, 1.25)
      if (t < 5.75) return truot(3.95)
      if (t < 6.55) return veLai(5.75, 0.7)
      return [dinh[0] + 14 * muot((t - 7) / 0.6), dinh[1], 10 * muot((t - 7) / 0.6), 0]
    },
    sua(the, ta, vai) {
      const p = the.be, q = the.bo, c = the.truot, m = vai.be.m
      nin(vai.truot.m, c, ta, this.D, 0); c.dat = 0; c.gx = 0.4
      const [X, Y, g, kieu] = this.di(ta); m.x = X; m.y = Y; p.rot += g; p.nhinRot *= 0.2; p.dat = kieu === 3 ? 1 : 0
      for (const t0 of [1.65, 5.2]) p.q += 0.2 * rung(ta, t0, 18, 5)
      if (kieu === 2) { p.mat = 'vui'; const l = S(ta * 15) * 4; for (const [t, s] of [['T', -1], ['P', 1]]) buong(p, t, [s * 46 + l, -96], 1, { dai: 62 }); p.chan = (i, [a, b]) => [a + 14, b - 2] }
      if (kieu === 3) p.chan = (i, [a, b]) => [a * 1.5, b]
      if (kieu === 4 || kieu === 5) { p.gx = kieu === 4 ? -0.9 : 0.4; const s = S(ta * 26); p.chan = (i, [a, b]) => [a + (i % 2 ? s : -s) * 8, b - Math.max(0, i % 2 ? s : -s) * 9]; for (const [t, z] of [['T', -1], ['P', 1]]) buong(p, t, [z * 42, -44 + s * z * 18], 1, { dai: 48 }) }
      // Giơ một tua: lần nữa!
      const gio = khoang(ta, 1.8, 2.62, 0.2) + khoang(ta, 5.3, 5.78, 0.14)
      if (gio > 0) { buong(p, 'T', [-34, -112], gio, { dai: 76, k: 0.5 }); p.q -= 0.06 * xung(ta, 1.85, 2.2) + 0.06 * xung(ta, 5.35, 5.65); p.mat = 'vui'; p.gx = 0.5 }
      if (ta > 7) { p.gx = 0.8; p.mat = 'vui'; const s = muot((ta - 7) / 0.5); buong(p, 'T', [-46, -34], s, { k: 1 }); buong(p, 'P', [42, -30], s, { tr: 1 }) }
      // Bố ôm trán.
      const om = khoang(ta, 5.55, 7.3, 0.25); if (om > 0) { q.rot += 7 * om; q.dy += 2 * om; anTay(q, 'T') } if (ta > 5.55 && ta < 7.3) q.nhinRot *= 0.2
    },
    dung(x) {
      const sau = lop(x, x.sau), sau2 = lop(x, x.sau), ve = lop(x), bo = x.vai.bo.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        sau(mo(h, mien('M-20 892Q300 878 560 896T1044 890V1044H-20Z', '#a9bd8c')))
        const k = muot((ta - 2.65) / 0.7) * (1 - muot((ta - 5.0) / 0.3))
        const d = `M668 735C640 270 350 130 ${f(sanT([-36, -200])[0] + 40)} ${f(sanT([-36, -196])[1])}`
        sau2(mo(h, k > 0.01 ? duongDut(d, k, { mau: M.son, w: 17, net: 34, ho: 34, chay: ta }) + (k > 0.96 ? G(sanT([-36, -196])[0] + 40, sanT([-36, -196])[1], 112, 1, mien('M30 0L-24-32L-24 32Z', M.son, `stroke="${M.son}" stroke-width="8" stroke-linejoin="round"`)) : '') : ''))
        const om = khoang(ta, 5.55, 7.3, 0.25)
        anHien(bo, 'T', ta <= 5.55 || ta >= 7.3)
        let s = ''
        if (om > 0.02 && ta > 5.55 && ta < 7.3) {
          const P = (a, b) => bo.raSan(the.bo, [a, b])
          const Q = tronD([[-23, -40], [-36, -32], [-42, -24], [-40, -18], [-40, -14]], [[-23, -40], [-50, -54], [-44, -84], [-24, -86], [-2, -78]], om).map(([a, b]) => P(a, b))
          s += tua(Q, 1, [25, 17])
          const [gx, gy] = P(36, -86); s += `<path transform="translate(${f(gx)} ${f(gy + 40 * ((ta * 0.9) % 1))}) scale(${r2(om)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="#7cc0e4" stroke="var(--giay)" stroke-width="4"/>`
        }
        const vel = khoang(ta, 0.65, 1.4, 0.15) + khoang(ta, 4.2, 4.95, 0.15)
        if (vel > 0) { const m = x.vai.be.m; s += vetGio(m.x - 260, m.y - 190, 170, 150, ta, vel, { n: 5 }); }
        for (const t0 of [1.65, 5.2]) s += toe(604, 902, (ta - t0) / 0.4, { n: 7, r: 70, d: 80, w: 14, g0: 160, g1: 380, mau: '#d9c9a8' })
        // Bong bóng "1 lần nữa".
        const b = Math.max(khoang(ta, 1.9, 2.95, 0.2), khoang(ta, 5.35, 6.05, 0.18))
        if (b > 0.02) s += bongThoai(640, 356, 606, 568, b, G(-40, 0, 0, 1.15, net('M36-42A52 52 0 1 0 92 6', M.son, 17) + mien('M66 16L96-20L116 26Z', M.son, `stroke="${M.son}" stroke-width="6" stroke-linejoin="round"`)), { rong: 230, cao: 196, t: ta })
        ve(mo(h, s))
      }
    },
  }

  /* ================= 还: đêm khuya, còn một ô sáng ================= */
  const O_X = [-69, -23, 23, 69], O_Y = [-140, -93, -46], OW = 34, OH = 38, SANG = '#f7d77a', TOI_O = '#2f3a50'
  const CHON = [-23, -93]
  /** Giây tắt của từng ô [hàng][cột]; ô được chọn không tắt. */
  const TAT = [[1.7, 0.8, 3.0, 1.25], [2.45, 99, 1.5, 3.45], [3.25, 2.1, 3.8, 2.8]]
  NHAN_VAT.nhakhuya40 = vat('Khu nhà ban đêm', 208, 196, goc([[-100, 0, 3], [-100, -188, 8], [100, -188, 8], [100, 0, 3]]), { x: 17, y: -173, to: 2.25 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -90], ve: hop(-106, -194, 106, -184, 3, '#6d4a44') + hop(-106, -4, 106, 6, 3, '#6d4a44') + vach('M-100-160H100', '#7a5048', 3) },
    { lop: 'ao', thu: 1, goc: [0, -90], ve: '', song: (g, t) => {
      let s = ''
      O_Y.forEach((y, r) => O_X.forEach((x, c) => {
        const tat = t - TAT[r][c], sang = tat < 0 || (tat < 0.16 && Math.floor(tat * 25) % 2)
        s += hop(x - OW / 2 - 2.5, y - OH / 2 - 2.5, x + OW / 2 + 2.5, y + OH / 2 + 2.5, 3, '#6d4a44') + hop(x - OW / 2, y - OH / 2, x + OW / 2, y + OH / 2, 2, sang ? SANG : TOI_O)
        if (sang && !(r === 1 && c === 1)) { const lc = 1.6 * S(t * 1.6 + r * 2 + c); s += `<g transform="translate(${f(x + lc)} ${y + OH / 2}) scale(.215)">${mien(mantle({ seed: 7 + r * 4 + c }), '#5a4636')}${cham(-13, -52, 6, SANG)}${cham(13, -52, 6, SANG)}</g>` }
        else if (!sang) s += vach(`M${x - 11} ${y - 4}L${x - 2} ${y - 14}`, '#56688a', 2.6)
      }))
      g.innerHTML = s + O_Y.map((y) => vach(O_X.map((x) => `M${x - OW / 2 - 4} ${y + OH / 2 + 2.5}H${x + OW / 2 + 4}`).join(''), '#c9a890', 3)).join('')
    } },
  ], { mau: { mau: '#9a6a5c' } })
  CANH.还 = {
    lon: 4, dat: 950, D: 8.8,
    vai: { nha: { ai: 'nhakhuya40', x: 512 }, muc: { ai: 'muctinh', x: 512 + CHON[0] * 4, y: 950 + (CHON[1] + 11) * 4, lon: 0.235, them: ['aomau cham'] } },
    dien: ['0.3 nha mat ngu 0.01'],
    /** Ống kính: 1 là xa (cả khu nhà), K là phóng vào ô còn sáng. */
    may(t) {
      const K = 4.7, v = muot((t - 4.0) / 1.05) * (1 - muot((t - 7.7) / 0.7)), k = Math.pow(K, v), s = 4 * k
      const sx = tron(512 + CHON[0] * 4, 512, v), sy = tron(950 + CHON[1] * 4, 540, v)
      return { v, k, s, X: sx - CHON[0] * s, Y: sy - CHON[1] * s }
    },
    sua(the, ta, vai) {
      const c = this.may(ta), a = the.nha, p = the.muc, n = vai.nha.m, m = vai.muc.m
      nin(n, a, ta, this.D, 0); a.q = 0; a.dat = 0; a.nhinRot = 0
      n.s0 ??= n.s; m.s0 ??= m.s; n.s = n.s0 * c.k; m.s = m.s0 * c.k; n.x = c.X; n.y = c.Y
      m.x = c.X + CHON[0] * c.s; m.y = c.Y + (CHON[1] + 11.5) * c.s; p.dat = 0; p.nhinRot *= 0.3
      // Mắt toà nhà lim dim dần, rồi liếc ô còn sáng.
      const buon = muot((ta - 0.6) / 3); a.gy = 0.3 * buon; if (ta > 1 && ta < 3.9) a.mat = 'lo'; if (ta >= 3.9) { a.mat = 'cham'; a.gx = -0.5; a.gy = 0.9 } if (ta > 7.9) a.mat = 'vui'
      // Mực học bài: đọc, lật trang, uống nước, viết tiếp.
      const viet = khoang(ta, 4.2, 5.35, 0.15) + khoang(ta, 7.0, 8.8, 0.15), lat = khoang(ta, 5.35, 6.0, 0.15), uong = khoang(ta, 6.0, 7.05, 0.2)
      p.gy = 0.5 * (1 - uong); p.gx = 0.35 * S(ta * 2.6) * (1 - uong); p.rot += 2 * S(ta * 4) * viet - 7 * uong
      if (uong > 0.6) p.mat = 'vui'
      anTay(p, 'T'); anTay(p, 'P')
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), muc = x.vai.muc.m
      const SAO = [[80, 90, 7], [210, 52, 5], [330, 110, 6], [640, 60, 7], [720, 140, 5], [960, 250, 6], [50, 300, 5], [975, 80, 5]]
      return (ta, the, { hien }) => {
        const h = kep(hien), c = this.may(ta), [wx, wy] = CHON
        let s = hop(-20, -20, 1044, 1044, 0, '#54708f')
        s += SAO.map(([a, b, r], i) => cham(a, b, f(r * (0.8 + 0.3 * S(ta * 2.2 + i * 2))), '#f7e2a4')).join('')
        const tx = 872 + 34 * muot((ta - 1) / 7.5), ty = 96 - 14 * muot((ta - 1) / 7.5)
        s += mien(`M${f(tx)} ${f(ty - 62)}A62 62 0 1 0 ${f(tx + 52)} ${f(ty + 34)}A48 48 0 0 1 ${f(tx)} ${f(ty - 62)}Z`, '#f7e2a4')
        s += hop(-20, 946, 1044, 1044, 0, '#3d4f68')
        sau(mo(h, s))
        const [a, b] = [muc.x, muc.y]
        // Bàn, đèn, chồng sách, quyển vở: tính theo đơn vị của ô cửa.
        let o = `<g transform="translate(${f(c.X)} ${f(c.Y)}) scale(${r2(c.s)})">`
        const Y0 = wy + 9.5, viet = khoang(ta, 4.2, 5.35, 0.15) + khoang(ta, 7.0, 8.8, 0.15), lat = kep((ta - 5.45) / 0.55), uong = khoang(ta, 6.0, 7.05, 0.2)
        o += hop(wx - 17, Y0, wx + 17, wy + 19, 0.6, '#a8703c') + hop(wx - 17, Y0, wx + 17, Y0 + 2.4, 0.4, '#7d4f28')
        o += [['#5b8a4c', 0], ['#c93a2e', 1], ['#2f5784', 2]].map(([m, i]) => hop(wx - 16.4 + i * 0.5, Y0 - 2.4 * (i + 1), wx - 9 - (i % 2), Y0 - 2.4 * i, 0.5, m)).join('')
        o += vach(`M${wx + 14} ${Y0}L${wx + 15.4} ${Y0 - 9}L${wx + 11.6} ${Y0 - 14}`, '#43505a', 1.1) + mien(`M${wx + 13.4} ${Y0 - 17}L${wx + 8.2} ${Y0 - 13.8}Q${wx + 8.8} ${Y0 - 9.6} ${wx + 13.8} ${Y0 - 11.4}Z`, '#d0703a') + E(wx + 12.6, Y0, 3, 0.9, '#43505a')
        o += mien(`M${wx - 8} ${Y0 - 3.4}Q${wx - 4} ${Y0 - 4.6} ${wx} ${Y0 - 3}Q${wx + 4} ${Y0 - 4.6} ${wx + 8} ${Y0 - 3.4}L${wx + 9} ${Y0 + 0.8}Q${wx + 4} ${Y0 - 0.4} ${wx} ${Y0 + 1}Q${wx - 4} ${Y0 - 0.4} ${wx - 9} ${Y0 + 0.8}Z`, M.trang) + vach(`M${wx} ${Y0 - 3}V${Y0 + 0.8}M${wx - 6.5} ${Y0 - 2}h4.5M${wx - 6.8} ${Y0 - 0.8}h4.5M${wx + 2} ${Y0 - 2}h4.5M${wx + 2.2} ${Y0 - 0.8}h${viet > 0.5 ? f(1 + 4 * ((ta * 1.4) % 1)) : 4.5}`, '#8f8a80', 0.45)
        if (lat > 0 && lat < 1) { const g = Math.cos(lat * PI); o += mien(`M${wx} ${Y0 - 3}Q${f(wx + 4 * g)} ${f(Y0 - 4.6 - 2 * S(lat * PI))} ${f(wx + 8.4 * g)} ${f(Y0 - 3.4 - 1.6 * S(lat * PI))}L${f(wx + 9 * g)} ${f(Y0 + 0.6 - 1.6 * S(lat * PI))}Q${f(wx + 4 * g)} ${f(Y0 - 0.4 - 1.6 * S(lat * PI))} ${wx} ${Y0 + 1}Z`, '#f4ecda', `stroke="#8f8a80" stroke-width=".35"`) }
        o += '</g>'
        // Hai tua của mực, vẽ đè lên mặt bàn.
        const san = (u, v) => [c.X + u * c.s, c.Y + v * c.s], w = c.s
        const vai = (i) => muc.raSan(the.muc, [i * 21, -30])
        const lien = (i, mid, end) => tua([vai(i), san(...mid), san(...end)], 1, [w * 1.35, w * 0.95], 'var(--muc)', w * 0.8)
        const lx = lat > 0 && lat < 1 ? Math.cos(lat * PI) : 1
        const tayP = uong > 0.02 ? null : lat > 0 && lat < 1 ? [wx + 3 + 5 * Math.max(0, lx), Y0 - 3 - 1.6 * S(lat * PI)] : [wx + 3 + (viet > 0.5 ? 2.2 * S(ta * 13) : 0), Y0 - 1.6 + (viet > 0.5 ? 0.5 * S(ta * 26) : 0)]
        o += lien(-1, [wx - 9.5, Y0 - 3.8], [wx - 6.4, Y0 - 0.8])
        // Cốc nước: đứng trên bàn, được nâng lên uống.
        const cx = tron(wx + 9.6, wx + 6, uong), cy = tron(Y0 - 0.2, wy + 7.4, uong)
        o += `<g transform="translate(${f(san(cx, cy)[0])} ${f(san(cx, cy)[1])}) rotate(${f(-38 * muot((uong - 0.6) / 0.4))}) scale(${r2(c.s)})">${mien(goc([[-2.6, -5.6, 0.6], [2.6, -5.6, 0.6], [2, 0, 0.8], [-2, 0, 0.8]]), '#e8f4f7', `stroke="#43505a" stroke-width=".45"`)}${mien(goc([[-2.2, -3.8, 0.2], [2.2, -3.8, 0.2], [1.8, -0.5, 0.5], [-1.8, -0.5, 0.5]]), '#5b9fd0')}</g>`
        if (uong > 0.02) o += lien(1, [wx + 12, wy + 7], [cx + 2.2, cy - 2])
        else { o += lien(1, [wx + 8.5, Y0 - 5], tayP); if (viet > 0.5) { const [px, py] = san(...tayP); o += net(`M${f(px)} ${f(py)}l${f(2.6 * c.s)} ${f(-4.6 * c.s)}`, '#c93a2e', f(c.s * 1.1)) } }
        // Khung cửa đè lên mép.
        const [x0, y0] = san(wx - OW / 2, wy - OH / 2), [x1, y1] = san(wx + OW / 2, wy + OH / 2)
        o += `<path d="M${f(x0)} ${f(y0)}H${f(x1)}V${f(y1)}H${f(x0)}Z" fill="none" stroke="#6d4a44" stroke-width="${f(2.6 * c.s)}"/>` + hop(x0 - 4 * c.s, y1 + 0.2 * c.s, x1 + 4 * c.s, y1 + 3.6 * c.s, c.s, '#c9a890')
        ve(mo(h * muot((ta - 0.1) / 0.3), o))
      }
    },
  }

  /* ################################ MẺ 2: 就 刚 忽 突 正 悄 渐 暂 在 ################################ */
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const giot = (x, y, k, m = '#7cc0e4') => (k <= 0.01 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="var(--giay)" stroke-width="3"/>`)

  /* ================= 就: vỗ một cái, đèn sáng ngay ================= */
  const VO = [0.9, 2.2, 3.4, 4.4, 4.8, 5.2], HUT = [6.15, 6.7, 7.25]
  const denBat = (t) => VO.filter((a) => t >= a).length % 2
  /** Đèn sáng: theo công tắc, cộng những cái chớp hụt khi mực vờ vỗ. */
  const denSang = (t) => Math.max(denBat(t), ...HUT.map((a) => (t > a && t < a + 0.09 ? 0.6 : 0)))
  /** Khoảng hở giữa hai chót tua (nửa bề ngang, đơn vị của mực). */
  const hoTua = (t) => {
    let g = 30
    for (const a of VO) { const u = t < a ? muot((t - a + 0.14) / 0.14) : 1 - muot((t - a - 0.13) / 0.16); g = Math.min(g, tron(30, 3, u)) }
    for (const a of HUT) { const u = t < a ? muot((t - a + 0.2) / 0.2) : 1 - muot((t - a - 0.12) / 0.25); g = Math.min(g, tron(30, 15, u)) }
    return g
  }
  NHAN_VAT.dentran40 = { ...NHAN_VAT.dentran, ten: 'Đèn trần vỗ tay', mon: () => { const l = NHAN_VAT.dentran.mon(); l[0] = { lop: 'sau', thu: 0, goc: [0, -60], ve: vach('M0-56V-420', '#4a2d1c', 3.4) }; l[1] = { lop: 'sau', thu: 1, goc: [0, 0], ve: '', song: (g, t) => { g.innerHTML = cham(0, 9, 28, denSang(t) > 0.5 ? '#ffe27a' : '#8d8a84') } }; return l } }
  /** Tua giơ lên để vỗ hay đang buông. */
  const gioTua = (t) => Math.max(...[...VO, ...HUT].map((a) => muot((t - a + 0.45) / 0.3) * (1 - muot((t - a - 0.3) / 0.3))))
  CANH.就 = {
    lon: 4.7, dat: 962, D: 8,
    vai: { muc: { ai: 'muctinh', x: 348, them: ['mieng 0 cuoi 0.95 cuoito 2.2 cuoi 3.45 cuoito 6 cuoi 8'] }, den: { ai: 'dentran40', x: 772, y: 470, lon: 0.56 } },
    dien: ['1.3 den mat vui 0.8', '2.25 den mat tron 0.5', '3.5 den mat vui 0.8', '5.3 den mat tron 0.6', '6.3 den mat gian 1.7'],
    sua(the, ta, vai) {
      const p = the.muc, d = the.den; anTay(p, 'T'); anTay(p, 'P'); nin(vai.den.m, d, ta, this.D, 0); d.dat = 0; d.nhinRot = 0; d.gx = -0.8; d.gy = 0.6
      d.rot += 3 * S(ta * 1.7)
      for (const a of VO) { p.q += 0.09 * rung(ta, a, 22, 7); d.q += 0.1 * rung(ta, a, 18, 6); p.dy -= 9 * xung(ta, a - 0.2, a + 0.05) }
      p.gx = 0.8; p.gy = -0.5; p.nhinRot = 0
      if (ta > 5.6) { const u = len(ta, 5.7, 0.3); p.gx = tron(0.8, 0.9, u); p.gy = tron(-0.5, 0, u); p.mat = ta > 6 ? 'vui' : p.mat; p.rot += 5 * u * S((ta - 5.9) * 5.6) * 0.5 }
      for (const a of VO) if (ta > a - 0.04 && ta < a + 0.22) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sg = denSang(ta), p = the.muc
        const nen = sg > 0.99 ? '#f7dfa2' : sg > 0.1 ? '#cdb892' : '#908b9c'
        let s = hop(-20, -20, 1044, 1044, 0, nen) + hop(-20, 952, 1044, 1044, 0, sg > 0.99 ? '#d9b877' : '#716c7e')
        if (sg > 0.5) { s += mien('M690 440L560 952H984L854 440Z', '#fdeeba') + E(772, 956, 214, 20, '#ffe9a0'); let tia = ''; for (let i = 0; i < 9; i++) { const a = rad(-10 + i * 25); tia += `M${f(772 + C(a) * 196)} ${f(430 + S(a) * 150)}L${f(772 + C(a) * 240)} ${f(430 + S(a) * 196)}` } s += net(tia, '#f2b632', 15) }
        sau(mo(h, s))
        const u = gioTua(ta), g = hoTua(ta), dong = (30 - g) / 27
        let o = ''
        for (const i of [-1, 1]) {
          const nghi = [[22, -36], [34, -38], [42, -31], [44, -22], [42, -13]], san = [[22, -37], [38, -50], [48, -74], [55, -100], [58, -124]], vo = [[22, -37], [43, -58], [43, -98], [25, -126], [5, -139]]
          o += tua(tronD(nghi, tronD(san, vo, dong), u).map(([a, b]) => m.raSan(p, [i * a, b])), 1, [27, 20])
        }
        const [cx, cy] = m.raSan(p, [0, -137])
        for (const a of VO) {
          o += toe(cx, cy, (ta - a) / 0.3, { n: 8, r: 46, d: 70, w: 15 })
          if (ta >= a && ta < a + 0.3) o += net(`M${f(cx + 92)} ${f(cy + 4)}L${f(652)} ${f(352)}`, M.son, 17).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-dasharray="34 30"')
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 刚: xe vừa mới rời trạm ================= */
  const TRAM = 540
  const xeO = (t) => moc(t, [[0, TRAM], [1.0, TRAM], [1.75, 860], [2.5, 985], [3.4, 1070], [5.0, 1090], [6.3, 1520]])
  CANH.刚 = {
    lon: 4, dat: 970, D: 8.4,
    vai: { tram: { ai: 'bientram', x: 92, y: 905, lon: 0.5 }, xe: { ai: 'xebuyt', x: TRAM, y: 932, lon: 0.8 }, muc: { ai: 'muctinh', x: -150, rieng: 1, them: ['mieng 0 hato 1.4 meo 2.5 hau 4.2 meo 5.4 ngang 8.4 0', 'mohoi 1.5 4.4'] } },
    dien: ['3.3 xe mat tron 1.6', '5.95 muc mat buon 1.2'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, a = the.xe, X = xeO(ta)
      nin(vai.tram.m, the.tram, ta, this.D, 0); nin(vai.xe.m, a, ta, this.D, 0); vai.xe.m.x = X; a.dat = 0; a.nhinRot = 0; a.dy += 1.6 * S(ta * 23) * khoang(ta, 0.7, 5.4, 0.2)
      a.rot += -3 * xung(ta, 1.0, 1.5); a.gx = ta > 3.3 ? -1.1 : 0.9
      p.hien = ta < 1.28 ? 0 : 1 - muot((ta - 8.15) / 0.2); p.dat = 1
      const x = moc(ta, [[1.3, -110], [2.45, 392]]), chay = khoang(ta, 1.28, 2.4, 0.1)
      datChan(vai, the, 'muc', x, 970, x + 300, chay, 36); p.nhinRot *= 0.2
      if (ta < 2.45) { p.rot += 14 * chay; p.dy -= 10 * Math.abs(S(ta * 13)) * chay; p.gx = 0.95; p.mat = 'tron'; buong(p, 'P', [66, -74 + 6 * S(ta * 17)], 1, { dai: 60, k: 0.35 }); buong(p, 'T', [-24 - 22 * S(ta * 13), -18], chay, { dai: 46 }) }
      // Ho ba tiếng.
      let ho = 0; for (const t0 of [2.7, 3.25, 3.8]) ho += rung(ta, t0, 19, 6)
      p.q += 0.16 * ho; p.rot += 6 * ho
      if (ta >= 2.45 && ta < 4.4) { p.gx = 0.95; p.mat = 'tron'; for (const t0 of [2.7, 3.25, 3.8]) if (ta > t0 && ta < t0 + 0.3) p.mat = 'chat' }
      else if (ta >= 4.4 && ta < 5.4) p.gx = 0.9
      // Ngồi bệt, giơ đồng hồ tay lên xem.
      const ngoi = muot((ta - 5.4) / 0.35)
      if (ngoi > 0) { p.q += 0.14 * ngoi + 0.1 * rung(ta, 5.75, 18, 6); p.chan = (i, [c, d]) => [c * (1 + 0.8 * ngoi), d + (Math.abs(i - 2) < 2 ? 4 : 0) * ngoi] }
      const xem = muot((ta - 6.1) / 0.35)
      if (xem > 0) { buong(p, 'T', [-52, -66], xem, { dai: 56, k: 0.6, tr: 1 }); buong(p, 'P', [44, -10], xem, { k: 1 }); p.gx = tron(0.5, -0.95, xem); p.gy = tron(0, -0.1, xem); p.rot += -5 * xem; if (ta > 7.4) { const u = len(ta, 7.4, 0.25); p.gx = tron(-0.95, 0.95, u); p.mat = 'buon' } }
      else buong(p, 'T', [-44, -10], ngoi, { k: 1 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), X0 = x.vai.xe.m
      const { dat } = DO_CANH.xe
      const khoi = (X, Y, r, a) => mo(a, mien(`M${X - r * 1.3} ${Y + r * 0.5}C${X - r * 1.8} ${Y - r * 0.3} ${X - r} ${Y - r * 0.9} ${X - r * 0.45} ${Y - r * 0.55}C${X - r * 0.3} ${Y - r * 1.35} ${X + r * 0.75} ${Y - r * 1.3} ${X + r * 0.75} ${Y - r * 0.45}C${X + r * 1.6} ${Y - r * 0.7} ${X + r * 1.9} ${Y + r * 0.45} ${X + r * 1.1} ${Y + r * 0.6}C${X + r * 0.4} ${Y + r * 0.95} ${X - r * 0.7} ${Y + r * 0.9} ${X - r * 1.3} ${Y + r * 0.5}Z`, '#c4bcae', `stroke="${GIAY}" stroke-width="7"`))
      return (ta, the, { hien }) => {
        const h = kep(hien), X = xeO(ta)
        dat(X0, { lan: ((X - TRAM) / 46) * 57.3, cua: 0, gx: ta > 3.3 ? -1 : 0.5 })
        let s = ''
        for (const [a, w, b] of [[-30, 170, 420], [150, 200, 300], [362, 160, 480], [534, 190, 360], [736, 150, 450], [898, 160, 330]]) { s += hop(a, b, a + w, 880, 10, '#d9ccb4'); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) s += hop(a + 26 + i * (w / 2 - 12), b + 32 + j * 80, a + 26 + i * (w / 2 - 12) + 38, b + 78 + j * 80, 6, '#e9e1cd') }
        s += hop(-20, 884, 1044, 1044, 0, '#7d8284') + hop(-20, 872, 1044, 896, 0, '#b9b3a6') + net('M-20 1016h120m70 0h120m70 0h120m70 0h120m70 0h120m70 0h120', M.trang, 10)
        // Vệt bánh từ chỗ đỗ, nét đứt đỏ.
        const v = kep((X - TRAM) / 420)
        if (v > 0.02) s += mo(1 - muot((ta - 7.6) / 0.5), duongDut('M316 946H1040', v, { mau: M.son, w: 14, net: 34, ho: 30 }) + duongDut('M316 988H1040', v, { mau: M.son, w: 14, net: 34, ho: 30 }))
        const tan = 1 - muot((ta - 5.4) / 1.1)
        const K = [[230, 796, 74, 1.0], [392, 640, 60, 1.16], [570, 806, 68, 1.32]]
        for (const [a, b, r, t0] of K) { const z = nay((ta - t0) / 0.35), w = muot((ta - 5.4) / 1.1); s += z > 0.01 ? khoi(a, b - 60 * w, r * z * (1 + 0.12 * len(ta, t0, 3) + 0.04 * S(ta * 3 + a)), tan) : '' }
        sau(mo(h, s))
        let o = ''
        for (const [a, b, r, t0] of [[216, 940, 46, 1.9], [590, 948, 50, 2.1]]) { const z = nay((ta - t0) / 0.35), w = muot((ta - 5.4) / 1.1); if (z > 0.01) o += khoi(a + 12 * S(ta * 2 + a) + (a > 400 ? 60 : -60) * w, b - 20 * w, r * z, tan) }
        const [mx, my] = x.vai.muc.m.raSan(the.muc, [30, -40])
        for (const t0 of [2.7, 3.25, 3.8]) { const u = (ta - t0) / 0.45; if (u > 0 && u < 1) for (let i = 0; i < 3; i++) o += cham(f(mx + 30 + 90 * u), f(my + (i - 1) * 34 * u), f(17 * (1 - u * 0.7)), M.trang, `stroke="#a89f90" stroke-width="4"`) }
        if (ta > 1.05 && ta < 2.2) o += vetGio(X - 470, 640, 170, 200, ta, khoang(ta, 1.05, 2.2, 0.2), { n: 5, day: 12 })
        const dh = muot((ta - 6.1) / 0.35)
        if (dh > 0.02) { const [a, b] = x.vai.muc.m.raSan(the.muc, [-52, -66]); o += G(a, b, -14, nay((ta - 6.15) / 0.3), hop(-20, -58, 20, 58, 10, '#8a4f22') + cham(0, 0, 42, M.trang, `stroke="#f2b632" stroke-width="11"`) + net('M0 0V-26M0 0L18 8', M.muc, 8) + cham(0, 0, 5, M.son)) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 忽: trời đang nắng bỗng mây ập tới ================= */
  const MUA_X = [[0, 1420], [2.55, 1420], [3.0, 470], [4.4, 470], [4.75, 470], [5.1, 306], [5.5, 306], [5.85, 642], [6.25, 642], [6.75, 470], [7.0, 1430]]
  const MUC_X = [[0, 470], [4.4, 470], [4.75, 308], [5.2, 308], [5.55, 642], [6.3, 642], [6.8, 512]]
  CANH.忽 = {
    lon: 4.2, dat: 928, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 470, them: ['mieng 0.6 hau 2.95 0 3.1 ngang 4.4 meo 6.4 ngang 7.4 meo 8.6 0'] }, may: { ai: 'mayden', x: 1420, y: 390, lon: 0.43, rieng: 1 } },
    dien: ['3.0 may mat gian 3.2', '6.3 may mat vui 1'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, a = the.may, A = vai.may.m
      nin(A, a, ta, this.D, 0); a.hien = ta > 2.55 && ta < 7.1 ? 1 : 0; a.dat = 0; a.nhinRot = 0; A.x = moc(ta, MUA_X)
      const phanh = rung(ta, 3.0, 17, 5); a.rot += -16 * khoang(ta, 2.6, 3.0, 0.1) + 14 * phanh; a.q += 0.16 * phanh; a.gy = 0.8; a.gx = 0.1; a.dy += 3 * S(ta * 2.4) * len(ta, 3.4, 0.5)
      // Dạo bước tại chỗ, huýt sáo.
      const di = khoang(ta, 0.25, 2.72, 0.2), x = moc(ta, MUC_X), nhich = xung(ta, 4.4, 4.75) + xung(ta, 5.2, 5.55) + xung(ta, 6.3, 6.8)
      datChan(vai, the, 'muc', x, 928, ta < 2.75 ? ta * 230 : x, Math.max(di, kep(nhich * 3)), 34); p.nhinRot *= 0.3
      if (di > 0) { p.dy -= 7 * Math.abs(S(ta * 7.4)) * di; p.rot += 4 * S(ta * 3.7) * di; p.gx = tron(p.gx, 0.7, di); buong(p, 'T', [-46 - 8 * S(ta * 7.4), -26 + 8 * S(ta * 7.4)], di); buong(p, 'P', [46 - 8 * S(ta * 7.4), -26 - 8 * S(ta * 7.4)], di); if (ta < 2.6) p.mat = 'vui' }
      // Đứng hình rồi ướt sũng.
      const uot = len(ta, 3.05, 0.25)
      if (uot > 0) { p.mat = ta < 4.45 ? 'tron' : 'cham'; p.q += 0.08 * uot + 0.14 * rung(ta, 3.02, 20, 5); buong(p, 'T', [-30, -10], uot, { k: 0.6 }); buong(p, 'P', [30, -10], uot, { k: 0.6 }) }
      if (ta > 3.0 && ta < 4.4) { p.gx = 0; p.gy = ta > 3.6 ? -1 : 0 }
      if (ta >= 4.4 && ta < 6.3) { p.gy = -1; p.gx = 0 }
      if (ta >= 6.3) { p.gx *= 0.2; p.gy = 0; if (ta > 7.2) p.nham = Math.max(xung(ta, 7.3, 7.52), xung(ta, 7.68, 7.9), xung(ta, 8.06, 8.28)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), M0 = x.vai.muc.m, A = x.vai.may.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = hop(-20, -20, 1044, 1044, 0, '#a9d0e4')
        // Mặt trời cười, không đổi: chỉ riêng chỗ mực là mưa.
        let tia = ''; for (let i = 0; i < 10; i++) { const a = rad(i * 36 + ta * 9); tia += `M${f(148 + C(a) * 104)} ${f(150 + S(a) * 104)}L${f(148 + C(a) * 138)} ${f(150 + S(a) * 138)}` }
        s += net(tia, '#f2b632', 22) + cham(148, 150, 84, '#f2b632') + net('M112 140q14-18 28 0M156 140q14-18 28 0M122 176q26 22 52 0', M.muc, 9)
        s += mien('M-20 868Q260 846 520 866T1044 856V1044H-20Z', '#a5bd8f')
        const cuon = ta < 2.75 ? ta * 230 : 2.75 * 230
        let co = ''; for (let i = 0; i < 7; i++) { const X = (((i * 173 - cuon) % 1211) + 1211) % 1211 - 90, Y = 966 + (i % 3) * 22; co += `M${f(X)} ${Y}l-14-30m14 30l2-40m-2 40l17-27` }
        s += net(co, '#5d7a4c', 10)
        sau(mo(h, s))
        let o = ''
        // Nốt nhạc khi huýt sáo.
        for (let i = 0; i < 4; i++) { const t0 = 0.6 + i * 0.5, u = (ta - t0) / 1.0; if (u > 0 && u < 1 && ta < 2.9) { const [a, b] = [590 + 130 * u + 40 * (i % 2), 650 - 200 * u + 20 * S(u * 8)]; o += `<g transform="translate(${f(a)} ${f(b)}) rotate(${f(10 * S(u * 6))}) scale(${r2(nay(u * 4) * kep((1 - u) * 4))})">${net('M14 4V-46Q22-32 38-28', M.muc, 10) + E(0, 6, 18, 14, M.muc, 'transform="rotate(-20)"')}</g>` } }
        // Cột mưa đúng một chỗ.
        const mua = khoang(ta, 3.0, 6.95, 0.14), mx = A.x
        if (mua > 0.02) {
          let d = ''
          for (let i = 0; i < 26; i++) { const c = (i * 0.618) % 1, u = (ta * 1.7 + i * 0.271) % 1, X = mx - 150 + 300 * c, Y = 390 + 520 * u; const [hx, hy] = M0.raSan(the.muc, [0, -112]), dau = Math.abs(X - hx) < 112 ? hy + Math.abs(X - hx) * 0.8 : 920; if (Y < dau - 30) d += `M${f(X)} ${f(Y)}l-4 ${f(44 * mua)}` }
          o += net(d, '#3f7fb4', 12)
          for (let i = 0; i < 6; i++) { const u = (ta * 3.1 + i / 6) % 1, sg = i % 2 ? 1 : -1; const [hx, hy] = M0.raSan(the.muc, [sg * (10 + i * 4), -106 + i * 7]); o += cham(f(hx + sg * 46 * u), f(hy - 40 * u + 60 * u * u), f(10 * (1 - u) * mua), '#3f7fb4') }
        }
        const uot = len(ta, 3.3, 0.6)
        if (uot > 0.02) {
          o += mo(uot, E(x.vai.muc.m.x, 936, 150 * uot, 17, '#5b9fd0'))
          for (const [a, b, i] of [[-30, -80, 0], [31, -66, 1], [-37, -44, 2], [38, -36, 3], [6, -110, 4], [-18, -26, 5]]) { const u = (ta * 0.9 + i * 0.37) % 1, [X, Y] = M0.raSan(the.muc, [a, b + 16 * u]); o += giot(X, Y, uot * kep(u * 5) * kep((1 - u) * 5) * 0.95) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 突: nắp cống bật tung, chuột chũi trồi lên ================= */
  const NAU = '#9a6b45', NAU_DAM = '#6f4a30'
  const VIEN_CHUOT = outline([[0, -138], [30, -132], [48, -108], [54, -66], [56, -24], [52, 30, 0.4], [-52, 30, 0.4], [-56, -24], [-54, -66], [-48, -108], [-30, -132]])
  NHAN_VAT.chuotchui40 = vat('Chuột chũi đội mũ thợ mỏ', 112, 140, VIEN_CHUOT, { x: 19, y: -92, to: 2.4 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -30], ve: E(0, -18, 36, 44, '#cda67e') },
    { lop: 'ao', thu: 1, goc: [0, -60], ve: E(0, -62, 27, 19, '#e9cdaa') + E(0, -72, 13, 9.5, M.hong) + cham(-4, -74, 3, M.trang) + vach('M-6-55Q0-50 6-55', NAU_DAM, 2.6) + hop(-8, -52, 0, -40, 2, M.trang) + hop(1, -52, 9, -40, 2, M.trang) + vach('M-20-66L-52-72M-20-58L-52-54M20-66L52-72M20-58L52-54', M.trang, 2.4) },
    { lop: 'truoc', thu: 0, goc: [0, -116], ve: mien(goc([[-46, -114, 6], [-40, -144, 18], [0, -156, 22], [40, -144, 18], [46, -114, 6]]), '#f2b632', VN) + hop(-54, -120, 54, -108, 5, '#d99a22') + cham(0, -132, 14, '#fff3c4', `stroke="#a8703c" stroke-width="4"`) },
  ], { mau: { mau: NAU } })
  const HO = { x: 668, y: 884 }
  CANH.突 = {
    lon: 3.7, dat: 892, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 190, them: ['mieng 0.5 cuoi 2.75 hato 4.6 meo 6.6 hau 8.6 0'] }, chuot: { ai: 'chuotchui40', x: HO.x, y: 1120, lon: 0.64, rieng: 1 } },
    dien: ['4.0 chuot nhin trai', '4.4 chuot nhin phai', '4.75 chuot nhin trai', '4.85 chuot mat vui 0.6'],
    /** Chuột cao lên khỏi miệng cống: 0 nằm dưới, 1 trồi hết. */
    len(t) { return t < 2.8 ? 0 : t < 5.4 ? nay((t - 2.8) / 0.25) : 1 - muot((t - 5.4) / 0.3) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.chuot, C0 = vai.chuot.m, u = this.len(ta)
      nin(C0, c, ta, this.D, 0); c.hien = u > 0.02 ? 1 : 0; c.dat = 0; c.nhinRot = 0; C0.x = HO.x; C0.y = HO.y + 420 * (1 - u)
      c.q += -0.16 * xung(ta, 2.8, 3.05) + 0.1 * rung(ta, 3.05, 20, 6); c.rot += 4 * S((ta - 3.9) * 6) * khoang(ta, 3.9, 5.3, 0.3)
      if (ta > 2.8 && ta < 3.9) { c.gx = -0.9; c.gy = 0.2 }
      // Mực đi thong thả tới (đứng sẵn trong khung để chữ chảy đúng chỗ).
      const x = moc(ta, [[0.3, 190], [2.25, 384]]), di = khoang(ta, 0.3, 2.25, 0.2)
      const nga = muot((ta - 2.82) / 0.32), day = muot((ta - 6.2) / 0.6), k = nga * (1 - day)
      datChan(vai, the, 'muc', tron(x, 270, k), 892, x - 200, di, 30); p.nhinRot *= 0.3
      if (ta < 2.3) { p.dy -= 5 * Math.abs(S(ta * 6.4)) * di; p.rot += 3 * S(ta * 3.2) * di; p.gx = 0.5; p.mat = 'vui'; buong(p, 'T', [-44 - 6 * S(ta * 6.4), -24], di); buong(p, 'P', [44 - 6 * S(ta * 6.4), -24], di) }
      else if (ta < 2.8) { p.gx = 0.9; p.gy = 0.7; p.mat = ta > 2.42 ? 'tron' : 'cham' }
      // Ngã bật ngửa: người ngả ra sau, hai tua giơ quá đầu, chân đá lên.
      if (k > 0) {
        p.xoay = -42 * k; p.dy += 6 * k - 52 * S(nga * PI) * (1 - day); p.dat = 1 - 0.5 * k; p.mat = ta < 4.6 ? 'tron' : 'hoang'; p.gx = 0.3 * k; p.gy = 0
        const gi = 7 * S(ta * 19) * khoang(ta, 3.1, 4.4, 0.2)
        p.chan = (i, [a, b]) => [tron(a, a * 1.7 + 12 + (i % 2 ? gi : -gi), k), tron(b, b - 12 - i * 5, k)]
        buong(p, 'T', [-50, -78 + gi], k, { dai: 56, k: 0.8 }); buong(p, 'P', [54, -70 - gi], k, { dai: 56, k: 0.8 })
      }
      p.q += 0.14 * rung(ta, 3.15, 18, 6) + 0.12 * rung(ta, 6.82, 18, 6)
      if (ta > 6.8) { p.gx = 0.9; p.gy = 0.55; p.mat = ta > 7.5 ? 'tron' : 'cham' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), C0 = x.vai.chuot.m
      DO_CANH.tien.khuat(x, ['chuot'], `M-40-40H1064V${HO.y}H${HO.x + 132}Q${HO.x} ${HO.y + 68} ${HO.x - 132} ${HO.y}H-40Z`)
      /** Nắp cống tâm (0, 0), rộng 2 r. */
      const nap = (X, Y, g, mat = '') => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${E(0, 10, 134, 36, '#4c565c')}${E(0, 0, 134, 34, '#8d999c', `stroke="${GIAY}" stroke-width="7"`)}<ellipse cx="0" cy="0" rx="100" ry="23" fill="none" stroke="#66737c" stroke-width="7"/>${vach('M-62-10H62M-78 4H78M-50 16H50', '#66737c', 7)}${mat}</g>`
      return (ta, the, { hien }) => {
        const h = kep(hien), u = this.len(ta)
        // Phố vắng: dãy nhà xa, vỉa hè, mặt đường.
        let s = ''
        for (const [a, w, b, m] of [[-20, 190, 420, '#cdbfa6'], [180, 150, 510, '#d8ccb4'], [340, 210, 360, '#c5b79f'], [560, 160, 470, '#d8ccb4'], [730, 180, 390, '#cdbfa6'], [920, 130, 480, '#c5b79f']]) { s += hop(a, b, a + w - 14, 740, 8, m); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) s += hop(a + 22 + i * (w / 2 - 14), b + 30 + j * 76, a + 22 + i * (w / 2 - 14) + 36, b + 74 + j * 76, 5, '#e8dfc9') }
        s += hop(-20, 724, 1044, 790, 0, '#b4ada0') + hop(-20, 786, 1044, 1044, 0, '#7d8284') + net('M-20 790H1044', GIAY, 8) + net('M20 1000h120m90 0h120m90 0h120m90 0h120m90 0h120', M.trang, 12)
        // Miệng cống.
        s += E(HO.x, HO.y, 140, 40, '#43505a') + E(HO.x, HO.y + 3, 122, 32, '#1f262b')
        sau(mo(h, s))
        let o = ''
        if (u <= 0.02) {
          const giat = khoang(ta, 2.4, 2.58, 0.04), he = muot((ta - 7.2) / 0.3)
          if (ta > 5.6 && he > 0.01) {
            o += E(HO.x, HO.y - 14 * he, 118, 24 * he, '#1f262b')
            o += [-1, 1].map((i) => cham(HO.x + i * 36, HO.y - 18 * he, f(20 * he), M.trang) + cham(HO.x + i * 36 - 8 * he, HO.y - 17 * he, f(10 * he), M.muc)).join('')
            o += nap(HO.x, HO.y - 92 * he, -6 * he)
          } else o += nap(HO.x, HO.y - 2 - 14 * giat * Math.abs(S(ta * 38)), 6 * giat * S(ta * 47))
          if (ta > 2.4 && ta < 2.75) o += net(`M${HO.x - 176} ${HO.y - 20}l-30-14M${HO.x - 178} ${HO.y + 10}h-34M${HO.x + 176} ${HO.y - 20}l30-14M${HO.x + 178} ${HO.y + 10}h34`, M.trang, 10)
        } else {
          // Vành cống phía trước che chân chuột; nắp đội trên mũ, giở lên chào.
          o += `<path d="M${HO.x - 140} ${HO.y}Q${HO.x} ${HO.y + 80} ${HO.x + 140} ${HO.y}L${HO.x + 122} ${HO.y}Q${HO.x} ${HO.y + 64} ${HO.x - 122} ${HO.y}Z" fill="#43505a"/>`
          const [tx, ty] = C0.raSan(the.chuot, [0, -158]), chao = khoang(ta, 4.0, 5.2, 0.3), bay = muot((ta - 2.8) / 0.2)
          const lx = tx + 96 * chao, ly = tron(HO.y, ty - 16, bay) - 92 * chao - 70 * xung(ta, 2.82, 3.2), lg = 30 * chao - 14 * rung(ta, 3.1, 14, 4)
          if (u > 0.75) for (const i of [-1, 1]) {
            const [ax, ay] = C0.raSan(the.chuot, [i * 46, -62])
            const chop = i > 0 && chao > 0 ? [tron(HO.x + 108, lx + 96, chao), tron(HO.y - 6, ly + 26, chao)] : [HO.x + i * 106, HO.y - 8]
            o += tua([[ax, ay], [(ax + chop[0]) / 2 + i * 42, (ay + chop[1]) / 2 + 20], chop], 1, [26, 22], NAU, 10)
          }
          o += nap(lx, ly, lg)
        }
        o += toe(HO.x, HO.y - 30, (ta - 2.8) / 0.55, { n: 13, r: 150, d: 190, w: 24, mau: '#f2b632', g0: 160, g1: 380 })
        for (let i = 0; i < 7; i++) { const t = (ta - 2.82) / 0.8; if (t > 0 && t < 1) { const g = rad(200 + i * 23); o += cham(f(HO.x + C(g) * 300 * t), f(HO.y - 40 + S(g) * 280 * t + 330 * t * t), f(20 * (1 - t)), '#8f9592') } }
        // "Coong": nắp đậy lại.
        const cg = (ta - 5.7) / 0.6
        if (cg > 0 && cg < 1) o += [0, 0.22].map((tre) => { const q = kep((cg - tre) / 0.7); return q > 0 && q < 1 ? `<ellipse cx="${HO.x}" cy="${HO.y}" rx="${f(150 + 110 * q)}" ry="${f(42 + 40 * q)}" fill="none" stroke="${M.trang}" stroke-width="${f(12 * (1 - q))}"/>` : '' }).join('')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 正: chỉnh tranh cho ngay ================= */
  const gocTranh = (t) => moc(t, [[0, 18], [2.0, 18], [2.55, -10], [2.85, -10], [3.25, 5], [3.55, 5], [4.2, 0]])
  const TR = { x: 512, y: 450, lon: 2.75 }
  CANH.正 = {
    lon: 4.1, dat: 992, D: 8.2,
    vai: { tranh: { ai: 'buctranh', x: TR.x, y: TR.y, lon: TR.lon / 4.1 }, muc: { ai: 'muctinh', x: 512, them: ['mieng 0 meo 1.4 ngang 4.25 cuoi 5.4 cuoito 6 cuoi 8.2'] } },
    dien: ['1.9 tranh mat tron 0.8', '2.8 tranh mat xoay 0.5', '5.4 tranh mat vui 2.8'],
    sua(the, ta, vai) {
      const p = the.muc, c = the.tranh, g = gocTranh(ta); nin(vai.tranh.m, c, ta, this.D, 0); c.dat = 0; c.nhinRot = 0; c.rot = 0; c.xoay = g
      c.q += 0.03 * rung(ta, 4.2, 22, 6)
      const xem = khoang(ta, 0.5, 4.4, 0.35), thang = len(ta, 5.0, 0.4)
      p.rot = tron(p.rot, g * 0.85, xem); p.nhinRot *= 1 - Math.max(xem, thang); p.gy = tron(p.gy, -0.95, khoang(ta, 0.3, 5.0, 0.3)); p.gx *= 0.2
      if (ta > 4.3 && ta < 5.2) p.mat = 'vui'
      // Đang nâng khung bằng tua vẽ riêng thì giấu hai tua gốc, kẻo thành bốn tay.
      if (ta > 1.56 && ta < 4.86) { anTay(p, 'T'); anTay(p, 'P') }
      // Lùi lại ngắm, người cũng thẳng đơ.
      const lui = muot((ta - 5.0) / 0.5); p.dy += 3 * lui; vai.muc.m.s0 ??= vai.muc.m.s; vai.muc.m.s = vai.muc.m.s0 * (1 - 0.06 * lui)
      if (thang > 0) { p.rot *= 1 - thang; p.q -= 0.09 * thang; p.gy = tron(p.gy, 0, thang); buong(p, 'T', [-27, -8], thang, { k: 0.15 }); buong(p, 'P', [27, -8], thang, { k: 0.15 }); p.chan = (i, [a, b]) => [a * (1 - 0.35 * thang), b]; if (ta > 5.7) p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, T = x.vai.tranh.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = the.tranh
        const dinh = TR.y - 126 * TR.lon
        sau(mo(h, hop(-20, 984, 1044, 1044, 0, '#c9b08a') + net('M-20 984H1044', '#a8895f', 8) + cham(TR.x, dinh - 34, 12, '#43505a') + net(`M${TR.x} ${dinh - 34}L${f(T.raSan(c, [-40, -122])[0])} ${f(T.raSan(c, [-40, -122])[1])}M${TR.x} ${dinh - 34}L${f(T.raSan(c, [40, -122])[0])} ${f(T.raSan(c, [40, -122])[1])}`, '#43505a', 5)))
        let o = ''
        const vuon = muot((ta - 1.5) / 0.5) * (1 - muot((ta - 4.45) / 0.45))
        anHien(m, 'T', vuon < 0.02); anHien(m, 'P', vuon < 0.02)
        if (vuon > 0.02) for (const i of [-1, 1]) {
          const nghi = [m.raSan(p, [i * 22, -37]), m.raSan(p, [i * 34, -38]), m.raSan(p, [i * 42, -31]), m.raSan(p, [i * 43, -22]), m.raSan(p, [i * 41, -13])]
          const dich = T.raSan(c, [i * 66, -5]), cam = [m.raSan(p, [i * 22, -37]), m.raSan(p, [i * 46, -46]), m.raSan(p, [i * 56, -78]), [dich[0] + i * 30, dich[1] + 70], dich]
          o += tua(tronD(nghi, cam, vuon), 1, [24, 18])
        }
        // Đường ngang trùng khít cạnh trên, dấu tích xanh.
        const k = muot((ta - 4.2) / 0.35)
        if (k > 0) o += duongDut(`M40 ${f(dinh + 3)}H984`, k, { mau: M.son, w: 13, net: 38, ho: 30 })
        const v = nay((ta - 4.5) / 0.4)
        if (v > 0.01) o += G(838, 760, 0, v, cham(0, 0, 104, '#5b9a4a', `stroke="${GIAY}" stroke-width="10"`) + net('M-52 2L-14 40L56-36', M.trang, 30))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 悄: rón rén bưng khay sau lưng chó ngủ ================= */
  const CHO1 = '#c07f35', CHO2 = '#8a4f22'
  NHAN_VAT.chocuon40 = vat('Chó ngủ cuộn tròn', 172, 72, goc([[-80, 0, 8], [-84, -18, 14], [-60, -34, 12], [-32, -52, 22], [10, -66, 30], [52, -58, 26], [80, -34, 20], [88, -8, 10], [76, 0, 6]]), { giua: -50, x: 12, y: -36, to: 1.7 }, () => [
    { lop: 'ao', thu: 0, goc: [40, -30], ve: vach('M20-6Q20-46 56-46', CHO2, 3.6) },
    { lop: 'ao', thu: 1, goc: [-50, -30], ve: cham(-50, -34, 30, CHO1, `stroke="${CHO2}" stroke-width="3.4"`) + E(-58, -17, 21, 14, '#f3dcb4') + E(-70, -21, 7.500, 5.6, M.muc) + vach('M-60-14Q-54-9-48-13', CHO2, 2.6) + E(-70, -4, 15, 7, CHO1, `stroke="${CHO2}" stroke-width="2.6"`) + E(-36, -4, 15, 7, CHO1, `stroke="${CHO2}" stroke-width="2.6"`) },
    { lop: 'ao', thu: 2, goc: [30, -8], ve: mien('M86-14C92 6 66 8 30 6C10 5-4 2-8-4C4-12 20-6 44-8C66-10 76-22 86-14Z', CHO2) },
    ...[-1, 1].map((i) => ({ lop: 'truoc', thu: 0, goc: [-50 + i * 24, -54], ve: '', song(g, t) { const v = khoang(t, 2.55, 3.45, 0.14) + 0.45 * xung(t, 3.5, 3.75); g.innerHTML = `<g transform="translate(${-50 + i * 22} -54) rotate(${f(-i * (34 + 116 * kep(v)))}) scale(1 ${r2(1 + 0.12 * kep(v))})">${mien('M-9-2C-10-10 10-10 9-2C13 14 8 30 0 30C-8 30-13 14-9-2Z', CHO2, `stroke="${GIAY}" stroke-width="1.6"`)}</g>` } })),
  ], { mau: { mau: CHO1 }, mauMat: M.muc })
  const QUA_X = [[0.4, 175], [0.95, 245], [1.5, 310], [2.05, 375], [2.55, 430], [3.45, 430], [4.0, 495], [4.55, 560], [5.1, 620], [5.6, 668]]
  CANH.悄 = {
    lon: 4.2, dat: 806, D: 9,
    vai: { muc: { ai: 'muctinh', x: 175, them: ['mieng 0.3 bi 6 hau 7.6 cuoi 9 0', 'maHong 0.4 5.9', 'mohoi 2.6 5.6'] }, cho: { ai: 'chocuon40', x: 590, y: 978, lon: 0.81 } },
    dien: ['0.2 cho mat ngu 9'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, c = the.cho
      nin(vai.cho.m, c, ta, this.D, 0); c.nhinRot = 0; c.mat = 'ngu'; c.gx = 0; c.gy = 0
      c.q += -0.045 * S(ta * 2.4) * muot(ta / 0.8) * muot((this.D - ta) / 0.8)
      const x = moc(ta, QUA_X), di = Math.max(khoang(ta, 0.4, 2.55, 0.1), khoang(ta, 3.45, 5.6, 0.1)), pha = ((ta < 3 ? ta - 0.4 : ta - 3.45) / 0.55) * PI
      datChan(vai, the, 'muc', x, 806, 0, 0, 30); p.nhinRot *= 0.3
      // Nhón từng bước: hai nhóm chân thay nhau nhấc.
      p.chan = (i, [a, b]) => { const s = S(pha + (i % 2) * PI); return [a + s * 7 * di, b - Math.max(0, C(pha + (i % 2) * PI)) * 14 * di] }
      p.dy -= (5 + 9 * Math.abs(S(pha))) * di; p.rot += 4 * C(pha) * di; p.q -= 0.04 * di
      const dung = khoang(ta, 2.58, 3.45, 0.1)
      if (dung > 0) { p.chan = (i, [a, b]) => (i === 4 ? [a + 10 * dung, b - 24 * dung] : [a, b]); p.rot += 7 * dung + 1.6 * S(ta * 40) * dung * khoang(ta, 2.7, 3.2, 0.1); p.q -= 0.05 * dung }
      p.gx = ta < 2.6 || ta > 3.45 ? 0.55 : 0.2; p.gy = ta > 0.4 && ta < 5.8 ? 0.9 : 0
      if (dung > 0.5) p.mat = 'tron'
      // Tua phải đỡ khay.
      buong(p, 'P', [52, -36], 1, { dai: 48, k: 0.7, tr: 1 })
      // Thở phào: tua đặt trước miệng.
      const tho = muot((ta - 5.95) / 0.35)
      if (tho > 0) { anTay(p, 'T'); p.gx *= 1 - tho; p.q += 0.09 * xung(ta, 6.3, 7.5) - 0.02 * tho; p.mat = ta > 6.3 && ta < 7.7 ? 'vui' : p.mat }
      else buong(p, 'T', [-46, -26 - 8 * C(pha) * di], di)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, D0 = x.vai.cho.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        const cua = hop(704, 92, 944, 352, 18, '#8a4f22') + hop(722, 110, 926, 334, 8, '#46628a') + cham(842, 186, 44, '#f7e2a4') + cham(822, 170, 40, '#46628a') + cham(764, 160, 7, M.trang) + cham(786, 262, 6, M.trang) + cham(884, 276, 8, M.trang) + net('M824 110V334M722 222H926', '#8a4f22', 12)
        sau(mo(h, cua + hop(-20, 730, 1044, 1044, 0, '#d7c3a0') + net('M-20 730H1044', '#b79c74', 8) + E(590, 964, 340, 40, '#b86a5a') + `<ellipse cx="590" cy="964" rx="300" ry="29" fill="none" stroke="#e8c9a0" stroke-width="9"/>`))
        let o = ''
        // Khay và ba cốc, mỗi bước cốc trượt nhẹ.
        const [kx, ky] = m.raSan(p, [56, -46]), di = Math.max(khoang(ta, 0.4, 2.55, 0.1), khoang(ta, 3.45, 5.6, 0.1)), truot = 12 * S(((ta - 0.4) / 0.55) * PI) * di - 14 * rung(ta, 2.58, 16, 4)
        let khay = hop(-92, -8, 92, 10, 8, '#a8703c', VN)
        for (const [dx, m1, k] of [[-56, M.cham, 1], [0, M.son, -0.7], [56, M.ngoc, 0.5]]) { const X = dx + truot * k; khay += mien(goc([[X - 22, -62, 3], [X + 22, -62, 3], [X + 17, -8, 9], [X - 17, -8, 9]]), M.trang, `stroke="#8f8a80" stroke-width="4"`) + hop(X - 21, -44, X + 21, -32, 2, m1) }
        o += `<g transform="translate(${f(kx - 8)} ${f(ky + 4)}) rotate(${f(2.2 * S(((ta - 0.4) / 0.55) * PI) * di)})">${khay}</g>`
        o += tua([m.raSan(p, [24, -34]), m.raSan(p, [42, -30]), [kx - 14, ky + 30]], 1, [17, 14])
        // Thở phào: tua trái vòng ra ngoài rồi đặt trước miệng.
        const tho = muot((ta - 5.95) / 0.35)
        if (tho > 0) {
          const nghi = [[-22, -36], [-33, -34], [-41, -28], [-42, -20], [-41, -13]], dat = [[-22, -34], [-42, -26], [-38, -37], [-20, -35], [-4, -37]]
          o += tua(tronD(nghi, dat, tho).map((q) => m.raSan(p, q)), 1, [15, 10])
          for (let i = 0; i < 3; i++) { const u = (ta - 6.4 - i * 0.22) / 0.9; if (u > 0 && u < 1) { const [a, b] = m.raSan(p, [-30 - 34 * u, -30 - 12 * u * (i - 1)]); o += cham(f(a - 40 * u), f(b), f(9 + 16 * u), M.trang, `stroke="#c9bda4" stroke-width="4" opacity="${r2(kep((1 - u) * 2))}"`) } }
        }
        // Chó thở khò khò, không hay biết gì.
        const [zx, zy] = D0.raSan(the.cho, [-78, -66])
        for (let i = 0; i < 3; i++) { const u = (ta * 0.45 + i / 3) % 1; o += `<g transform="translate(${f(zx - 40 - 90 * u + 14 * S(u * 7))} ${f(zy - 20 - 150 * u)}) scale(${r2((0.5 + 0.8 * u) * kep((1 - u) * 4) * kep(u * 5))})">${net('M-20-20H20L-20 20H20', M.muc, 10)}</g>` }
        const [ex, ey] = D0.raSan(the.cho, [-24, -84])
        if (ta > 2.6 && ta < 2.95) o += net(`M${f(ex + 6)} ${f(ey)}l14-30M${f(ex + 28)} ${f(ey + 18)}l28-16`, M.son, 12)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 渐: nến thấp dần ================= */
  const NEN = { x: 540, y: 894, cao: 566, lun: 136, R: 92 }
  const nenCao = (t) => tron(NEN.cao, NEN.lun, kep((t - 0.5) / 6.3))
  const vienNen = (h) => goc([[-NEN.R, 0, 16], [-NEN.R, -h, 24], [-NEN.R * 0.4, -h - 6, 20], [NEN.R * 0.35, -h + 8, 18], [NEN.R, -h - 4, 24], [NEN.R, 0, 16]])
  NHAN_VAT.cayneb40 = vat('Cây nến có mắt', NEN.R * 2, NEN.cao, vienNen(NEN.cao), { x: 30, y: -NEN.cao + 84, to: 6 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -40], ve: '', song(g, t) {
      const h = nenCao(t), R = NEN.R, k = kep((t - 0.5) / 6.3)
      // Sáp chảy: các dòng buông từ miệng nến, dài dần.
      let s = ''
      for (const [dx, L0, L1, w] of [[-R + 12, 30, 96, 26], [R - 14, 56, 78, 28], [-28, 16, 40, 22]]) { const L = Math.min(tron(L0, L1, k), h - 10); s += vach(`M${dx} ${f(-h + 6)}v${f(L)}`, '#fff6de', w) }
      s += E(0, f(-h + 1), R - 16, 12, '#e9c98a') + vach(`M0 ${f(-h + 1)}q-3-10 2-20`, M.muc, 7)
      s += vach(`M${R - 26} ${f(-h + 24)}V-18`, '#f7e3b6', 12)
      g.innerHTML = s
    } },
  ], { mau: { mau: '#f3d9a0' }, mauMat: M.muc })
  CANH.渐 = {
    lon: 1, dat: NEN.y, D: 8.4,
    vai: { nen: { ai: 'cayneb40', x: NEN.x } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.nen, m = vai.nen.m, h = nenCao(ta); nin(m, p, ta, this.D, 0); p.nhinRot = 0; p.nham = 0
      // Bỏ nhịp thở: nến chỉ được thấp đi, không nhấp nhô.
      p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((this.D - ta) / 0.7)
      p.gx = 0; p.gy = tron(0, 0.5, len(ta, 3, 4)); p.mat = 'cham'
      m.D = vienNen(h)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.nen.m
      return (ta, the, { hien }) => {
        const h = kep(hien), H = nenCao(ta), k = kep((ta - 0.5) / 6.3)
        DO_CANH.matNen(m, H)
        const fy = NEN.y - H - 62, co = 0.46 + 0.54 * (H / NEN.cao), lac = (2 + 12 * len(ta, 6.3, 0.6)) * S(ta * 6.1) * 0.6 + 4 * S(ta * 11)
        let s = hop(-20, -20, 1044, 1044, 0, '#54708f') + hop(-20, 930, 1044, 1044, 0, '#465f7b')
        const rq = 84 + 0.36 * H
        s += cham(NEN.x, f(fy), f(rq + 8 * S(ta * 5)), '#f7e2a4', 'opacity=".28"') + cham(NEN.x, f(fy), f(rq * 0.66), '#f7e2a4', 'opacity=".42"') + cham(NEN.x, f(fy), f(rq * 0.38), '#fbeebc', 'opacity=".6"')
        s += E(NEN.x, 912, 238, 40, '#8f9bac') + E(NEN.x, 902, 238, 36, '#e8edf2') + E(NEN.x, 902, f(104 + 90 * k), f(16 + 10 * k), '#fff6de')
        // Bốn vạch đánh dấu độ cao cũ.
        for (let i = 0; i < 4; i++) { const H0 = NEN.cao - i * 106, a = i ? kep((H0 - H - 8) / 22) : kep((H0 - H - 4) / 22); if (a > 0.01) s += mo(a, net(`M190 ${f(NEN.y - H0)}H400`, '#f7f2e4', 13).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-dasharray="30 30"')) }
        sau(mo(h, s))
        const lua = `<g transform="translate(${NEN.x} ${f(NEN.y - H - 16)}) rotate(${f(lac)}) scale(${r2(co * (1 + 0.04 * S(ta * 17)))})">${mien('M-40-30C-46-68-12-86 4-138C12-96 46-74 40-32C36 2-36 4-40-30Z', '#f08a2c')}${mien('M-20-20C-22-42-4-54 4-82C8-56 22-44 20-20C16 2-16 2-20-20Z', '#ffd75a')}</g>`
        // Mí mắt sụp dần.
        const mi = 0.62 * muot((ta - 1.5) / 5.3)
        let mm = ''
        if (mi > 0.02) for (const i of [-1, 1]) { const X = NEN.x + i * 30, Y = NEN.y - H + DO_CANH.yMatNen(H); mm += hop(X - 22, Y - 22, X + 22, Y - 19 + 36 * mi, 1, '#f3d9a0') + net(`M${f(X - 20)} ${f(Y - 19 + 36 * mi)}h40`, M.muc, 6) }
        ve(mo(h, lua + mm))
      }
    },
  }
  /** Mắt nến nằm cách miệng nến một đoạn; nến lùn thì mắt dồn xuống giữa. */
  DO_CANH.yMatNen = (H) => Math.min(84, 48 + (H - NEN.lun) * 0.14)
  DO_CANH.matNen = (m, H) => {
    const d = vienNen(H); if (m.dN !== d) { m.than.setAttribute('d', (m.dN = d)) }
    const y = -H + DO_CANH.yMatNen(H); m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${i ? 30 : -30} ${f(y)}) scale(6)`))
  }

  /* ================= 暂: bấm tạm dừng, cả khung đứng im ================= */
  const DUNG0 = 1.8, DUNG1 = 4.6
  /** Đồng hồ riêng của mọi thứ chuyển động: đứng lại trong khoảng tạm dừng rồi chạy tiếp từ đúng chỗ. */
  const gioTam = (t) => (t < DUNG0 ? t : t < DUNG1 ? DUNG0 : t - (DUNG1 - DUNG0))
  const nhipVo = (t, ph, D) => S(t * 1.9 + ph) * 0.011 * muot(t / 0.7) * muot((D - t) / 0.7)
  const NT = { x: 844, y: 196, r: 118 }
  CANH.暂 = {
    lon: 3.9, dat: 944, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 446 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, tc = gioTam(ta), dung = ta >= DUNG0 && ta < DUNG1
      // Mọi thứ của mực tính theo tc; nhịp thở của máy được bù lại để cũng đứng theo tc.
      // Pha đung đưa chân của máy lùi theo tc (liền mạch cả khi chạy tiếp).
      m.ph0 ??= m.ph; m.ph = m.ph0 + 1.3 * (tc - ta)
      p.q += nhipVo(ta, m.ph, this.D) - nhipVo(tc, m.ph0, this.D)
      const nhay = Math.abs(S(((tc - 1.525) / 0.55) * PI)) * muot(tc / 0.4), v = muot((5.3 - tc) / 0.4)
      p.dy = -20 * nhay * v; p.q += -0.05 * nhay * v + 0.06 * (1 - nhay) * v; p.dx = 0; p.rot = 2.5 * S(tc * 2.2) * v; p.nhinRot = 0; p.nham = 0; p.mat = null
      const tung = (((tc - 1.25) / 1.1) % 1 + 1) % 1, day = 1 - kep(Math.min(tung, 1 - tung) / 0.2)
      buong(p, 'T', [-52, -66 + 26 * day - 16 * (1 - day)], 1, { dai: 54, k: 0.8, tre: 0 })
      buong(p, 'P', [44, -20 - 10 * nhay], 1, { k: 0.9 })
      if (ta > 1.44 && ta < 5.16) anTay(p, 'P') // đang vươn tua vẽ riêng ra nút
      p.tay.T.nghi = p.tay.P.nghi = false
      p.chan = (i, [a, b]) => { const x = (i - 2) * 8.4; return [x * 1.3 + S(tc * 1.3 + i + m.ph0) * 0.8, -4.4 - Math.abs(i - 2) * 0.8 + 7 * nhay * v] }
      p.gx = -0.45; p.gy = tron(0.3, -1, 4 * tung * (1 - tung))
      if (dung) { p.mat = 'tron'; const q = Math.tanh(3.2 * S((ta - DUNG0 - 0.45) * 3.3)); p.gx = q * len(ta, DUNG0 + 0.35, 0.3) + -0.45 * (1 - len(ta, DUNG0 + 0.35, 0.3)); p.gy = tron(p.gy, 0, len(ta, DUNG0 + 0.3, 0.3)) }
      else if (ta >= 6) { p.mat = 'vui' }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), tc = gioTam(ta), p = the.muc, dung = ta >= DUNG0 && ta < DUNG1
        sau(mo(h, hop(-20, 940, 1044, 1044, 0, '#c9b08a') + net('M-20 940H1044', '#a8895f', 8)))
        let o = ''
        // Vòi nước nhỏ giọt vào chậu.
        o += hop(-20, 472, 150, 520, 6, '#8d999c', VN) + hop(112, 484, 168, 566, 14, '#8d999c', VN) + hop(106, 552, 174, 572, 5, '#66737c') + hop(66, 432, 92, 480, 4, '#66737c') + hop(40, 416, 118, 442, 12, M.son)
        const nho = (((tc - DUNG0) / 0.9 + 0.55) % 1 + 1) % 1
        o += giot(140, nho < 0.22 ? 584 : 584 + 252 * ((nho - 0.22) / 0.78) ** 2, nho < 0.22 ? 0.6 + 4 * nho : 1.6, '#4f97cf')
        o += E(142, 858, 126, 22, '#5b9fd0') + mien('M16 858Q142 890 268 858L240 936Q142 952 44 936Z', '#5a8fb8', VN) + `<ellipse cx="142" cy="858" rx="126" ry="22" fill="none" stroke="#3f6b8c" stroke-width="10"/>`
        if (nho < 0.25) { const q = nho / 0.25; o += `<ellipse cx="142" cy="858" rx="${f(28 + 76 * q)}" ry="${f(5 + 13 * q)}" fill="none" stroke="${M.trang}" stroke-width="${f(8 * (1 - q))}"/>`; for (const s of [-1, 1]) o += cham(f(142 + s * (18 + 60 * q)), f(846 - 60 * q + 56 * q * q), f(11 * (1 - q)), '#4f97cf') }
        // Quả bóng nảy.
        const u = (((tc - DUNG0 + 0.27) / 0.75) % 1 + 1) % 1, cao = S(u * PI), bep = 1 - kep(cao / 0.3), by = 878 - 286 * cao
        o += E(842, 940, 70 - 30 * cao, 11, '#a8895f') + `<g transform="translate(842 ${f(by + 62 * 0.2 * bep)}) scale(${r2(1 + 0.2 * bep)} ${r2(1 - 0.2 * bep)}) rotate(${f(tc * 130)})">${cham(0, 0, 62, M.cam, VN) + net('M-60 0H60M0-60V60M-44-42Q0 0-44 42M44-42Q0 0 44 42', '#8a3f1c', 6)}</g>`
        o += cao > 0.3 && u < 0.5 ? net(`M814 ${f(by + 82)}v34M842 ${f(by + 90)}v44M870 ${f(by + 82)}v34`, '#8f8a80', 9) : ''
        // Quả bóng mực tung (vị trí tính theo thân đã trừ nhịp thở, đúng như máy vẽ).
        const pp = { ...p, q: p.q - nhipVo(ta, m.ph, 8.4) }
        const tung = (((tc - 1.25) / 1.1) % 1 + 1) % 1, [hx, hy] = m.raSan(pp, [-52, -84]), ty = hy - 250 * 4 * tung * (1 - tung)
        o += `<g transform="translate(${f(hx - 14 + 30 * S(tung * PI))} ${f(ty - 18)}) rotate(${f(tung * 500)})">${cham(0, 0, 46, '#f2b632', VN) + net('M-40-18Q0 6 40-18M-40 20Q0-4 40 20', M.son, 9)}</g>`
        if (tung > 0.08 && tung < 0.55) o += net(`M${f(hx - 30)} ${f(ty + 48)}v36M${f(hx + 6)} ${f(ty + 54)}v40`, '#8f8a80', 9)
        // Tấm màu nhạt và hai vạch dừng, mắt mực chừa ra ngoài.
        const nhat = dung ? muot((ta - DUNG0) / 0.08) : 0
        if (nhat > 0) o += `<rect x="-20" y="-20" width="1064" height="1064" fill="#f3efe6" opacity="${r2(0.46 * nhat)}"/>` + [360, 486].map((X) => hop(X, 112, X + 78, 392, 20, '#5d6670', 'opacity=".62"')).join('')
        ve(mo(h, o))
        // Nút tạm dừng và tua bấm nút: nằm trên cả tấm màu.
        const lun = 18 * (xung(ta, DUNG0, DUNG0 + 0.3) + xung(ta, DUNG1 - 0.04, DUNG1 + 0.3)), nhayMat = xung(ta, 6.3, 6.75) + xung(ta, 7.4, 7.85)
        let n = cham(NT.x, NT.y + 16, NT.r, '#23446a') + cham(NT.x, f(NT.y + lun), NT.r, M.cham, `stroke="${GIAY}" stroke-width="11"`)
        for (const s of [-1, 1]) { const mx = NT.x + s * 38, my = NT.y - 50 + lun; n += s > 0 && nhayMat > 0.4 ? net(`M${f(mx - 17)} ${f(my)}q17-14 34 0`, M.trang, 9) : cham(mx, f(my), 17, M.trang) + cham(f(mx - 6), f(my + 5), 8.5, M.muc) }
        n += hop(NT.x - 42, NT.y - 12 + lun, NT.x - 12, NT.y + 76 + lun, 8, M.trang) + hop(NT.x + 12, NT.y - 12 + lun, NT.x + 42, NT.y + 76 + lun, 8, M.trang)
        const vuon = muot((ta - 1.42) / 0.38) * (1 - muot((ta - 4.78) / 0.42))
        anHien(m, 'P', vuon < 0.02)
        if (vuon > 0.01) {
          const nhac = xung(ta, 4.3, DUNG1) * 40, D1 = [NT.x - 96 - nhac * 0.5, NT.y + 80 + nhac + lun]
          n += tua([m.raSan(pp, [22, -36]), m.raSan(pp, [52, -44]), m.raSan(pp, [62, -86]), [(D1[0] + m.raSan(pp, [66, -100])[0]) / 2 + 16, D1[1] + 120], D1], vuon, [28, 22]) + toe(NT.x - 96, NT.y + 82, (ta - DUNG0) / 0.3, { n: 7, r: 34, d: 56, w: 13, mau: '#f2b632', g0: 30, g1: 250 })
        }
        nut(mo(h, n))
      }
      function nut(s) { sua1((x.nutG ??= el(x.truoc, 'g')), s) }
    },
  }

  /* ================= 在: mở mái ra, mực đang ở trong nhà ================= */
  const NHA = { x: 512, rim: 762, dat: 972, w: 292 }
  NHAN_VAT.thannha40 = vat('Thân nhà đỏ mở mái', NHA.w * 2, NHA.dat - NHA.rim, goc([[-NHA.w, 0, 8], [-NHA.w, -(NHA.dat - NHA.rim), 8], [NHA.w, -(NHA.dat - NHA.rim), 8], [NHA.w, 0, 8]]), { x: 50, y: -152, to: 6 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -100], ve: hop(-NHA.w - 8, -(NHA.dat - NHA.rim) - 6, NHA.w + 8, -(NHA.dat - NHA.rim) + 22, 8, '#8f2a22') + [-190, 190].map((X) => hop(X - 58, -146, X + 58, -48, 12, M.kem) + vach(`M${X}-146V-48M${X - 58}-97H${X + 58}`, '#8f2a22', 8) + hop(X - 70, -48, X + 70, -32, 5, '#8f2a22')).join('') + hop(-62, -108, 62, 0, 30, '#7d4f28') + cham(34, -50, 9, '#f2b632') + hop(-80, -8, 80, 6, 4, '#c9b48c') },
  ], { mau: { mau: M.son } })
  const MAI_H = 356
  NHAN_VAT.mainha40 = vat('Mái nhà nhấc được', 672, MAI_H, goc([[-336, 0, 10], [-336, -22, 8], [0, -MAI_H, 16], [336, -22, 8], [336, 0, 10]]), { x: 44, y: -66, to: 0.01 }, () => [
    { lop: 'sau', thu: 0, goc: [160, -240], ve: hop(150, -318, 214, -140, 6, '#8f2a22') + hop(140, -336, 224, -312, 6, '#6f201a') },
    { lop: 'ao', thu: 0, goc: [0, -100], ve: vach(`M-328-20L0-${MAI_H - 8}L328-20`, '#6f201a', 26) + vach('M-200-24H200M-140-84H140M-86-142H86', '#a32c22', 9) + cham(0, -214, 42, M.kem, `stroke="#6f201a" stroke-width="12"`) + vach('M0-256V-172M-42-214H42', '#6f201a', 9) },
  ], { mau: { mau: '#b8382d' } })
  const moMai = (t) => muot((t - 1.6) / 0.85)
  CANH.在 = {
    lon: 3.5, dat: NHA.dat, D: 8,
    vai: { muc: { ai: 'muctinh', x: 462, y: 906, lon: 1.18, rieng: 1, them: ['mieng 0 cuoi 3.1 cuoito 4.3 cuoi 4.4 cuoito 8'] }, than: { ai: 'thannha40', x: NHA.x, lon: 1 / 3.5 }, mai: { ai: 'mainha40', x: NHA.x, y: NHA.rim, lon: 1 / 3.5 }, ghim: { ai: 'ghimdo', x: 462, y: -200, lon: 1.38 / 3.5, rieng: 1 } },
    dien: ['1.7 than nhin len', '2.6 than nhin trenphai', '3.0 than nhin len', '2.0 mai mat tron 0.8', '3.05 muc nhin len', '4.3 muc nhin ta', '4.4 than mat vui 3.6', '5.2 ghim mat vui 2.8'],
    sua(the, ta, vai) {
      const p = the.muc, a = the.than, b = the.mai, g = the.ghim, u = moMai(ta)
      nin(vai.than.m, a, ta, this.D, 0); nin(vai.mai.m, b, ta, this.D, 0); nin(vai.ghim.m, g, ta, this.D, 0); a.nhinRot = 0; b.nhinRot = 0; g.nhinRot = 0
      // Mái nhấc lên như nắp hộp rồi nghiêng sang bên phải.
      const B = vai.mai.m; B.s0 ??= B.s; B.s = B.s0 * tron(1, 0.7, u)
      B.x = NHA.x + 236 * u; B.y = tron(NHA.rim, 342, u) - 80 * S(u * PI); b.xoay = 0; b.rot = 0
      b.rot = 27 * muot((ta - 1.75) / 0.75) + 3 * rung(ta, 2.5, 14, 4); b.dat = 0
      a.q += 0.03 * rung(ta, 1.6, 20, 6)
      p.hien = muot((ta - 0.9) / 0.3) * (1 - muot((ta - 7.7) / 0.2)); p.dat = 0
      if (ta < 2.9) { p.gy = 0.2; if (ta > 1.9) { p.gy = -0.9; p.gx = 0.6; p.mat = 'tron' } }
      p.q += 0.1 * rung(ta, 3.42, 18, 5)
      // Vẫy, rồi chỉ xuống chỗ mình ngồi.
      const vay = khoang(ta, 4.4, 8.0, 0.3); if (vay > 0) { buong(p, 'T', [-58 + 14 * S(ta * 11), -84 + 4 * C(ta * 22)], vay, { dai: 66, k: 0.8 }); p.mat = 'vui' }
      const q = vai.ghim.m, roi = kep((ta - 2.95) / 0.45)
      g.hien = ta < 2.95 ? 0 : 1 - muot((ta - 7.7) / 0.2); g.dat = 0; q.x = 462
      const DINH = 906 - 112 * 3.5 * 1.18
      q.y = tron(-60, DINH - 24, roi * roi) - 46 * Math.abs(S((ta - 3.4) * 7)) * Math.exp(-(ta - 3.4) * 3) * (ta > 3.4 ? 1 : 0) - 6 * Math.abs(S(ta * 4)) * len(ta, 4.6, 0.5)
      g.q += 0.2 * rung(ta, 3.4, 20, 7); g.gy = 0.6
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, G0 = x.vai.ghim.m
      const nd = DO_CANH.nhuom(x, 'ghim', '#ff5a3c')
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, mo0 = muot((ta - 1.0) / 0.4)
        // Lòng nhà: tường trong màu ấm và lưng ghế.
        let s = hop(-20, NHA.dat - 6, 1044, 1044, 0, '#a9bd8c')
        s += mo(mo0, hop(NHA.x - NHA.w + 6, 520, NHA.x + NHA.w - 6, NHA.rim + 10, 10, '#f7d98a', `stroke="#8f2a22" stroke-width="14"`) + hop(326, 612, 598, 790, 44, '#a8703c') + hop(360, 646, 564, 790, 26, '#c08a55') + hop(NHA.x + 150, 560, NHA.x + 240, 650, 6, M.trang, `stroke="#7d4f28" stroke-width="10"`) + net(`M${NHA.x + 166} 632l24-34l18 22l10-12l16 24`, '#5b8a4c', 8))
        sau(mo(h, s))
        let o = ''
        const chi = muot((ta - 4.7) / 0.35)
        anHien(m, 'P', chi < 0.02)
        if (chi > 0.02) {
          const nhun = 14 * Math.abs(S((ta - 4.7) * 5.2))
          const nghi = [[22, -36], [34, -38], [42, -31], [43, -22], [41, -13]], cam = [[22, -38], [38, -48], [52, -44], [54, -32], [50, -21]]
          const Q = tronD(nghi, cam, chi).map((q) => m.raSan(p, q)); Q[4][1] += nhun * chi; o += tua(Q, 1, [18, 13])
        }
        const sang = nhapDo(3.45, 6.4)(ta)
        nd(sang > 0.5 ? 1 : 0)
        const [dx, dy] = [G0.x, 906 - 112 * 3.5 * 1.18 + 4]
        for (const tre of [0, 0.45]) { const u = ((ta - 3.45 + tre) % 0.9) / 0.9; if (ta > 3.45 && ta < 6.4) o += `<ellipse cx="${dx}" cy="${dy}" rx="${f(34 + 90 * u)}" ry="${f(8 + 20 * u)}" fill="none" stroke="${M.son}" stroke-width="${f(13 * (1 - u))}"/>` }
        ve(mo(h, o))
      }
    },
  }
}
