/* 26 (phần sau). CẢM XÚC: 愁悲恨怨厌烦悔惜怜怪奇.
   Dùng chung được: NHAN_VAT.mucxuc (mực trơn, mắt to và cao để có chỗ cho miệng), tromkeo, vienkem, meouot, cadigiay; DO_THEM.namtay (nắm đấm). */
{
  const { goc, theo, tho, bui } = DO_CANH, { len, khoang, xung, rung, tayToi, nin, datChan, hop, E } = DO_CANH.tien
  const NEN = '#d3bf98', NEN_DAM = '#b99f72', GOT = '#5b9fd0', GO = '#a8703c', GO_DAM = '#7d4f28', LUA = '#e8622c', LUA_VANG = '#f6c445'
  const giua = (a, b, u) => [tron(a[0], b[0], u), tron(a[1], b[1], u)], so = (n) => n.toFixed(3)
  const tl = (x, y, s = 1, g = 0, trong = '') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${so(s)})">${trong}</g>`
  /** Dải nền phủ đáy khung, mép trên ở y, hiện dần. */
  const san = (cha, y, mau = NEN) => { const e = el(cha, 'path', { d: `M-20 ${y}Q512 ${y - 5} 1044 ${y}V1044H-20Z`, fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100 } }
  const phu = (cha, mau) => { const e = el(cha, 'path', { d: 'M-20-20H1044V1044H-20Z', fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100; e.style.display = h > 0.01 ? '' : 'none' } }
  /** Lớp nằm ngay sau lưng một vai, trước các vai khai trước nó. */
  const sauLung = (v) => { const g = el(null, 'g'); v.m.g.before(g); return g }
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  /** Giọt nước đầu nhọn quay về g độ (0 là rơi thẳng xuống). */
  const giot = (x, y, r, mau = GOT, g = 0) => (r < 0.4 ? '' : `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${so(r)})" d="M0-1.900C1.100-.300 1.100 1 0 1C-1.100 1-1.100-.300 0-1.900Z" fill="${mau}"/>`)
  /** Chùm giọt bắn lên từ (x, y), u chạy 0…1. */
  const toe = (x, y, u, { n = 8, cao = 130, rong = 150, r = 13, mau = GOT } = {}) => { if (u <= 0 || u >= 1) return ''; let d = ''; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, h = cao * (0.55 + 0.45 * C(k * 1.3) + 0.1 * S(i * 5.1)); d += giot(x + k * rong * u + k * 20, y - 4 * h * u * (1 - u) + 20 * u * u, r * (0.65 + 0.35 * Math.abs(S(i * 2.7))) * kep((1 - u) / 0.25), mau, k * 70 * (1 - 2 * u)) } return d }
  /** Cánh tay vẽ riêng ở lớp trên, có khuỷu: chống cằm, khoanh tay, ôm đầu, đẩy đĩa. Gọi tayCong(x, 'muc') một lần trong dung(), rồi mỗi khung hình: ve(ta, the, D, { T: [vai, khuỷu, bàn tay, mức 0…1, viền từ đâu], P: … }), toạ độ riêng của mực. */
  const tayCong = (x, ten, cha = x.truoc) => {
    const g = el(cha, 'g', { fill: 'var(--muc)' }), L = Object.fromEntries(['T', 'P'].map((t) => [t, [el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), el(g, 'path')]]))
    const ve = (ta, the, D, spec) => {
      const m = x.vai[ten].m, p = the[ten]; theo(g, m, p, ta, D)
      for (const t of ['T', 'P']) {
        const q = spec[t], [v, d] = L[t], z = kep(q?.[3] ?? 0); v.style.display = d.style.display = z > 0.01 ? '' : 'none'; if (z <= 0.01) continue
        const s = phia(t), c0 = p.tay[t].c, a = giua([s * 21, -38], q[0], z), b = giua([(s * 21 + c0[0]) / 2 + s * 14, (c0[1] - 38) / 2 - 7], q[1], z), c = giua(c0, q[2], z), w = rongTay(tron(3.7, 4.2, z), tron(2.7, 3.3, z), 2.4)
        d.setAttribute('d', khucTua(a, b, c, w)); v.setAttribute('d', z > 0.25 ? khucTua(a, b, c, w, q[4] ?? 0.4, 1) : ''); p.tay[t] = { c: [s * 14, -40], k: 0.1, dai: 1, nghi: false }
      }
    }
    ve.g = g; return ve
  }
  const dauHoi = (x, y, k, chu = '?', co = 210, g = 0, mau = M.son) => (k <= 0.01 ? '' : tl(x, y, k, g, `<text text-anchor="middle" y="${f(co * 0.34)}" font-size="${co}" fill="${mau}">${chu}</text>`))
  /** Cái ô đang mở, gốc ở chỗ tay nắm, cao 330. Trả về chuỗi. */
  const oMo = (mau, dam) => vach('M0-300V38Q0 66 26 66Q48 66 48 42', M.nau, 13) + vach('M0-300V-20', M.bacDam, 9) + mien('M-232-206C-222-318-110-380 0-380C110-380 222-318 232-206Q193-240 154-206Q116-236 77-206Q38-234 0-206Q-38-234-77-206Q-116-236-154-206Q-193-240-232-206Z', mau, `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`) + mien('M-77-206C-74-300-40-368 0-380C40-368 74-300 77-206Q38-234 0-206Q-38-234-77-206Z', dam) + vach('M0-380V-398', M.nau, 11)

  Object.assign(NHAN_VAT, {
    mucxuc: { ...NHAN_VAT.muc, ten: 'Mực nhiều cảm xúc', mat: { y: -62, x: 12.5, to: 1.5 } },
    tromkeo: { ...NHAN_VAT.muc, ten: 'Mực trộm kẹo', mat: { y: -62, x: 12.5, to: 1.6 }, mon: () => [
      { lop: 'ao', thu: 0, goc: [0, -30], ve: [-41, -29].map((y) => mien(`M-60 ${y}Q0 ${y + 7} 60 ${y}V${y + 6}Q0 ${y + 13}-60 ${y + 6}Z`, M.trang)).join('') },
      { lop: 'sau', thu: 1, goc: [22, -64], lac: 1.4, vien: 1, ve2: (t) => S(t * 6) * 5, ve: mien('M20-68C32-78 42-76 52-70C46-66 46-62 50-56C40-54 30-56 20-60Z', '#4f7fae') },
      { lop: 'ao', thu: 1, goc: [0, -62], ve: mien('M-60-73Q0-69 60-73V-54Q14-49 0-55Q-14-49-60-54Z', '#4f7fae') }] },
  })
  Object.assign(DO_THEM, {
    /** Đầu tua cuộn chặt vì tức (không ngón): 'namtay P 2 7' tay phải cuộn từ giây 2 tới giây 7. */
    namtay: (k, tay, a, b) => [{ lop: 'cam', thu: 0, tay, ve: `<g transform="scale(${phia(tay)} 1)">${mien(outline([[-8, -6], [0, -9.5], [8, -6], [9, 2], [3, 8], [-6, 7]]), 'var(--muc)', vienGiay(2))}${vach('M-1 7.500C6 6 7-3 0-5.500C-6-6.500-7 2-1.500 2.500C2 2.500 2.500-1 0-1.500', 'var(--giay)', 1.4)}</g>`, dong: (t) => `scale(${so(nay((t - a) / 0.25) * muot((b - t) / 0.25))})` }],
  })

  /* ================= 恨: kẻ trộm giật kẹo, lửa bốc trong mắt ================= */
  const nguonLua = (cx, y, W, H, t, mau, n = 5) => { const P = []; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, x = cx + k * W, h = H * (0.55 + 0.45 * C(k * 1.35)) * (1 + 0.16 * S(t * 11 + i * 2.1) + 0.08 * S(t * 19 + i * 3.7)); if (i) P.push([x - W / (n - 1), y - h * 0.7, 0.4]); P.push([x + 16 * S(t * 7 + i), y - h - H * 0.12, 0.42]) } return mien(outline([[cx - W * 1.1, y - H * 0.18], ...P, [cx + W * 1.1, y - H * 0.18], [cx + W * 0.86, y, 0.6], [cx - W * 0.86, y, 0.6]]), mau) }
  Object.assign(CANH, {
    恨: {
      lon: 5.3, dat: 884, D: 9.6, GIAT: 1.5, LEU: [3.95, 5.3],
      vai: { trom: { ai: 'tromkeo', x: 850, y: 830, lon: 0.62, rieng: 1, them: ['keomut T', 'mieng 0 cuoi 4.35 leluoi 5.08 hato 6 0'] }, muc: { ai: 'mucxuc', x: 420, the: { P: 'cam' }, them: ['keomut P', 'mieng -42:1.45 .7 ha 1.55 hau 2.55 rang 8.7 0', 'namtay T 2.55 8.7', 'namtay P 2.55 8.7', 'khoitai 5.3 7.6'] } },
      dien: ['0.3 muc nhin phai', '0.75 muc mat vui 0.6', '1.52 muc mat tron 0.7', '1.55 muc nhin phai', '2.05 muc nhin keo', '2.5 muc nhin ta', '2.5 muc mat gian 0.75', '3.2 muc mat lua 5.2', '8.4 muc mat gian 0.8', '0 trom nhin trai', '1.62 trom nhin phai', '3.8 trom nhin trai', '4 trom mat vui 1.05', '5.08 trom mat hoang 0.8', '5.32 trom nhin phai'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.trom, m = vai.muc.m, L = vai.trom.m, [a, b] = this.LEU
        // Tên trộm: lao vào giật, chuồn mất, rồi quay lại đứng xa mà lêu lêu, thấy lửa thì chạy.
        let X, dang = 1, lon = 0.92, Y = 884
        if (ta < 1.5) X = tron(1240, 762, muot((ta - 0.85) / 0.6)); else if (ta < 3) X = tron(762, 1320, kep((ta - 1.62) / 0.75) ** 1.4)
        else { lon = 0.64; Y = 806; X = ta < b ? tron(1240, 846, muot((ta - a + 0.45) / 0.55)) : tron(846, 1290, kep((ta - b) / 0.5) ** 1.5); dang = 1 - khoang(ta, a + 0.1, b, 0.1) }
        q.hien = ta > 0.8 && ta < 7 && !(ta > 2.5 && ta < a - 0.45) ? lon / 0.62 : 0; datChan(vai, the, 'trom', X, Y, X, dang); q.dat = 1
        q.dy -= 20 * xung(ta, 1.2, 1.72) + 9 * xung(ta, 5.05, 5.3); const leu = khoang(ta, a + 0.25, b - 0.1, 0.2); q.rot += (6 * S(ta * 9) - 4) * leu; q.dy -= Math.abs(S(ta * 9)) * 6 * leu
        const K = m.raSan(p, [45, -52]); if (ta < 1.62) tayToi(vai, the, 'trom', 'T', K, len(ta, 1.05, 0.35), { k: 0.3 }); else q.tay.T = { c: leu > 0.5 ? [-30, -58] : [-40, -84], k: 1, tr: leu > 0.5 ? 1 : 0 }
        if (leu > 0) q.tay.P = phaTay(q.tay.P, { c: [44, -92 + 6 * S(ta * 18)], k: 1 }, leu)
        // Mực: ngơ ngác nhìn bàn tay không, rồi co người, phồng lên, run bần bật.
        const gian = khoang(ta, 2.5, 8.8, 0.35), lay = len(ta, 5.1, 0.85) * (1 - len(ta, 7.4, 0.8)); p.rot += 7 * xung(ta, 1.46, 2.1); p.dx += 5 * xung(ta, 1.46, 2.1)
        p.q += 0.13 * xung(ta, 2.15, 2.62) - 0.05 * gian; p.hien *= 1 + 0.07 * gian + 0.07 * lay; p.dx += (0.9 * gian + 0.8 * lay) * S(ta * 49); p.rot += 1.1 * gian * S(ta * 5.3); p.nhinRot *= 1 - 0.7 * gian
        p.tay.P = phaTay(p.tay.P, { c: [36, -62], k: 1.2, tr: 1 }, khoang(ta, 1.75, 2.5, 0.2)); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (48 + 3 * lay), -34 - 26 * lay + S(ta * 53 + phia(t)) * 0.9], k: 1.35, dai: 56 }, gian)
      },
      dung(x) {
        const nong = phu(x.sau, '#c4573d'), dat = san(x.sau, 800), g = x.el(x.sau, 'g'), nut = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), D = this.D, [, b] = this.LEU, G = this.GIAT
        for (const [k, tu, den] of [['muc', 0, G], ['trom', G, 99]]) x.vai[k].m.mon.find((q) => q.lop === 'cam' && !q.dong).sang = (t) => (t >= tu && t < den ? 1 : 0)
        nut.innerHTML = [['M330 900L262 926L240 914L176 948', 10], ['M400 912L380 954L410 976L394 996', 11], ['M510 900L584 930L606 916L668 946', 10], ['M380 954L330 972', 7], ['M584 930L598 972L640 990', 7]].map(([d, w]) => vach(d, '#6b5233', w, 'pathLength="1" stroke-dasharray="1 2"')).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), gian = khoang(ta, 2.7, 8.6, 0.6), lay = len(ta, 5.1, 0.85) * (1 - len(ta, 7.5, 0.9)); dat(h); nong(0.34 * gian + 0.3 * lay)
          const cao = (0.42 * gian + 0.58 * lay) * h; g.innerHTML = lay > 0.02 ? nguonLua(420, 900, 292, 560 * lay, ta, LUA) + nguonLua(420, 900, 226, 470 * lay, ta + 3, LUA_VANG) : ''
          ;[...nut.children].forEach((e, i) => { const k = kep((ta - [2.75, 2.8, 2.85, 5.3, 5.36][i]) / 0.16); e.style.display = k > 0 ? '' : 'none'; e.setAttribute('stroke-dashoffset', f((1 - k) * 100) / 100); e.style.opacity = f(khoang(ta, 0, D - 0.4, 0.5) * 100) / 100 })
          let d = bui(762, 884, (ta - 1.6) / 0.7, 2.2, -1, NEN_DAM) + bui(846, 806, (ta - b) / 0.7, 1.7, -1, NEN_DAM); for (let i = 0; i < 6; i++) { const u = ((ta * 1.7 + i * 0.37) % 1), X = [150, 250, 640, 700, 210, 590][i]; if (cao > 0.05) d += cham(X, f(904 + (i % 3) * 22 - 4 * (18 + 30 * cao) * u * (1 - u)), 6 + (i % 3) * 2.5, '#8a6a42') }
          const v = (ta - G) / 0.35; if (v > 0 && v < 1) d += [-60, -20, 20, 60].map((a) => { const r = 40 + 60 * v; return vach(`M${f(640 + r * C(((a - 90) * PI) / 180))} ${f(600 + r * S(((a - 90) * PI) / 180))}l${f(34 * (1 - v) * C(((a - 90) * PI) / 180))} ${f(34 * (1 - v) * S(((a - 90) * PI) / 180))}`, M.trang, 9) }).join('')
          tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 厌: đĩa rau bị đẩy ra hai lần ================= */
  const REN = [5.5, 5.76, 6.02, 6.28, 6.54]
  Object.assign(CANH, {
    厌: {
      lon: 6.1, dat: 962, D: 9.4, X(t) { const k = (a, d) => muot((t - a) / d); let X = 226 + 214 * k(1.05, 0.5) - 214 * k(2.55, 0.42) + 214 * k(4.05, 0.5); for (const n of REN) X += 69 * k(n, 0.2); return X },
      vai: { muc: { ai: 'mucxuc', x: 644, them: ['mieng -42:1.5 1.55 bi 2.5 luoi 3.15 bi 3.7 0 4.5 bi 6.95 hau 7.4 bi'] }, rau: { ai: 'diarau', x: 226, y: 912, lon: 0.46 } },
      dien: ['0.9 muc nhin rau', '1.5 muc mat lo 0.95', '2.45 muc mat chat 0.75', '3.2 muc mat lo 0.8', '3.2 muc nhin ta', '4 muc nhin rau', '4.05 muc mat tron 0.45', '4.5 muc mat lo 0.5', '5 muc mat ngu 1.8', '6.8 muc mat hoang 0.6', '7.4 muc mat ngu 1.7', '0.9 rau nhin muc', '1.15 rau mat vui 1.2', '2.5 rau mat hoang 0.7', '3.2 rau mat buon 0.85', '4.05 rau mat vui 0.95', '5.05 rau mat tron 0.45', '6.75 rau mat long 0.9', '7.65 rau mat buon 1.6', '8.4 rau nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.rau, r = vai.rau.m; r.x = this.X(ta); q.nhinRot *= 0.3
        for (const [t, s] of [[1.55, 1], [2.97, -1], [4.55, 1]]) { q.rot += s * 5 * rung(ta, t, 20, 6); q.q += 0.06 * rung(ta, t, 24, 6) } for (const [i, n] of REN.entries()) { q.dy -= 7 * xung(ta, n, n + 0.2); q.rot += (i % 2 ? 4 : -4) * xung(ta, n, n + 0.22) } q.q += 0.14 * khoang(ta, 7.6, 9.2, 0.45) + 0.08 * khoang(ta, 3.1, 4, 0.3)
        // Lần đầu ngả người né và đẩy ra; lần hai xoay cả người đi, chỉ liếc lại một cái rồi "hứ".
        p.rot += 7 * khoang(ta, 1.4, 3.1, 0.3) - 5 * xung(ta, 2.35, 3.05); p.dx += 3 * khoang(ta, 1.4, 2.5, 0.3); p.q -= 0.03 * khoang(ta, 1.4, 2.6, 0.3)
        const lung = khoang(ta, 4.62, 7.42, 0.3), he = khoang(ta, 6.78, 7.4, 0.12), kia = khoang(ta, 7.24, 9.2, 0.26); DO_CANH.quayLung(p, lung * (1 - 0.42 * he), 1); p.gy = tron(p.gy, 0.75, he); if (kia > 0) { p.gx = tron(p.gx, -6.4, kia); p.gy *= 1 - kia; p.nhinRot = 0 } p.rot += 6 * lung - 7 * kia; p.dx -= 5 * kia; p.q += 0.06 * rung(ta, 4.9, 18, 5) + 0.08 * rung(ta, 7.48, 18, 5); p.dy -= 6 * xung(ta, 6.78, 7) + 4 * xung(ta, 7.22, 7.48)
        // Quay đi mà vẫn giơ tay chặn trước mặt đĩa rau. Đĩa rau rón rén vòng sang bên kia thì quay phắt lại, chặn tay kia.
        const chan1 = khoang(ta, 4.75, 7.2, 0.3), chan2 = khoang(ta, 7.35, 9.1, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-61, -57 + 1.2 * S(ta * 2.2)], k: 0.55, dai: 58 }, chan1); p.tay.P = phaTay(p.tay.P, { c: [59 + 3 * rung(ta, 7.6, 16, 5), -57 + 1.2 * S(ta * 2.2)], k: 0.55, dai: 58 }, chan2)
      },
      dung(x) {
        const D = this.D, v = x.vai.muc.m, ban = sauLung(x.vai.rau); DO_CANH.datLung(v); ban.innerHTML = '<path d="M-20 806Q512 800 1044 806V1044H-20Z" fill="#d9b27c"/>' + vach('M-20 806Q512 800 1044 806', '#c4975a', 9) + E(0, 0, 176, 17, '#c4975a')
        const bong = ban.lastChild, tay = tayCong(x, 'muc'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          ban.setAttribute('transform', `translate(0 ${f(240 * (1 - kep(hien)))})`); const X = this.X(ta), p = the.muc, R = v.vaoRieng(p, [X + 158, 862]), day = khoang(ta, 2.2, 3.15, 0.24)
          bong.setAttribute('cx', f(X)); bong.setAttribute('cy', 912); tay(ta, the, D, { T: [[-20, -40], [-46, -18], [Math.max(R[0], -96), R[1]], day, 0.3] })
          const u = (ta - 2.6) / 0.5; g.innerHTML = u > 0 && u < 1 ? [0, 1, 2].map((i) => vach(`M${f(X + 200 + i * 6)} ${822 + i * 34}h${f(80 * (1 - u))}`, M.trang, 9)).join('') : ''
        }
      },
    },
  })

  /* ================= 惜: viên kem tuột khỏi ốc quế ================= */
  const HONG_KEM = '#eba0ae', HONG_DAM = '#d98496', ROI = [1.35, 2.75], KX0 = 772
  /** Dáng viên kem ở giây t: tròn, rơi thì dài ra, chạm đất bẹp, rồi chảy loang. */
  const danKem = (t) => { const b = kep((t - ROI[1]) / 0.12), c = muot((t - 3.2) / 4.8), W = tron(tron(24, 32, b), 54, c), H = tron(tron(46, 33, b), 13, c), n = b * (1 - c * 0.5); return outline([[0, -H], [W * 0.62, -H * 0.84], [W * 0.92, -H * 0.45], [W * (1 + 0.16 * n), -4 - 3 * (1 - b), 0.8], [W * 0.62, 1 - 1 * b], [W * 0.24, -1.5 * (1 - b)], [-W * 0.2, 1.5 * b], [-W * 0.66, -0.5], [-W * (1 + 0.12 * n), -4 - 3 * (1 - b), 0.8], [-W * 0.94, -H * 0.45], [-W * 0.6, -H * 0.86]]) }
  const matKem = (t) => tron(-24, -7, muot((t - 3.2) / 4.8)) + 5 * kep((t - ROI[1]) / 0.12) * (1 - muot((t - 3.2) / 4.8))
  Object.assign(NHAN_VAT, { vienkem: vat('Viên kem', 50, 46, danKem(0), { x: 8, y: -24, to: 1.3 }, () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: vach('M-13-39Q-19-35-20-27', '#f7ccd3', 4), sang: (t) => (t < ROI[1] ? 1 : 0) }], { mau: { mau: HONG_KEM }, mauMat: M.muc }) })
  Object.assign(CANH, {
    惜: {
      lon: 5.4, dat: 900, D: 9.4,
      /** Miệng ốc quế ở đâu, nghiêng bao nhiêu độ. */
      oc(t) { const v = muot((t - 1.55) / 1.05) * (1 - muot((t - 4.6) / 0.7)), n = len(t, 0.55, 0.5) * (1 - v); return [tron(tron(640, 604, n), 704, v), tron(tron(640, 690, n), 742, v), tron(tron(4, -18, n), 24, v)] },
      kem(t) { const [X, Y] = this.oc(Math.min(t, ROI[0])), u = kep((t - ROI[0]) / (ROI[1] - ROI[0])), w = u < 0.55 ? u * 0.78 : 0.429 + ((u - 0.55) / 0.45) ** 1.5 * 0.571; return u <= 0 ? [...this.oc(t), 0] : [tron(X, KX0, 1 - (1 - u) ** 1.7), Y - 60 * S(kep(u / 0.4) * PI) * 0.6 + (916 - Y) * w, tron(-16, 0, u) + 26 * S(u * PI)] },
      vai: { muc: { ai: 'mucxuc', x: 372, them: ['mieng -42:1.45 .6 leluoi 1.45 hato 3 luon 3.9 khoc 5 meo 7.9 meo', 'nuocmat 3.1 5.2 long 12.5 -62', 'nuocmat 4.9 8.9 giot 12.5 -62'] }, kem: { ai: 'vienkem', x: 640, y: 590, lon: 0.6 } },
      dien: ['0.3 muc nhin kem', '0.6 muc mat vui 0.75', '1.4 muc mat hoang 1.45', '2.85 muc mat tron 0.35', '3.15 muc mat long 5.6', '0.4 kem nhin muc', '0.7 kem mat vui 0.6', '1.4 kem mat tron 1.35', '2.8 kem mat chat 0.8', '3.7 kem nhin muc', '3.8 kem mat buon 2.4', '6.4 kem mat ngu 3'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.kem, k = vai.kem.m, [X, Y, g] = this.oc(ta), [KX, KY, kg] = this.kem(ta), roi = ta > ROI[0]; doiThan(k, danKem(ta)); k.x = KX; k.y = KY; q.rot += roi ? kg : g; q.nhinRot = 0; q.dat = ta > ROI[1] ? 1 : 0; q.gx *= 0.6; q.gy *= 0.5; q.q -= 0.12 * xung(ta, ROI[0], ROI[1]) - 0.1 * rung(ta, ROI[1] + 0.08, 22, 6); const oc = khoang(ta, 6.2, 7.5, 0.25), bam = len(ta, 0.4, 0.3) * (1 - len(ta, 8.7, 0.3)); p.gx = tron(p.gx, tron(kep((KX - 430) / 260, 0, 1), 1, oc), bam); p.gy = tron(p.gy, tron(kep((KY - 600) / 260, -0.4, 1), 0.1, oc), bam)
        // Nghiêng tới định liếm, rồi chồm theo, khuỵu xuống nhìn kem chảy.
        const chom = muot((ta - 1.5) / 0.9) * (1 - muot((ta - 4.4) / 0.8)); p.rot += 7 * khoang(ta, 0.55, 1.5, 0.35) + 21 * chom + 5 * len(ta, 4.6, 0.6) * (1 - len(ta, 8.8, 0.4)); p.nhinRot *= 0.4; p.dx += 17 * chom; p.q += 0.06 * xung(ta, 1.35, 1.7) + 0.13 * khoang(ta, 3.1, 9, 0.7) + 0.02 * Math.max(0, S(ta * 7)) * khoang(ta, 5, 8.6, 0.4)
        const r = (g * PI) / 180, C0 = [X - S(r) * 84, Y + C(r) * 84]; tayToi(vai, the, 'muc', 'P', C0, muot(ta / 0.5), { k: 0.5 }); p.tay.T = phaTay(p.tay.T, { c: [-50, -88], k: 0.9 }, khoang(ta, 1.4, 3, 0.2))
        matChay(vai, ta)
      },
      dung(x) {
        const dat = san(x.sau, 812), vung = sauLung(x.vai.kem), oc = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        const que = mien('M-46 0Q0-10 46 0L8 128Q0 138-8 128Z', '#d9a05a') + vach('M-34 24L22 82M-18 0L30 56M34 24L-22 82M18 0L-30 56', '#b97e3a', 5) + mien('M-52-8Q0-20 52-8V12Q0 24-52 12Z', '#e6b878'); x.vai.muc.m.g.after(oc)
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y, a] = this.oc(ta); dat(h); oc.innerHTML = tl(X, Y, h, a, que + (ta > ROI[0] ? E(6, -8, 26, 5, HONG_KEM) : '')); const c = muot((ta - 3) / 5); vung.innerHTML = ta > ROI[1] ? mien(outline([[KX0 - 90 - 110 * c, 914], [KX0 - 40, 902], [KX0 + 60, 900], [KX0 + 90 + 74 * c, 912], [KX0 + 60 + 60 * c, 926 + 8 * c], [KX0 - 20, 930 + 14 * c], [KX0 - 80 - 70 * c, 926 + 6 * c]]), HONG_DAM) : ''
          let d = toe(KX0, 905, (ta - ROI[1]) / 0.6, { mau: HONG_KEM, n: 9, cao: 120, rong: 190, r: 15 }); if (ta > ROI[0] && ta < ROI[1]) { const [KX, KY] = this.kem(ta), z = khoang(ta, ROI[0] + 0.1, ROI[1], 0.2); d += [-34, 0, 34].map((q, i) => vach(`M${f(KX + q - 8)} ${f(KY - 190 - (i === 1 ? 26 : 0))}v${f(-54 * z)}`, M.trang, 8, `opacity="${f(z * 10) / 10}"`)).join('') } g.innerHTML = d
        }
      },
    },
  })
  /** Mặt viên kem trôi thấp dần khi kem chảy. */
  function matChay(vai, ta) { const m = vai.kem.m; m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${f((i ? 1 : -1) * tron(8, 11, muot((ta - 3.2) / 4.8)))} ${f(matKem(ta))}) scale(1.3)`)) }

  /* ================= 怜: mèo con ướt trong thùng giấy, ô nghiêng sang ================= */
  const LONG = '#efe6d3', LONG_DAM = '#c9b99a', NGHIENG = 3
  Object.assign(NHAN_VAT, {
    meouot: vat('Mèo con ướt', 84, 96, outline([[0, -92], [20, -89], [35, -76], [39, -58], [32, -42], [25, -34], [31, -14], [32, 0, 0.6], [-32, 0, 0.6], [-31, -14], [-25, -34], [-32, -42], [-39, -58], [-35, -76], [-20, -89]]), { x: 15, y: -60, to: 1.75 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -80], ve: '<g></g>', song: (g, t) => { const k = len(t, NGHIENG + 1.1, 0.4); g.innerHTML = [-1, 1].map((s) => `<g transform="translate(${s * 26} -80) rotate(${f(s * tron(74, 8, nay(k) || 0))}) scale(${s} 1)">${mien('M-15 5C-12-14-2-27 5-34C13-24 17-8 14 8Z', LONG, `stroke="${LONG}" stroke-width="3" stroke-linejoin="round"`)}${mien('M-6 2C-5-10 1-19 5-24C9-17 10-6 8 3Z', '#e8a9a0')}</g>`).join('') } },
      { lop: 'ao', thu: 1, goc: [0, -80], ve: mien('M4-96C22-96 44-84 44-60C30-62 14-74 4-96Z', LONG_DAM) + mien('M-40-26C-24-30-18-14-20 4H-40Z', LONG_DAM) },
      { lop: 'mat', thu: 1, goc: [0, -50], theo: 1, ve: mien('M-4.500-52.500H4.500L0-47Z', '#d98482') + vach('M0-47V-44M0-44Q-4-40.500-8-43M0-44Q4-40.500 8-43', '#7a6a52', 1.8) + vach('M22-50L36-52M22-46L35-44M-22-50L-36-52M-22-46L-35-44', '#a99a7f', 1.7) },
      { lop: 'truoc', thu: 1, goc: [0, -90], ve: mien('M-13-90C-11-80-9-76-5-73C-5-79-3-83-1-85C1-79 4-75 8-73C7-80 10-85 13-90Z', LONG_DAM) },
    ], { mau: { mau: LONG }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    怜: {
      lon: 4.95, dat: 890, D: 9.6, MEO: 748,
      /** Bàn tay cầm ô ở đâu, ô nghiêng bao nhiêu độ. */
      o(t) { const u = muot((t - NGHIENG) / 0.9); return [tron(452, 560, u), tron(566, 566, u) + 4 * S(t * 2), tron(-3, 27, u) + 1.4 * S(t * 1.7) + 5 * rung(t, NGHIENG + 0.85, 10, 4)] },
      vai: { meo: { ai: 'meouot', x: 748, y: 862, lon: 0.6 }, muc: { ai: 'mucxuc', x: 306, them: ['mieng -42:1.35 1.6 meo 3.8 0 4.6 cuoi 9 0', 'mohoi 4.1 9 lan'] } },
      dien: ['0.8 muc nhin meo', '1.35 muc mat long 3', '4.7 muc mat vui 1.5', '6.4 muc mat long 1.2', '7.9 muc mat vui 1.3', '0.9 meo nhin muc', '1.1 meo mat buon 2.8', '3.95 meo nhin len', '4 meo mat tron 0.5', '4.7 meo nhin muc', '5.3 meo mat vui 1.3', '6.8 meo mat long 1', '8 meo mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.meo, u = muot((ta - NGHIENG) / 0.9) * (1 - len(ta, 9, 0.4)), run = khoang(ta, 0.9, 4.6, 0.4); q.dat = 0; q.dx += 1.1 * S(ta * 47) * run; q.q += 0.05 * run; q.rot += 5 * khoang(ta, 5.2, 9, 0.5); q.nhinRot *= 0.5
        p.rot += 8 * u + 3 * khoang(ta, 1.3, 3, 0.5); p.nhinRot *= 0.4; p.dx += 5 * u; p.gy = tron(p.gy, 0.35, khoang(ta, 0.9, 9, 0.3)); p.q += 0.04 * xung(ta, 2.6, 3.1)
        const [X, Y] = this.o(ta); tayToi(vai, the, 'muc', 'P', [X, Y + 14], muot(ta / 0.5) * (1 - len(ta, this.D - 0.35, 0.3)), { k: 0.55 })
      },
      dung(x) {
        const D = this.D, troi = phu(x.sau, '#c3d0d5'), dat = san(x.sau, 838, '#9ba79a'), g0 = x.el(x.sau, 'g'), that = x.vai.meo.m, m = x.vai.muc.m; for (const v of [that, m]) v.g.style.setProperty('--giay', '#c3d0d5'); m.bong.style.fill = that.bong.style.fill = '#84917f'
        g0.innerHTML = mien('M586 730L900 724L916 760H574Z', '#8f6234') + E(748, 916, 210, 20, '#84917f'); let oo = [0, 0, 0], dau = [0, 0], hop0 = 0
        const trong = (X) => { const [ox, oy, g] = oo, r = (g * PI) / 180, co = C(r), si = S(r), cx = ox + 380 * si, w = 232; let y = 1e4; for (let i = 0; i < 1; i++) { const d = (X - (cx - 40 * si)) / (w * co); if (Math.abs(d) < 1) { const lx = d * w, ly = -206 - 174 * Math.sqrt(1 - d * d); y = oy + lx * si + ly * co } } return y }
        const che = (X) => { const a = trong(X), d = (X - dau[0]) / 118, b = Math.abs(d) < 1 ? dau[1] + 120 * d * d : 1e4, e = (X - 748) / 116, c = Math.abs(e) < 1 ? 595 + 60 * e * e : Math.abs(X - 748) < 170 ? 740 : 1e4; return Math.min(a, b, c, 868 + ((X * 7) % 90)) }
        const mua = DO_CANH.mua(x.sau, { y1: 990, n: 64, mau: '#7fa9c4', che }), nhay = x.el(x.sau, 'g'), thung = x.el(x.truoc, 'g'), o = x.el(x.truoc, 'g'), b2 = x.el(x.truoc, 'g'), ban = x.el(x.truoc, 'g', { fill: 'var(--muc)' })
        thung.innerHTML = mien('M584 760L596 922Q748 930 902 921L914 759Q748 768 584 760Z', '#c08d55') + mien('M584 760L536 812L556 822L590 800Z', '#d3a46c') + mien('M914 759L962 808L944 820L908 798Z', '#d3a46c') + mien('M724 763H776V812Q750 806 724 812Z', '#e2c08e') + vach('M584 760Q748 768 914 759', '#a3733f', 7) + `<g>${[-62, 62].map((s) => mien(`M${748 + s - 25} 772C${748 + s - 27} 744 ${748 + s + 27} 744 ${748 + s + 25} 772C${748 + s + 22} 788 ${748 + s - 22} 788 ${748 + s - 25} 772Z`, LONG, `stroke="#a3733f" stroke-width="3"`) + vach(`M${748 + s - 7} 766V780M${748 + s + 7} 766V780`, LONG_DAM, 3.5)).join('')}</g>`
        o.innerHTML = oMo(M.son, '#d9503f')
        return (ta, the, { hien }) => {
          const h = kep(hien), run = khoang(ta, 0.9, 4.6, 0.4); troi(h); dat(h); for (const e of [g0, thung]) { e.style.opacity = h; e.setAttribute('transform', e === thung ? `translate(${f(0.9 * S(ta * 47) * run)} 0)` : '') }
          oo = this.o(ta); dau = m.raSan(the.muc, [0, -124]); mua(ta, khoang(ta, 0.45, D - 0.2, 0.5)); o.setAttribute('transform', `translate(${f(oo[0])} ${f(oo[1])}) rotate(${f(oo[2])}) scale(${so(h)})`)
          // Ngón tay vòng qua cán ô.
          ban.innerHTML = h > 0.6 ? tl(oo[0], oo[1] + 12, 1, oo[2], '<path d="M-22 4C-24-12 16-16 20-4C22 8-20 16-22 4Z"/>') : ''
          // Nước bắn: trên ô, trên đầu mực sau khi ô đã sang bên kia, trên đầu mèo lúc chưa có ô.
          let d = ''; for (let i = 0; i < 9; i++) { const u = (ta * 2.3 + i * 0.381) % 1, n = Math.floor(ta * 2.3 + i * 0.381), k = ((n * 0.618 + i * 0.37) % 1) * 2 - 1, bat = i < 3 ? 1 : i < 6 ? len(ta, 3.6, 0.3) : 1 - len(ta, 3.3, 0.3); if (bat < 0.1) continue; const X = i < 3 ? oo[0] + 380 * S((oo[2] * PI) / 180) + k * 190 : i < 6 ? dau[0] + k * 70 : 748 + k * 100, Y = i < 3 ? trong(X) : i < 6 ? dau[1] + 90 * k * k : 600 + 50 * k * k; if (Y > 2000) continue; d += [-1, 1].map((s) => cham(f(X + s * 30 * u), f(Y - 36 * S(u * PI) - 4), f(8.5 * (1 - u)), '#e8f3f8')).join('') } b2.innerHTML = kep(hien) > 0.9 ? d : ''
          const w = khoang(ta, 4.4, D - 0.3, 1.2); nhay.innerHTML = E(306, 902, 210 * w, 20 * w, '#7fa9c4') + E(270, 897, 70 * w, 5 * w, '#cfe3ee')
        }
      },
    },
  })

  /* ================= 怪: con cá đi giày ================= */
  const CA = '#e07b3c', CA_DAM = '#b9552a', XMUC = (t) => 724 - 344 * muot((t - 3.8) / 0.85) + 122 * muot((t - 6) / 1.2), XCA = (t) => (t < 2.5 ? 228 + 44 * muot((t - 0.9) / 1.5) : t < 3.7 ? 272 : 272 + 280 * (t < 4 ? (t - 3.7) ** 2 / 0.6 : t - 3.85)), SCA = 2.75
  const dangDi = (t) => khoang(t, 0.9, 2.4, 0.15) + (t > 3.7 ? muot((t - 3.7) / 0.2) : 0), nganMu = (t) => khoang(t, 2.55, 3.7, 0.28)
  Object.assign(NHAN_VAT, {
    cadigiay: vat('Con cá đi giày', 134, 128, outline([[54, -84], [45, -102], [22, -114], [-4, -112], [-24, -98], [-34, -89], [-48, -108], [-66, -120, 0.5], [-66, -100], [-60, -84], [-67, -68], [-68, -48, 0.5], [-48, -60], [-34, -77], [-24, -68], [-2, -54], [24, -53], [45, -65]]), { giua: 31, x: 11.5, y: -87, to: 1.6 }, () => [
      { lop: 'sau', thu: 0, goc: [4, -56], ve: '<g></g>', song: (g, t) => { // hai chân bước theo quãng đường, bàn chân chạm đất thì đứng yên
        const n = dangDi(t), q = XCA(t) / SCA / 46; g.innerHTML = [1, 0].map((j) => { const u = (q + j * 0.5) % 1, bay = u > 0.5, v = (u % 0.5) * 2, x = 6 + (j ? 4 : -4) + (bay ? tron(-1, 1, muot(v)) : tron(1, -1, v)) * 11.5 * n, y = -5 - (bay ? S(v * PI) * 11 * n : 0), r = bay ? tron(22, -16, v) * n : 0, hx = j ? 9 : 1; return vach(`M${hx}-60Q${f((hx + x) / 2 + 5 + (bay ? 6 * S(v * PI) * n : 0))} ${f((y - 60) / 2)} ${f(x)} ${f(y - 5)}`, j ? '#a04a22' : CA_DAM, 6.5) + `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)})">${vach('M0-9V-4', M.trang, 7.5)}${mien('M-7-6C-7-9 5-9 6-6C10-4 18-4 19 1V5H-8Z', j ? '#23446a' : M.cham)}${vach('M-8 4.500H19', M.muc, 2.6)}${vach('M5-5L8-2.500', M.trang, 1.6)}</g>` }).join('') } },
      { lop: 'sau', thu: 1, goc: [-6, -104], ve: mien('M8-108C2-124-14-130-28-124C-22-116-22-106-26-94Z', CA_DAM) },
      { lop: 'ao', thu: 0, goc: [0, -80], ve: mien('M4-124C-6-108-6-66 4-44H-9C-18-66-18-108-9-124Z', M.trang) + mien('M60-70C40-56 14-54 2-58V-40H60Z', '#f3b489') },
      { lop: 'truoc', thu: 2, goc: [26, -110], ve: '<g></g>', song: (g, t) => { const k = nganMu(t), x = tron(20, 44, k), y = tron(-111, -134, k), r = tron(9, 34, k) + 3 * S(t * 7) * dangDi(t); g.innerHTML = tl(x, y, 1, r, mien('M-17 0C-17-20-10-25 0-25C10-25 17-20 17 0Z', M.muc) + mien('M-16.500-7Q0-3 16.500-7V-1H-17Z', M.son) + mien('M-27 1C-27-4 27-4 27 1C25 5-25 5-27 1Z', M.muc)) + (k > 0.01 ? mien(khucTua([2, -74], [tron(16, 36, k), tron(-60, -80, k)], [tron(12, x + 13, k), tron(-68, y + 6, k)], rongTay(4.5, 3.6, 3)), CA_DAM) : mien('M2-80C12-80 16-70 12-62C4-62-4-68 2-80Z', CA_DAM)) } },
      { lop: 'than', thu: 2, goc: [22, -60], ve: mien('M22-60L10-67V-52Z', M.son) + mien('M22-60L34-67V-52Z', M.son) + cham(22, -60, 3.4, '#9c2b21') },
      { lop: 'mat', thu: 2, goc: [46, -74], theo: 0.6, ve: vach('M43-74Q48-71 52-75', '#7a3516', 2.4) },
    ], { mau: { mau: CA } }),
  })
  Object.assign(CANH, {
    怪: {
      lon: 5.1, dat: 930, D: 9.6, vai: { ca: { ai: 'cadigiay', x: 228, y: 838, lon: 0.539, cuoi: { x: 1260 } }, muc: { ai: 'mucxuc', x: 724, them: ['mieng -42:1.35 1.5 hau 4 0 5.5 ha 7.6 ngang 9.1 0'] } },
      dien: ['0.5 ca nhin phai', '2.5 ca nhin muc', '2.75 ca mat vui 0.8', '3.7 ca nhin phai', '0.85 muc nhin ca', '1.45 muc mat tron 1.7', '4.3 muc mat chat 1.05', '5.4 muc mat hoang 2', '7.5 muc nhin ta', '7.6 muc mat do 0.95'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ca, X = XCA(ta), n = dangDi(ta), pha = (X / SCA / 46) * 2 * PI; vai.ca.m.x = X; q.nhinRot *= 0.4; q.dy -= Math.abs(S(pha)) * 3.4 * n; q.rot += 2.6 * S(pha) * n + 7 * nganMu(ta); q.gy *= 0.5
        // Mắt mực bám theo cá; giữa chừng dụi mắt, nhìn lại vẫn còn đó thì nghiêng hẳn đầu.
        const bam = khoang(ta, 0.9, 7.5, 0.25), MX = XMUC(ta), k = kep((X - MX) / 330, -1, 1); p.gx = tron(p.gx, k, bam); p.gy = tron(p.gy, 0.15, bam); p.nhinRot = 3 * p.gx; p.dy -= 7 * xung(ta, 1.42, 1.72); p.q -= 0.05 * rung(ta, 1.6, 16, 5); p.rot += 15 * khoang(ta, 5.6, 7.6, 0.45) - 6 * khoang(ta, 2.4, 3.8, 0.35); datChan(vai, the, 'muc', MX, 930, MX, khoang(ta, 3.8, 4.65, 0.12) + khoang(ta, 6, 7.2, 0.15)); p.dx += S(ta * 26) * khoang(ta, 4.6, 5.3, 0.12)
        p.dy -= 6 * xung(ta, 5.4, 5.68)
      },
      dung(x) {
        const D = this.D, dat = san(x.sau, 786), tay = tayCong(x, 'muc'), g = x.el(x.truoc, 'g'), ca = x.vai.ca.m; ca.bong.style.fill = NEN_DAM; x.vai.muc.m.bong.style.fill = NEN_DAM
        return (ta, the, { hien }) => {
          dat(hien); const dui = khoang(ta, 4.25, 5.4, 0.2), w = ta * 21, q = (s) => [[s * 22, -40], [s * 46, -46], [s * (13 + 2.6 * S(w + (s > 0 ? 0 : 1))), -60 + 2.6 * C(w + (s > 0 ? 0 : 1))], dui, 0.35]; tay(ta, the, D, { T: q(-1), P: q(1) })
          g.innerHTML = dauHoi(812, 330, nay((ta - 7.65) / 0.35) * muot((D - 0.15 - ta) / 0.25), '?', 290, 10 + 4 * S(ta * 3))
        }
      },
    },
  })

  /* ================= 愁: chống cằm thở dài, đám mây đen thở theo ================= */
  const THO = [1.4, 3.65, 5.9], MAY_CHAM = 6.9
  /** Làn hơi thở dài: mấy cụm trôi ra theo hướng s rồi tan, u chạy 0…1. */
  const hoiTho = (x, y, u, co = 1, s = -1, mau = M.trang) => (u <= 0 || u >= 1 ? '' : [[0, 0, 1], [30, -17, 0.86], [56, 3, 0.74], [26, 15, 0.8], [82, 1, 0.42]].map(([lui, cao, r]) => { const v = kep(u * 1.3), q = 0.45 + 0.75 * v; return cham(f(x + s * (190 * (1 - (1 - v) ** 2) - lui * q + 20) * co), f(y + (cao * q - 42 * v * v) * co), f((10 + 20 * v) * r * co * kep((1 - u) / 0.4)), mau) }).join(''))
  Object.assign(CANH, {
    愁: {
      lon: 5.6, dat: 952, D: 9.3, vai: { may: { ai: 'mayxam', x: 610, y: 288, lon: 0.265 }, muc: { ai: 'mucxuc', x: 600, them: [`mieng -42:1.35 .9 meo ${THO.map((t) => `${t + 0.45} hau ${t + 1.35} meo`).join(' ')} 8.9 0`] } },
      dien: ['0.7 muc nhin xuongtrai', '1.1 muc mat buon 7.7', ...THO.map((t) => `${t + 0.45} muc mat ngu 0.95`), '6.95 muc nhin len', '7 muc mat lo 1.7', '8.8 muc nhin ta', '0.8 may nhin muc', '7.2 may nhin ta'],
      sua(the, ta) {
        const p = the.muc, q = the.may, het = 1 - len(ta, 8.75, 0.45); q.dat = 0; q.nhinRot = 0; p.nhinRot *= 0.3; q.dy += 4 * S(ta * 1.5) * (1 - len(ta, MAY_CHAM - 0.4, 0.4))
        // Mỗi lần thở: hít vào phồng lên một chút, thở ra thì người xẹp thêm một nấc, đám mây xẹp theo sau.
        for (const t of THO) { p.q += (-0.05 * xung(ta, t - 0.15, t + 0.75) + 0.045 * len(ta, t + 0.45, 0.9)) * het; q.q += -0.09 * xung(ta, t + 0.35, t + 1) + 0.13 * xung(ta, t + 0.85, t + 1.8); q.dy += 7 * len(ta, t + 0.9, 0.8) * het }
        p.rot += 6 * khoang(ta, 0.6, 9, 0.5); p.dx += 2 * khoang(ta, 0.6, 9, 0.5)
        // Cuối cùng đám mây mệt quá, ngồi bệp lên đầu mực.
        const ngoi = len(ta, MAY_CHAM - 0.35, 0.35) * het; q.dy += 52 * ngoi; q.q += 0.17 * ngoi + 0.12 * rung(ta, MAY_CHAM, 16, 5); q.dx += 26 * ngoi; q.rot += 6 * ngoi; p.q += 0.06 * rung(ta, MAY_CHAM, 16, 5) + 0.03 * ngoi
      },
      dung(x) {
        const D = this.D, g = x.el(x.sau, 'g'), ban = x.el(x.truoc, 'g'), tay = tayCong(x, 'muc'), cam = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), v = x.vai
        g.innerHTML = hop(74, 178, 372, 640, 14, M.trang) + hop(98, 202, 348, 598, 4, '#aebdc4') + mien('M98 540Q160 500 230 534T348 516V598H98Z', '#8fa19c') + '<g></g>' + vach('M223 202V598M98 392H348', M.trang, 18) + hop(54, 622, 392, 662, 10, M.trang) + vach('M66 664H380', '#cdbfa3', 7)
        const mua = DO_CANH.mua(g.children[3], { x0: 100, x1: 350, y0: 200, y1: 590, n: 12, mau: '#7f97a4', che: (X) => (X > 104 && X < 342 ? 590 : 0) })
        ban.innerHTML = '<path d="M-20 806Q512 800 1044 806V1044H-20Z" fill="#d9b27c"/>' + vach('M-20 806Q512 800 1044 806', '#c4975a', 9)
        return (ta, the, { hien }) => {
          const h = kep(hien); g.style.opacity = h; ban.setAttribute('transform', `translate(0 ${f(240 * (1 - h))})`); mua(ta, 0.9)
          // Một tay chống cằm, tay kia gõ ngón lên bàn.
          const z = khoang(ta, 0.55, D - 0.3, 0.4), go = Math.max(0, S(ta * 7)) ** 4 * khoang(ta, 2.9, 3.6, 0.2); tay(ta, the, D, { T: [[-22, -42], [-52, -17], [-8, -29 - 3 * go], z, 0.25] })
          // Tay chống cằm: khuỷu tì trên bàn, cẳng tay dựng lên, bàn tay áp má.
          const p = the.muc, c0 = p.tay.P.c, K = giua([33, -26], [30, -17], z), B = giua(c0, [20.5, -50], z), hinh = `M${f(K[0])} ${f(K[1])}L${f(B[0])} ${f(B[1])}`; theo(cam, v.muc.m, p, ta, D); cam.style.display = z > 0.02 ? '' : 'none'; cam.innerHTML = vach(hinh, 'var(--giay)', 12.4) + E(B[0] - 1.5, B[1] - 2, 9.2, 7.4, 'var(--giay)', `transform="rotate(-58 ${f(B[0])} ${f(B[1])})"`) + vach(hinh, 'var(--muc)', 8.2) + E(B[0] - 1.5, B[1] - 2, 7.2, 5.4, 'var(--muc)', `transform="rotate(-58 ${f(B[0])} ${f(B[1])})"`); if (z > 0.02) p.tay.P = { c: [14, -40], k: 0.1, dai: 1, nghi: false }
          const M1 = v.muc.m.raSan(the.muc, [-8, -41]), M2 = v.may.m.raSan(the.may, [-84, -24]); let d = THO.map((t) => hoiTho(M1[0], M1[1], (ta - t - 0.5) / 1.5, 1.15) + hoiTho(M2[0], M2[1], (ta - t - 1) / 1.3, 0.62)).join('')
          if (ta > MAY_CHAM) for (let i = 0; i < 5; i++) { const u = ((ta - MAY_CHAM) * 1.25 + i * 0.41) % 1, a = v.may.m.raSan(the.may, [-62 + i * 31, -2]); d += giot(a[0], a[1] + 200 * u * u, 11 * kep(u / 0.15) * kep((1 - u) / 0.2) * khoang(ta, MAY_CHAM + 0.2, D - 0.4, 0.3)) } tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 悲: tàu chở bạn đi xa dần ================= */
  /** Đường ray: từ gần (u = 0) tới chân trời (u = 1). KT: cỡ nhỏ dần theo khoảng cách. */
  const RAY = (u) => { const v = 1 - u; return [v * v * 430 + 2 * u * v * 860 + u * u * 905, v * v * 786 + 2 * u * v * 776 + u * u * 556] }, U0 = 0.4, UT = (t) => { const a = kep((t - 1.25) / 4.6); return tron(U0, 0.955, 0.75 * a ** 1.25 + 0.25 * muot(a)) }, KT = (u) => ((1 - u) / (1 - U0)) ** 1.05, coRay = (u) => Math.min(1, (1 - u) / (1 - U0)), noi = (P) => 'M' + P.map((q) => q.map(f).join(' ')).join('L')
  Object.assign(NHAN_VAT, {
    tauhoa: vat('Tàu hoả', 200, 78, goc([[-98, -60, 9], [-44, -60, 9], [-43, -22, 2], [-37, -22, 2], [-36, -60, 9], [14, -60, 9], [15, -22, 2], [22, -22, 2], [22, -72, 5], [50, -72, 5], [50, -54, 3], [73, -54, 2], [71, -74, 3], [87, -74, 3], [85, -53, 2], [97, -44, 10], [97, -12, 4], [88, 0, 6], [28, 0, 6], [18, -12, 3], [6, 0, 6], [-28, 0, 6], [-40, -12, 3], [-52, 0, 6], [-88, 0, 6], [-98, -12, 4]]), { giua: 74, x: 9, y: -34, to: 1.5 }, () => {
      const banh = [[-82, 8], [-60, 8], [-23, 8], [0, 8], [34, 10.5], [58, 10.5], [82, 8]], toa = (a) => mien(goc([[a, -60, 9], [a + 54, -60, 9], [a + 54, -13, 3], [a, -13, 3]]), M.ngoc) + mien(goc([[a - 1, -62, 6], [a + 55, -62, 6], [a + 55, -54, 2], [a - 1, -54, 2]]), '#2b655e') + vach(`M${a + 2}-22H${a + 52}`, M.nghe, 3)
      return [{ lop: 'than', thu: 0, goc: [0, -20], ve: mien('M-98-13H98V-4H-98Z', '#3a3a40') + toa(-98) + toa(-37) + mien(goc([[21, -73, 4], [51, -73, 4], [51, -66, 2], [21, -66, 2]]), M.chamDam) + hop(28, -62, 44, -46, 2, '#d3e4e4') + mien(goc([[69, -76, 2], [89, -76, 2], [88, -70, 1], [70, -70, 1]]), M.chamDam) + vach('M52-22H96', M.son, 4) + [-32, -14, 4].map((a) => hop(a - 4, -49, a + 8, -33, 2, '#d3e4e4')).join('') + hop(-91, -51, -59, -31, 3, '#d3e4e4') + hop(-55, -49, -48, -33, 2, '#d3e4e4') },
        { lop: 'than', thu: 1, goc: [0, 0], ve: '<g></g>', song: (g, t) => { const a = UT(t) * 5200; g.innerHTML = banh.map(([X, r]) => cham(X, -r + 1, r, '#26262b') + cham(X, -r + 1, r * 0.55, '#8f9592') + `<g transform="translate(${X} ${-r + 1}) rotate(${f(a)})">${vach(`M${f(-r * 0.6)} 0H${f(r * 0.6)}`, '#26262b', 2)}</g>`).join('') } },
        // Người bạn thò đầu ra cửa sổ toa cuối, vẫy tay.
        { lop: 'than', thu: 2, goc: [-74, -32], ve: '<g></g>', song: (g, t) => { const w = S(t * 9) * 8; g.innerHTML = `<g transform="translate(-77 -26) scale(.37)"><path d="${THAN_BAN}" fill="${M.muc}" stroke="${GIAY}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"/>${[-1, 1].map((s) => mien(`M${s * 13 - s * 6}-66L${s * 13 + s * 6.5}-60.500A6.600 6.600 0 0 ${s > 0 ? 1 : 0} ${s * 13 - s * 6}-66Z`, M.trang)).join('')}</g>` + mien(khucTua([-68, -42], [-57, -50], [-56 + w, -78], (u) => 2.4 - 0.7 * u + 0.8 * Math.exp(-(((u - 0.92) / 0.16) ** 2))), M.muc, `stroke="${GIAY}" stroke-width="2.4" paint-order="stroke"`) + hop(-93, -35.5, -57, -30, 2, '#2b655e') } }]
    }, { mau: { mau: '#4a6f9c' } }),
  })
  const THAN_BAN = mantle({ seed: 7 })
  Object.assign(DO_THEM, {
    /** khantaytrang P: khăn tay trắng viền hồng, bay phần phật trong tay. */
    khantaytrang: (k, tay = 'P') => [{ lop: 'cam', thu: 1, tay, ve: '<g></g>', song: (g, t) => { const s = phia(tay), P = (u, v) => [s * (-2 + 34 * u + 5 * v), -10 + 25 * v + (4 * S(u * 4 - t * 8) + 9 * u) * (0.4 + u * 0.6)], L = []; for (let i = 0; i <= 5; i++) L.push([...P(i / 5, 0), i % 5 ? 1 : 0.2]); for (let i = 5; i >= 0; i--) L.push([...P(i / 5, 1), i % 5 ? 1 : 0.2]); g.innerHTML = mien(outline(L), M.trang) + vach(noi([0, 1, 2, 3, 4, 5].map((i) => P(i / 5, 0.84))), M.hongNhat, 2) + cham(s, 0, 5, 'var(--muc)') } }],
  })
  Object.assign(CANH, {
    悲: {
      lon: 5.1, dat: 944, D: 9.6, vai: { tau: { ai: 'tauhoa', x: 712, y: 739, lon: 0.56 }, muc: { ai: 'mucxuc', x: 240, the: { T: 'ep' }, them: ['khantaytrang P', 'mieng -42:1.4 1.2 luon 4.9 khoc 7.5 luon 9.2 0', 'nuocmat 1.35 9 dong 12.5 -62'] } },
      dien: ['0.5 muc nhin tau', '1.1 muc mat long 3.75', '4.85 muc mat chat 2.65', '7.5 muc mat buon 1.6', '0.8 tau nhin phai'],
      sua(the, ta, vai) {
        const u = UT(ta), T = vai.tau.m, q = the.tau; [T.x, T.y] = RAY(u); q.hien = KT(u); q.dat = 0; q.nhinRot = 0; q.dy -= Math.abs(S(ta * 11)) * 0.9 * khoang(ta, 1.3, 5.8, 0.4); q.q += 0.03 * xung(ta, 1, 1.35)
        const p = the.muc, nhin = khoang(ta, 0.5, 4.9, 0.3) + khoang(ta, 7.4, 9.1, 0.3); p.gx = tron(p.gx, 0.95, nhin); p.gy = tron(p.gy, -0.05, nhin); p.nhinRot *= 0.6
        // Vẫy khăn theo tàu; tàu khuất thì khăn rủ xuống, đứng nấc một mình; rồi đưa khăn chấm nước mắt.
        const vay = khoang(ta, 0.7, 4.95, 0.4), nac = khoang(ta, 4.9, 7.7, 0.35), lau = khoang(ta, 7.7, 8.9, 0.3), co = Math.max(0, S(ta * 8.5)) * nac
        p.tay.P = phaTay(p.tay.P, { c: [47, -31], k: 1 }, khoang(ta, 4.4, 9.5, 0.4)); p.tay.P = phaTay(p.tay.P, { c: [50 + 12 * S(ta * 6.2), -121 + 4 * C(ta * 12.4)], k: 0.8, dai: 92, tre: 5 * S(ta * 6.2 - 0.9) }, vay); p.tay.P = phaTay(p.tay.P, { c: [13 + 1.5 * S(ta * 10), -52 + 2 * C(ta * 10)], k: 1.3, dai: 58, tr: 1 }, lau)
        p.rot += (4 + 2 * S(ta * 6.2 - 0.5)) * vay - 3 * nac; p.q += 0.1 * nac + 0.035 * co + 0.07 * lau; p.dy -= 2.2 * co
      },
      dung(x) {
        const D = this.D, xa = x.el(x.sau, 'g'), khoi = x.el(x.sau, 'g'), ke = sauLung(x.vai.muc), nen = x.el(ke, 'g'), vung = x.el(ke, 'g')
        const ria = (day, lech) => [[-20, 789 + day], ...Array.from({ length: 13 }, (_, i) => { const [X, Y] = RAY(i / 12), k = coRay(i / 12); return [X + lech * k, Y + day * k] })]
        xa.innerHTML = '<path d="M-20 562Q512 548 1044 562V1044H-20Z" fill="#cdbb8f"/>' + mien(noi([...ria(-27, -6), ...ria(27, 6).reverse()]) + 'Z', '#a88f64')
          + Array.from({ length: 22 }, (_, i) => { const [X, Y] = i < 7 ? [i * 62 - 6, 789] : RAY((i - 7) / 15), k = i < 7 ? 1 : coRay((i - 7) / 15); return vach(`M${f(X)} ${f(Y - 20 * k)}V${f(Y + 20 * k)}`, '#7d5b36', 12 * k) }).join('') + vach(noi(ria(-11, -3)), '#6f6a62', 5) + vach(noi(ria(11, 3)), '#6f6a62', 5)
        nen.innerHTML = '<path d="M-20 836H1044V1044H-20Z" fill="#dccfb4"/>' + mien('M-20 832H1044V852H-20Z', '#a99a7c') + vach('M-20 878H1044', M.nghe, 12); x.vai.muc.m.bong.style.fill = '#c3b494'
        return (ta, the, { hien }) => {
          const h = kep(hien); xa.style.opacity = h; nen.setAttribute('transform', `translate(0 ${f(220 * (1 - h))})`)
          let d = ''; for (let i = 0; i < 22; i++) { const t0 = 0.95 + i * 0.24, u = (ta - t0) / 1.7; if (u <= 0 || u >= 1) continue; const k = KT(UT(t0)), [X, Y] = RAY(UT(t0)); d += cham(f(X + (226 - 60 * u + 10 * S(i * 2.4)) * k), f(Y - (223 + 120 * u) * k), f((14 + 26 * u) * k * kep((1 - u) / 0.5) + 1), M.trang) } khoi.innerHTML = d
          const w = len(ta, 3.4, 4) * (1 - len(ta, D - 0.5, 0.4)); vung.innerHTML = E(240, 956, 215 * w, 21 * w, '#7cc0e4') + E(178, 951, 60 * w, 4.5 * w, '#cfe8f4')
        }
      },
    },
  })

  /* ================= 怨: chờ dưới mưa, bạn tới muộn ================= */
  const TOI = 2.65, XB = (t) => tron(1320, 816, muot((t - TOI) / 0.85)) - 40 * muot((t - 6.15) / 0.5)
  Object.assign(DO_THEM, {
    /** Phồng má dỗi: 'dophong a b'. */
    dophong: (k, a, b) => [{ lop: 'sau', thu: 0, vien: 1, goc: [0, -44], ve: cham(-24, -44, 13.5, 'var(--muc)') + cham(24, -44, 13.5, 'var(--muc)'), dong: (t) => `translate(0 -44) scale(${so(tron(0.7, 1, nay((t - a) / 0.3) * muot((b - t) / 0.3) * (1 + 0.05 * S(t * 5))))}) translate(0 44)` }, { lop: 'mat', thu: 0, goc: [0, -45], theo: 0.9, duoiMat: 1, ve: E(-21, -46, 7.5, 5, '#e0503f') + E(21.6, -46.5, 7.5, 5, '#e0503f'), sang: (t) => 0.8 * khoang(t, +a, +b, 0.4) }],
  })
  Object.assign(CANH, {
    怨: {
      lon: 5.15, dat: 900, D: 9.7,
      vai: { ban: { ai: 'mucxuc', x: 816, y: 878, lon: 0.84, rieng: 1, them: ['mieng -42:1.3 3.4 cuoito 4 meo 8.9 0', 'mohoi 3.6 8.6'] }, muc: { ai: 'mucxuc', x: 408, them: ['mieng -42:1.35 1 meo 3.55 ha 3.8 ngang 3.95 ha 4.2 ngang 4.35 bi 9.2 0', 'dophong 4.55 9.2', 'mohoi 1 6.6'] } },
      dien: ['0.6 muc nhin trentrai', '1.1 muc mat lo 1.7', '3 muc nhin ban', '3 muc mat gian 1.6', '4.75 muc mat gian 0.35', '5.1 muc mat ngu 1.15', '6.35 muc mat lo 0.85', '7.3 muc mat ngu 1.7', '2.6 ban nhin muc', '3.35 ban mat vui 0.5', '3.95 ban mat tron 0.6', '4.6 ban mat buon 3.9', '5 ban cui T 20 0.7', '8.5 ban mat long 0.9'],
      /** Tay bạn cầm ô ở đâu, ô nghiêng bao nhiêu: tới giây 6.2 thì nghiêng sang che cho mực. */
      o(t) { const u = muot((t - 6.25) / 0.6); return [XB(t) - tron(136, 152, u), 610 + 6 * u, tron(-2, -20, u) + 1.5 * S(t * 1.8) + 4 * rung(t, TOI + 0.85, 12, 5)] },
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, X = XB(ta), O = this.o(ta); q.hien = ta > TOI - 0.02 ? 1 : 0; datChan(vai, the, 'ban', X, 878, X, khoang(ta, TOI, TOI + 0.8, 0.08) + khoang(ta, 6.15, 6.65, 0.1)); q.nhinRot *= 0.4
        if (ta > 4.9 && ta < 6.1) { const g = (q.rot * PI) / 180, c = C(g), s = S(g); q.chan = (i, [a, b]) => [a * c + b * s, b * c - a * s] } tayToi(vai, the, 'ban', 'T', [O[0], O[1] + 10], 1, { k: 0.5 })
        // Chờ: nhịp chân, ngó đồng hồ. Bạn tới: chỉ đồng hồ hai cái, khoanh tay phồng má quay đi, thỉnh thoảng liếc trộm.
        const cho = khoang(ta, 1, 2.7, 0.2); p.chan = (i, c) => (i === 4 ? [c[0] + 3 * cho, c[1] - 7 * Math.max(0, S(ta * 11)) * cho] : c); p.q += 0.05 * cho; p.nhinRot *= 0.5
        const chi = khoang(ta, 3.35, 4.6, 0.28), choc = xung(ta, 3.6, 3.82) + xung(ta, 4, 4.22); p.tay.T = phaTay(p.tay.T, { c: [-49 - 5 * choc, -92 - 6 * choc], k: 0.4, dai: 70, chi: 1 }, chi); p.rot -= (4 + 2 * choc) * chi
        const lung = khoang(ta, 4.85, 9.3, 0.4), liec = khoang(ta, 6.35, 7.2, 0.22); DO_CANH.quayLung(p, lung * (1 - 0.95 * liec), -1); p.gx += 1.05 * liec * lung; p.rot -= 5 * lung * (1 - 0.7 * liec); p.q += -0.05 * lung + 0.07 * rung(ta, 5.08, 18, 5) + 0.06 * rung(ta, 7.4, 18, 5); p.dy -= 5 * xung(ta, 4.8, 5.1) + 4 * xung(ta, 7.15, 7.42)
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, b = x.vai.ban.m, troi = phu(x.sau, '#c3d0d5'), dat = san(x.sau, 838, '#9ba79a'), cot = x.el(x.sau, 'g'); DO_CANH.datLung(m); for (const v of [m, b]) { v.g.style.setProperty('--giay', '#c3d0d5'); v.bong.style.fill = '#84917f' }
        cot.innerHTML = E(176, 872, 74, 12, '#84917f') + hop(164, 380, 188, 868, 4, M.chamDam) + hop(140, 844, 212, 872, 8, M.chamDam) + cham(176, 300, 124, M.chamDam) + cham(176, 300, 102, M.trang) + Array.from({ length: 12 }, (_, i) => `<path d="M0-90V${i % 3 ? -80 : -70}" transform="translate(176 300) rotate(${i * 30})" stroke="${M.muc}" stroke-width="${i % 3 ? 5 : 9}" stroke-linecap="round"/>`).join('') + vach('M0 0V-42', M.muc, 12) + vach('M0 8V-68', M.son, 8) + cham(176, 300, 10, M.muc)
        const [gio1, phut] = [...cot.children].slice(-3); let O = [0, 0, 0], dau = [0, 0]
        const vom = (X) => { const [ox, oy, g] = O, r = (g * PI) / 180, co = C(r), si = S(r), k = 0.88, e = (X - (ox + 206 * k * si)) / (232 * k * co); if (Math.abs(e) >= 1) return 1e4; const lx = e * 232 * k, ly = (-206 - 174 * Math.sqrt(1 - e * e)) * k; return oy + lx * si + ly * co }
        const che = (X) => { const e = (X - dau[0]) / 122; return Math.min(vom(X), Math.abs(e) < 1 ? dau[1] + 120 * e * e : 1e4, Math.abs(X - 176) < 122 ? 300 - Math.sqrt(124 ** 2 - (X - 176) ** 2) : 1e4, 868 + ((X * 7) % 90)) }
        const mua = DO_CANH.mua(x.sau, { y1: 990, n: 64, mau: '#7fa9c4', che }), vung = x.el(x.sau, 'g'), tay = tayCong(x, 'muc'), o = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'); o.innerHTML = oMo('#e6b23a', '#f0c65c')
        return (ta, the, { hien }) => {
          const h = kep(hien), quay = 0.75 * len(ta, 0.95, 0.4) * kep((ta - 0.95) / 1.75) + 0.25 * muot((ta - 0.95) / 1.75); troi(h); dat(h); cot.style.opacity = h; gio1.setAttribute('transform', `translate(176 300) rotate(${f(40 + 95 * quay)})`); phut.setAttribute('transform', `translate(176 300) rotate(${f(120 + 1140 * quay)})`)
          cot.setAttribute('transform', `rotate(${f(1.6 * rung(ta, 3.72, 26, 6) + 1.6 * rung(ta, 4.12, 26, 6))} 176 868)`)
          O = this.o(ta); dau = m.raSan(the.muc, [0, -124]); const coBan = the.ban.hien > 0; if (!coBan) O = [4000, 0, 0]; mua(ta, khoang(ta, 0.45, D - 0.2, 0.5)); o.style.display = coBan ? '' : 'none'; o.style.opacity = 1 - len(ta, D - 0.4, 0.3); if (coBan) o.setAttribute('transform', `translate(${f(O[0])} ${f(O[1])}) rotate(${f(O[2])}) scale(.88)`)
          const k = khoang(ta, 4.5, 9.3, 0.3), s1 = 0.5 * S(ta * 5); tay(ta, the, D, { T: [[-22, -40], [-38, -18 + s1], [13, -27], k, 0.2], P: [[22, -40], [40, -20 + s1], [-13, -32], k, 0.2] })
          let d = coBan && ta < D - 0.35 ? tl(O[0], O[1] + 10, 0.9, O[2], '<path d="M-22 4C-24-12 16-16 20-4C22 8-20 16-22 4Z" fill="var(--muc)"/>') : ''
          for (let i = 0; i < 6; i++) { const u = (ta * 2.3 + i * 0.381) % 1, n = Math.floor(ta * 2.3 + i * 0.381), q = ((n * 0.618 + i * 0.37) % 1) * 2 - 1, X = i < 3 ? dau[0] + q * 70 : O[0] + q * 170, Y = i < 3 ? dau[1] + 90 * q * q : vom(X); if (Y > 2000 || h < 0.9 || (i < 3 ? vom(X) < Y : !coBan)) continue; d += [-1, 1].map((s) => cham(f(X + s * 30 * u), f(Y - 36 * S(u * PI) - 4), f(8.5 * (1 - u)), '#e8f3f8')).join('') } tr.innerHTML = d
          const w = khoang(ta, 0.8, D - 0.3, 1.5); vung.innerHTML = E(408, 912, 200 * w, 20 * w, '#7fa9c4') + E(353, 907, 64 * w, 4.5 * w, '#cfe3ee')
        }
      },
    },
  })

  /* ================= 烦: con muỗi và mớ rối trên đầu ================= */
  const VO = [1.75, 2.85], CHOVO = [[716, 470], [318, 430]], DAP = 4.45
  /** Con muỗi, tâm ở (x, y), dài khoảng 90. s: 1 quay phải, -1 quay trái, dau: 1 là đang đậu. */
  const muoi = (x, y, t, s = 1, g = 0, dau = 0, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${so(s * k)} ${so(k)})">${vach('M-12 8L-26 32L-34 30M0 10L-4 36L-12 38M10 8L16 34L24 36M16 4L34 24L42 22', '#6e6459', 3.6)}${[-1, 1].map((q) => `<g transform="translate(-4 -8) rotate(${f(q * 22 - 26 + (dau ? 0 : S(t * 74 + q) * 24))})">${E(0, -26, 10, 25, '#eef3f2', 'stroke="#a9b8bb" stroke-width="2.500"')}</g>`).join('')}${E(-22, 4, 28, 9.5, '#82766a', 'transform="rotate(-12 -22 4)"')}${vach('M-34 -1L-31 14M-22-4L-19 11', '#4a423a', 4.5)}${E(6, 0, 14, 13, '#6e6459')}${vach('M26-2L54 14', '#6e6459', 4.2)}${cham(24, -7, 12.5, '#6e6459')}${cham(27, -10, 6.5, M.trang)}${cham(29, -9.5, 2.8, M.muc)}</g>`
  /** Đường bay: lượn quanh đầu, hai lần bị đập hụt thì vọt lên, đậu lên trán, cuối cùng đậu lên mớ rối. */
  const MUOI = (t) => {
    let X = 512 + 296 * S(2.15 * t + 0.4) + 66 * S(5.6 * t), Y = 400 + 150 * C(1.7 * t + 0.5) + 58 * C(6.4 * t); const ve = (P, u) => { X = tron(X, P[0], u); Y = tron(Y, P[1], u) }
    VO.forEach((v, i) => { ve(CHOVO[i], khoang(t, v - 0.42, v + 0.1, 0.24)); Y -= 110 * xung(t, v - 0.02, v + 0.5) }); ve([512, 520], khoang(t, 3.55, DAP + 0.02, 0.35)); Y -= 150 * xung(t, DAP - 0.02, DAP + 0.7)
    ve([560, 108], muot((t - 7.3) / 0.6)); return [X, Y]
  }
  const ROI_CHI = (() => { let d = '', px = 0, py = 0; for (let i = 0; i <= 120; i++) { const a = i * 1.93 + 0.8 * S(i * 0.7), r = 0.12 + 0.88 * Math.abs(S(i * 1.31 + 0.4)) ** 0.8, X = 142 * r * C(a), Y = 104 * r * S(a); d += i ? `Q${f(px)} ${f(py)} ${f((px + X) / 2)} ${f((py + Y) / 2)}` : `M${f(X)} ${f(Y)}`; px = X; py = Y } return d })()
  Object.assign(CANH, {
    烦: {
      lon: 5.5, dat: 946, D: 9.6, vai: { muc: { ai: 'mucxuc', x: 512, them: ['mieng -42:1.45 1.1 meo 4.5 khoc 5.15 rang 7.75 meo 9.2 0'] } },
      dien: ['1 muc mat lo 0.35', '1.35 muc mat gian 0.42', `${VO[0]} muc mat chat 0.3`, '2.1 muc mat lo 0.3', '2.4 muc mat gian 0.45', `${VO[1]} muc mat chat 0.3`, '3.2 muc mat lo 0.35', '3.55 muc mat hoang 0.9', `${DAP} muc mat xx 0.75`, '5.2 muc mat chat 2.45', '7.65 muc mat lo 1.45'],
      sua(the, ta) {
        const p = the.muc, [X, Y] = MUOI(ta), bam = khoang(ta, 0.8, 9, 0.3) * (1 - khoang(ta, DAP, 7.6, 0.15)); p.gx = tron(p.gx, kep((X - 512) / 260, -1, 1), bam); p.gy = tron(p.gy, kep((Y - 600) / 260, -1, 0.6), bam)
        VO.forEach((v, i) => { p.rot += (i ? -1 : 1) * 6 * khoang(ta, v - 0.3, v + 0.35, 0.2); p.dy -= 5 * xung(ta, v - 0.2, v + 0.12); p.q += 0.05 * rung(ta, v, 22, 6) }); p.q += 0.2 * rung(ta, DAP, 18, 5) + 0.05 * khoang(ta, 3.7, DAP, 0.3)
        const vo = khoang(ta, 5.2, 7.7, 0.2); p.nhinRot = p.gx * 4 * (1 - vo); p.dx += 1.3 * S(ta * 43) * vo; p.rot += 5 * S(ta * 8.5) * vo; p.q += (0.05 + 0.03 * S(ta * 17)) * vo + 0.09 * khoang(ta, 7.75, 9.2, 0.35)
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, dat = san(x.sau, 812), vet = x.el(x.sau, 'g'), chi = x.el(x.sau, 'g'), tay = tayCong(x, 'muc'), g = x.el(x.truoc, 'g'); m.bong.style.fill = NEN_DAM; chi.innerHTML = vach(ROI_CHI, M.son, 8, 'pathLength="100" stroke-dasharray="100 300"'); const cuon = chi.firstChild
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = MUOI(ta), X2 = MUOI(ta + 0.03)[0], dau = (ta > 3.9 && ta < DAP) || ta > 7.85, het = 1 - len(ta, D - 0.4, 0.3); dat(h)
          // Vệt bay: từng nét đứt nằm yên tại chỗ rồi mờ đi.
          let d = ''; for (let n = Math.max(10, Math.ceil((ta - 1.15) / 0.075)); n * 0.075 < ta - 0.05; n++) { const t0 = n * 0.075, A = MUOI(t0), B = MUOI(t0 + 0.034); if (Math.hypot(A[0] - B[0], A[1] - B[1]) > 3) d += vach(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, '#9c8763', 6.5, `opacity="${f(kep((1.15 - ta + t0) / 0.8) * het * 10) / 10}"`) } vet.innerHTML = d
          // Mớ rối: mỗi lần đập hụt lại dài thêm một đoạn, vò đầu thì phình to.
          const dai = 9 * len(ta, 1.05, 0.4) + 13 * len(ta, VO[0], 0.5) + 14 * len(ta, VO[1], 0.5) + 14 * len(ta, DAP, 0.5) + 50 * len(ta, 5.2, 2.2), vo = khoang(ta, 5.2, 7.7, 0.25), T = m.raSan(the.muc, [0, -124]); cuon.setAttribute('stroke-dasharray', `${f(dai)} 300`)
          chi.style.display = dai > 0.2 ? '' : 'none'; chi.setAttribute('transform', `translate(${f(512 + (T[0] - 512) * 0.6)} ${f(226 + 5 * S(ta * 2.3))}) rotate(${f(5 * S(ta * 2) + 7 * S(ta * 21) * vo)}) scale(${so((0.62 + 0.004 * dai) * kep((D - 0.1 - ta) / 0.3))})`)
          // Tay: đập hụt hai lần, tự đập trán, rồi vò đầu.
          const spec = {}; VO.forEach((v, i) => { const u = khoang(ta, v - 0.32, v + 0.42, 0.2), ho = 22 * (1 - len(ta, v - 0.1, 0.09)), P = m.vaoRieng(the.muc, CHOVO[i]), s = i ? -14 : 14; if (u > 0) { spec.T = [[-20, -44], [(P[0] - 20) / 2 - 8, P[1] / 2 - 36 + s], [P[0] - 4 - ho, P[1]], u, 0.45]; spec.P = [[20, -44], [(P[0] + 20) / 2 + 8, P[1] / 2 - 36 - s], [P[0] + 4 + ho, P[1] + 2], u, 0.45] } })
          const u = khoang(ta, 3.75, 5.05, 0.25), len1 = 1 - len(ta, DAP - 0.09, 0.09); if (u > 0) spec.P = [[21, -42], [56, tron(-62, -78, len1)], [tron(3, 44, len1), tron(-80, -112, len1)], u, 0.3]
          if (vo > 0) for (const [t, s] of [['T', -1], ['P', 1]]) spec[t] = [[s * 21, -42], [s * 60, -72], [s * 15 + 5 * S(ta * 25 + s), -97 + 4 * C(ta * 25 + s * 2)], vo, 0.35]; tay(ta, the, D, spec)
          d = het > 0.02 && h > 0.5 ? muoi(X, Y, ta, dau ? -1 : X2 >= X ? 1 : -1, dau ? 4 * S(ta * 3) : 8 * S(ta * 9), dau, 1.32 * het) : ''; for (const [t0, P, r] of [[VO[0], CHOVO[0], 62], [VO[1], CHOVO[1], 62], [DAP, m.raSan(the.muc, [2, -84]), 78]]) { const v = (ta - t0) / 0.32; if (v > 0 && v < 1) d += Array.from({ length: 8 }, (_, i) => { const a = (i * PI) / 4 + 0.3, q = r + 46 * v; return vach(`M${f(P[0] + q * C(a))} ${f(P[1] + q * S(a))}l${f(36 * (1 - v) * C(a))} ${f(36 * (1 - v) * S(a))}`, M.trang, 10) }).join('') } g.innerHTML = d
        }
      },
    },
  })

  /* ================= 悔: ném vỡ con vịt sứ rồi mới ôm đầu ================= */
  const NEM = 1.22, VO_RA = 1.5, COC = [4.85, 5.2, 5.55], XV = 730, YV = 880, CV = 1.28, NHAT = [7, 5.95, 6.3, 6.65]
  const VIT = mien(goc([[-92, -20, 7], [92, -20, 7], [92, -4, 7], [-92, -4, 7]]), M.son) + [-58, 58].map((X) => cham(X, 0, 23, M.cham) + cham(X, 0, 8, M.trang)).join('') + mien(outline([[-88, -52], [-70, -74], [-40, -78], [10, -74], [58, -84], [112, -112, 0.4], [106, -62], [78, -28], [20, -16], [-50, -17], [-82, -30]]), '#e6b23a') + mien(outline([[-10, -62], [30, -66], [66, -58], [48, -34], [8, -32]]), '#cf9526') + cham(-58, -106, 45, '#e6b23a') + mien('M-94-116C-116-118-134-108-136-98C-122-90-102-90-90-96Z', M.cam)
  /** Bốn mảnh vỡ: [đường vỡ, chỗ rơi x y góc, chỗ ghép lại lệch x y góc, tâm mảnh x y]. */
  const MANH = [
    ['-160,-180 20,-180 8,-122 24,-98 -4,-80 -20,-58 -58,-66 -84,-52 -160,-60', -112, 14, -102, 20, -16, 24, -62, -112],
    ['-20,-58 -58,-66 -84,-52 -160,-60 -160,40 -10,40 -2,-6 -22,-22 -6,-40', -34, 14, -24, -12, 3, -9, -70, -26],
    ['24,-98 -4,-80 -20,-58 -6,-40 -22,-22 -2,-6 -10,40 80,40 64,-4 72,-26 44,-44 50,-72', 36, 16, 34, 2, 4, 6, 22, -36],
    ['20,-180 8,-122 24,-98 50,-72 44,-44 72,-26 64,-4 80,40 160,40 160,-180', 56, 6, 78, 24, -18, 27, 92, -66]]
  /** Mảnh thứ i lúc t: [x, y của tâm mảnh, góc], gốc ở chỗ vỡ. Bay ra, nằm yên, rồi được nhặt ghép lại hơi lệch. */
  const choManh = (i, t) => { const [, nx, ny, ng, gx, gy, gg, cx, cy] = MANH[i], u = kep((t - VO_RA) / 0.5), k = muot((t - NHAT[i]) / 0.45), xa = 1 - (1 - u) ** 2, nhay = 150 * (1 + (i % 2) * 0.4) * u * (1 - u) + 26 * xung(t, VO_RA + 0.5, VO_RA + 0.72); return [cx + tron(nx * xa, gx, k), tron(tron(cy, ny - 34, xa), cy + gy, k) - nhay - 60 * S(k * PI), tron(ng * xa, gg, k) + (i ? 0 : 26 * nay((t - 8.05) / 0.3))] }
  const VUN = [[-206, 26, 20, 0], [-100, 34, 70, 1], [16, 36, 140, 2], [150, 34, 10, 0], [204, 20, 80, 3]], MAU_VUN = ['#e6b23a', M.son, '#cf9526', M.cham]
  Object.assign(CANH, {
    悔: {
      lon: 5.05, dat: 900, D: 10, vai: { muc: { ai: 'mucxuc', x: 330, them: ['mieng -42:1.4 .5 rang 1.75 0 3.4 hato 4.6 rang 5.75 luon 7.2 cuoi 8.15 khoc 9.6 0', 'nuocmat 5.7 9.5 giot 12.5 -62'] } },
      dien: ['0.4 muc mat gian 1.35', '1.7 muc nhin xuongphai', '1.8 muc mat tron 1.55', '3.4 muc mat hoang 1.15', '4.6 muc mat chat 1.1', '5.7 muc mat long 1.45', '7.2 muc mat tron 0.8', '8.1 muc mat long 1.5', '9.3 muc nhin ta'],
      sua(the, ta) {
        const p = the.muc; p.nhinRot *= 0.5
        // Giơ đồ chơi quá đầu, lấy đà, ném. Rồi đứng lặng hai giây.
        const gio = khoang(ta, 0.3, NEM + 0.32, 0.25), nem = khoang(ta, NEM - 0.02, 1.95, 0.12); p.rot += -9 * khoang(ta, 0.75, NEM + 0.02, 0.2) + 17 * khoang(ta, NEM, 2, 0.16); p.q += 0.1 * xung(ta, 0.7, NEM) - 0.05 * gio + 0.02 * khoang(ta, 2, 3.4, 0.3); p.dx += 0.8 * S(ta * 47) * gio
        for (const t of ['T', 'P']) { p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 27, -128], k: 0.9, dai: 92 }, gio); p.tay[t] = phaTay(p.tay[t], t === 'P' ? { c: [62, -44], k: 0.4 } : { c: [-46, -58], k: 0.9 }, nem) }
        const om = khoang(ta, 3.35, 5.75, 0.25); p.dy -= 5 * xung(ta, 3.32, 3.62); p.q += 0.07 * om; p.dx += 0.9 * S(ta * 41) * khoang(ta, 3.4, 4.6, 0.2); p.rot += 5 * S(ta * 7) * khoang(ta, 3.5, 4.6, 0.25); for (const t of COC) { p.q += 0.1 * rung(ta, t, 24, 8); p.rot -= 4 * rung(ta, t, 18, 7) }
        const ghep = khoang(ta, 5.8, 9.5, 0.4); p.dx += 24 * ghep; p.rot += 9 * ghep; p.gx = tron(p.gx, 0.9, ghep); p.gy = tron(p.gy, 0.55, ghep); p.q += 0.12 * ghep + 0.02 * Math.max(0, S(ta * 9)) * khoang(ta, 8.1, 9.4, 0.2)
      },
      dung(x) {
        const D = this.D, m = x.vai.muc.m, dat = san(x.sau, 812), g = x.el(x.truoc, 'g'), tay = tayCong(x, 'muc'), tr = x.el(x.truoc, 'g'); m.bong.style.fill = NEN_DAM
        g.innerHTML = MANH.map(([d], i) => { const id = maId('mv'); return `<g><clipPath id="${id}"><polygon points="${d}"/></clipPath><g clip-path="url(#${id})">${VIT}</g>${i ? '' : '<g></g>'}</g>` }).join('') + '<g></g>'; const manh = [...g.children].slice(0, 4), matVit = manh[0].lastChild, bang = g.lastChild
        return (ta, the, { hien }) => {
          const h = kep(hien), vo = ta >= VO_RA; dat(h)
          if (!vo) { const tren = m.raSan(tho(m, the.muc, ta, D), [2, -138]), u = kep((ta - NEM) / (VO_RA - NEM)), T = `translate(${f(tron(tren[0], XV, u))} ${f(tron(tren[1], YV, u * u) - 60 * S(u * PI))}) rotate(${f(tron(the.muc.rot, 150, u))}) scale(${so(tron(1.1, CV, u) * h)})`; for (const e of manh) e.setAttribute('transform', T) }
          else manh.forEach((e, i) => { const [X, Y, a] = choManh(i, ta); e.setAttribute('transform', `translate(${f(XV + X * CV)} ${f(YV + Y * CV)}) rotate(${f(a)}) scale(${so(h * CV)}) translate(${-MANH[i][7]} ${-MANH[i][8]})`) })
          matVit.innerHTML = !vo ? cham(-72, -112, 8, M.muc) : ta < 7.3 ? vach('M-80-120L-64-104M-64-120L-80-104', M.muc, 5.5) : cham(-72, -112, 13, M.trang) + cham(f(-72 + 5 * S(ta * 5)), f(-112 + 5 * C(ta * 5)), 6, M.muc)
          bang.innerHTML = [[7.45, -30, -72, -28], [7.65, 50, -58, 62], [7.85, -34, -34, 74]].map(([t, X, Y, a]) => { const k = nay((ta - t) / 0.2) * kep((D - 0.15 - ta) / 0.2); return k > 0.01 ? tl(XV + X * CV, YV + Y * CV, k, a, hop(-34, -11, 34, 11, 5, '#f3d7bd') + hop(-11, -11, 11, 11, 2, '#e4b795')) : '' }).join('')
          // Tay: ôm đầu, tự cốc đầu ba cái, rồi nhặt từng mảnh.
          const spec = {}, om = khoang(ta, 3.35, 5.8, 0.22), dc = khoang(ta, 4.6, 5.75, 0.18), xaDau = 1 - Math.max(0, ...COC.map((t) => xung(ta, t - 0.13, t + 0.17) ** 0.6)), nhat = khoang(ta, 5.85, 8, 0.25)
          if (om > 0) { spec.T = [[-21, -42], [-60, -70], [-16, -95], om, 0.3]; spec.P = [[21, -42], [60, -72], [tron(16, 24 + 22 * xaDau, dc), tron(-95, -100 - 8 * xaDau, dc)], om, 0.3] }
          else if (nhat > 0) { const i = [1, 2, 3, 0].find((q) => ta < NHAT[q] + 0.45) ?? 0, [X, Y] = choManh(i, ta), P = m.vaoRieng(the.muc, [XV + Math.min(X * CV - 24, 10), YV + Y * CV - 30]), Q = m.vaoRieng(the.muc, [XV - 118, YV - 56]); spec.P = [[21, -42], [(P[0] + 21) / 2, P[1] / 2 - 42], P, nhat, 0.5]; spec.T = [[-6, -34], [Q[0] * 0.5, -14], Q, nhat, 0.4] } tay(ta, the, D, spec)
          let d = ''; const v = (ta - VO_RA) / 0.55, w = (ta - VO_RA) / 0.28, con = khoang(ta, VO_RA + 0.3, D - 0.3, 0.2); if (v > 0 && v < 1) for (let i = 0; i < 12; i++) { const a = -PI * (0.06 + (0.88 * i) / 11), R = (120 + ((i * 53) % 110)) * (1 - (1 - v) ** 2); d += `<path transform="translate(${f(XV + R * C(a) * 1.15)} ${f(YV - 10 + R * S(a) + 130 * v * v)}) rotate(${f(i * 47 + v * 300)})" d="M-12 8L0-13L12 9Z" fill="${MAU_VUN[i % 3]}" opacity="${f(kep((1 - v) / 0.3) * 10) / 10}"/>` }
          if (w > 0 && w < 1) d += Array.from({ length: 7 }, (_, i) => { const a = -PI * (0.08 + (0.84 * i) / 6), q = 120 + 90 * w; return vach(`M${f(XV + q * C(a))} ${f(YV - 30 + q * S(a))}l${f(60 * (1 - w) * C(a))} ${f(60 * (1 - w) * S(a))}`, M.trang, 11) }).join('')
          for (const [i, t] of COC.entries()) { const q = (ta - t) / 0.45; if (q > 0 && q < 1) { const [X, Y] = m.raSan(the.muc, [27, -112]); d += DO_CANH.sao(X + (20 + 50 * q) * (i % 2 ? 1.1 : 0.4), Y - 20 - 60 * q, 30 * S(q * PI), '#f3bf3f') + DO_CANH.sao(X + 50 + 40 * q, Y + 10 - 20 * q, 20 * S(q * PI), '#f3bf3f') } }
          if (con > 0) d += VUN.map(([X, Y, a, i]) => `<path transform="translate(${XV + X} ${YV + Y}) rotate(${a}) scale(${so(con)})" d="M-11 7L0-11L11 8Z" fill="${MAU_VUN[i]}"/>`).join(''); tr.innerHTML = d
        }
      },
    },
  })

  /* ================= 奇: quả trứng đổi màu ================= */
  const MAU_TRUNG = ['#eba0ae', '#f0c35a', '#8fc9a0', '#7fb8dc', '#b79ad6'], mauTrung = (t) => { const v = Math.max(0, t - 0.8) / 0.62, i = Math.floor(v), u = muot(kep((v - i) * 1.6 - 0.3)); return `color-mix(in srgb, ${MAU_TRUNG[(i + 1) % 5]} ${Math.round(u * 100)}%, ${MAU_TRUNG[i % 5]})` }
  const DANG_TRUNG = outline([[0, -98], [20, -91], [34, -68], [41, -40], [35, -14], [16, -1], [0, 0], [-17, -1], [-36, -15], [-41, -41], [-33, -69], [-19, -91]]), HOA_TRUNG = [[-20, -74, 6], [13, -82, 4.5], [24, -26, 7], [-23, -20, 5], [2, -14, 4], [29, -54, 4]].map(([a, b, r]) => cham(a, b, r, M.trang, 'opacity=".75"')).join(''), RAC = 4.05, HE = 4.95, XT = 716, YT = 872, NUT = 'M-25-47L-17-54L-9-45L0-55L8-46L15-52'
  /** Vết nứt và con mắt trong khe, vẽ theo toạ độ quả trứng. */
  const kheTrung = (t) => {
    const k = 0.5 * kep((t - RAC) / 0.2) + 0.5 * kep((t - RAC - 0.45) / 0.15), h = nay((t - HE) / 0.35) * (1 - len(t, 9.05, 0.25)); if (k <= 0) return ''; if (h < 0.05) return vach(NUT, '#4a3a34', 2.2, `pathLength="1" stroke-dasharray="${f(k * 100) / 100} 2"`)
    const V = [[-25, -47], [-17, -54 - 4 * h], [-9, -49 - 9 * h], [0, -55 - 5 * h], [8, -50 - 6 * h], [15, -52], [8, -46 + 6 * h], [0, -48 + 9 * h], [-9, -45 + 9 * h], [-17, -48 + 6 * h]], mo = 1 - 0.92 * Math.max(xung(t, 5.75, 5.93), xung(t, 6.05, 6.22), xung(t, 8.1, 8.3)), nx = 3.4 * (-khoang(t, 5.3, 5.7, 0.1) + khoang(t, 6.35, 7.1, 0.12) - 0.9 * khoang(t, 7.15, 8.6, 0.12))
    return mien(noi(V) + 'Z', '#2c2320', 'stroke="#4a3a34" stroke-width="2" stroke-linejoin="round"') + `<g transform="translate(-5.500 -49.500) scale(${so(h)} ${so(h * mo)})">${cham(0, 0, 8.4, M.trang)}${cham(f(nx), 0.6, 4.2, M.muc)}${cham(f(nx - 1.4), -1, 1.3, M.trang)}</g>`
  }
  Object.assign(NHAN_VAT, { trungla: vat('Quả trứng lạ', 82, 98, DANG_TRUNG, { x: 13, y: -42, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: HOA_TRUNG }, { lop: 'than', thu: 1, goc: [0, -50], ve: '<g></g>', song: (g, t) => { g.innerHTML = kheTrung(t) } }], { mau: { mau: MAU_TRUNG[0] } }) })
  const KINH = [[0.9, 474, 640], [1.55, 640, 640], [2.4, 760, 760], [3.2, 772, 590], [3.95, 694, 668], [5.5, 694, 668], [5.72, 588, 610], [6.7, 588, 610], [7.3, 694, 668], [9.1, 694, 668], [9.5, 500, 660]]
  Object.assign(CANH, {
    奇: {
      lon: 4.95, dat: 900, D: 9.7, R: 122,
      /** Tâm kính lúp: đưa lên, rà quanh quả trứng, dừng ở chỗ nứt; giật mình thì lùi, rồi lại ghé vào. */
      kinh(t) { let i = 0; while (i < KINH.length - 2 && t > KINH[i + 1][0]) i++; const [a, x0, y0] = KINH[i], [b, x1, y1] = KINH[i + 1], u = muot((t - a) / (b - a)); return [tron(x0, x1, u), tron(y0, y1, u), khoang(t, 0.75, 9.45, 0.3)] },
      vai: { trung: { ai: 'trungla', x: XT, y: YT, lon: 0.98 }, muc: { ai: 'mucxuc', x: 272, them: ['mieng -42:1.35 1.2 hau 4.4 0 5.55 hato 6.7 ha 7.3 cuoito 9.2 0'] } },
      dien: ['0.6 muc nhin trung', '1.2 muc mat tron 2.9', '4.1 muc mat long 1.4', '5.5 muc mat hoang 1.5', '7.1 muc mat sao 2'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.trung, [X, Y, k] = this.kinh(ta), bam = khoang(ta, 0.6, 9.2, 0.3); q.nhinRot = 0; q.dat = 0; p.nhinRot *= 0.6; p.gx = tron(p.gx, 0.95, bam); p.gy = tron(p.gy, kep((Y - 600) / 260, -0.4, 0.6), bam)
        q.rot += 4 * rung(ta, 1.5, 15, 4) + 6 * rung(ta, RAC, 26, 6) + 5 * rung(ta, RAC + 0.45, 26, 6) + 2.5 * S(ta * 8) * khoang(ta, 7.4, 8.9, 0.3); q.q += 0.05 * rung(ta, HE, 20, 5) + 0.02 * S(ta * 3.4) * khoang(ta, 0.8, 9.2, 0.5)
        // Cúi vào soi, giật bắn mình vì có con mắt nhìn lại, rồi lại tò mò ghé vào gần hơn.
        const lui = khoang(ta, 5.5, 6.9, 0.16), gan = khoang(ta, 7.2, 9.1, 0.35); p.rot += 6 * khoang(ta, 1.3, 5.5, 0.4) - 9 * lui + 7 * gan; p.dx += 7 * khoang(ta, 1.4, 5.5, 0.5) - 2 * lui + 9 * gan; p.dy -= 11 * xung(ta, 5.48, 5.82); p.q += 0.08 * rung(ta, 5.8, 18, 5)
        tayToi(vai, the, 'muc', 'P', DO_CANH.canKinh(X, Y, this.R), k, { k: 0.5 }); p.tay.T = phaTay(p.tay.T, { c: [-30, -103], k: 1.1 }, khoang(ta, 5.5, 6.8, 0.15))
      },
      dung(x) {
        const D = this.D, dem = phu(x.sau, '#54708f'), dat = san(x.sau, 806, '#47607d'), hao = x.el(x.sau, 'g'), o = x.el(x.sau, 'g'), v = x.vai.trung.m, m = x.vai.muc.m, kl = DO_CANH.kinhLup(x, this.R), g = x.el(x.truoc, 'g'); for (const q of [m, v]) { q.g.style.setProperty('--giay', '#54708f'); q.bong.style.fill = '#3b526d' } kl.g.children[2].setAttribute('fill', '#6d89a8')
        o.innerHTML = mien(outline([[-176, -22], [-120, -44], [0, -34], [120, -46], [178, -22], [130, 22], [0, 32], [-130, 22]]), '#8a6a42') + vach('M-160-20Q-60 6 60-14T160-26M-140 8Q-20 24 130 2M-100-38Q0-10 120-40', '#b48f5e', 7); o.setAttribute('transform', `translate(${XT} ${YT})`); v.gVien.style.display = 'none'
        return (ta, the, { hien }) => {
          const h = kep(hien), mau = ta > D - 0.6 ? `color-mix(in srgb, ${MAU_TRUNG[0]} ${Math.round(100 * muot((ta - D + 0.6) / 0.5))}%, ${mauTrung(ta)})` : mauTrung(ta), [X, Y, k] = this.kinh(ta), Z = 1.75; dem(h); dat(h); o.style.opacity = h; v.g.style.setProperty('--muc', mau)
          hao.innerHTML = `<g transform="translate(${XT} ${YT - 200}) scale(${so(h * (1 + 0.04 * S(ta * 5.2)))})" fill="${mau}"><g transform="rotate(${f(ta * 13)})" opacity=".5">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M-34-210Q-12-${i % 2 ? 236 : 246} 0-${i % 2 ? 252 : 270}Q12-${i % 2 ? 236 : 246} 34-210Z"/>`).join('')}</g><circle r="214" opacity=".32"/></g>`
          kl.dat(X, Y, k); kl.phong.setAttribute('transform', `scale(${Z}) translate(${f(-X)} ${f(-Y)})`); kl.phong.innerHTML = `<g transform="matrix(${v.maTran(tho(v, the.trung, ta, D)).map((n) => n.toFixed(3)).join(' ')})"><path d="${DANG_TRUNG}" fill="${mau}"/>${HOA_TRUNG}${kheTrung(ta)}</g>`
          const c = DO_CANH.canKinh(X, Y, this.R), z = nay((ta - 5.55) / 0.3) * (1 - muot((ta - 8.9) / 0.3)); g.innerHTML = (k > 0.7 ? E(c[0], c[1], 19, 17, M.muc) : '') + dauHoi(300, 208 + 5 * S(ta * 4), z, '?!', 230, -6 + 4 * S(ta * 3.1), '#f2b632') + [0, 1, 2, 3, 4].map((i) => { const u = (ta * 0.55 + i * 0.21) % 1, a = i * 1.9 + 0.6; return DO_CANH.sao(XT + (190 + 40 * u) * C(a), YT - 200 + (210 + 40 * u) * S(a) * 0.95, 26 * S(u * PI) * h, M.trang) }).join('')
        }
      },
    },
  })
}
