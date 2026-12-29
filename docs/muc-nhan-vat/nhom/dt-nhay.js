/* ĐỘNG TỪ · Nhảy, leo, lăn, trốn: 跳 爬 登 歇 飞 冲 滚 摔 退 转 逃 躲 避 返   (giao-viec-11.md, V4)
   Dùng chung được: NHAN_VAT.hangrao (hàng rào gỗ thấp có mắt, rộng 150 cao 68), DO_CANH.hangRao(x, y, dài, o) (hàng rào làm nền, không mắt),
   DO_THEM.canhbay (đôi cánh trắng mọc sau lưng), dinhco (cỏ dính quanh người), aosoc (áo và mũ sọc tù nhân),
   NHAN_VAT.mucbong (mực cuộn tròn), bumerang (boomerang có mắt), nuileo và nuileogan (ngọn núi để leo, nhìn xa và nhìn gần).
   登 歇 dùng chung ngọn núi NUI_LEO, cùng ba lô, cùng gậy; 歇 chỉ đứng lại gần hơn. */
{
  const { goc, sao, bui, diBo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien, { toe, duongDut, muiTenTheo, vetGio, so } = DO_CANH.dt
  const deg = 180 / PI, CO = '#a5bd8f', CO_DAM = '#5d7a4c', NEN = '#d3bf98', NEN_DAM = '#b99f72', DA = '#8f9592', DA_DAM = '#6f7674', TROI = '#c4dfea', GO = '#c48a4e', GO_DAM = '#8f5a2e', THAN = '#7c4326', THAN_DAM = '#63361f'
  /** Khung chính: K = [[giây, số, …], …], đi mềm từ mốc này sang mốc kia. */
  const moc = (K, t) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => tron(K[i - 1][j + 1], v, u)) } return K.at(-1).slice(1) }
  /** Hai tay cùng một tư thế, soi gương. fn(s) trả về tư thế, u: mức theo. */
  const hai = (p, fn, u) => { if (u > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], fn(s), u) }
  const GIO2 = (ta, lay = 5) => (s) => ({ c: [s * (43 + lay * S(ta * 9 + s)), -99 - 3 * C(ta * 9)], k: 0.8, dai: 66 })
  /** Mắt nhìn về điểm (X, Y) trên sân, tính ngay ở khung hình này. */
  const trong = (p, m, X, Y, u = 1) => { const a = m.raSan(p, [m.m.giua, m.m.y]), x = X - a[0], y = Y - a[1], d = Math.hypot(x, y) || 1; p.gx = tron(p.gx, x / d, u); p.gy = tron(p.gy, (y / d) * 1.1, u) }
  /** Người nghiêng mà chân vẫn đứng nguyên trên đất. */
  const giuChan = (p, g = p.rot + p.nhinRot) => { const c = C(g / deg), s = S(g / deg), cu = p.chan; p.chan = (i, q) => { const [x, y] = cu ? cu(i, q) : q; return [x * c + y * s, y * c - x * s] } }
  const khongVien = (...v) => { for (const q of v) for (const m of [q.m, ...q.chuoi.map((c) => c.m)]) m.gVien.style.display = 'none' }
  const troi = (cha, mau) => { const e = el(cha, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100 } }
  const sauLung = (v) => { const g = el(null, 'g'); v.m.g.before(g); return g }
  const bong = (g, h, s) => { g.innerHTML = h > 0.01 ? s : ''; g.style.opacity = h < 1 ? f(kep(h) * 100) / 100 : '' }
  const cumCo = (x, y, k = 1, t = 0, m = CO_DAM) => { const g = 3 * S(t * 1.6 + x * 0.02); return vach(`M${f(x - 10 * k)} ${y}Q${f(x - 14 * k)} ${f(y - 14 * k)} ${f(x - 20 * k + g)} ${f(y - 22 * k)}M${x} ${y}Q${x} ${f(y - 18 * k)} ${f(x + 1 + g)} ${f(y - 32 * k)}M${f(x + 10 * k)} ${y}Q${f(x + 14 * k)} ${f(y - 14 * k)} ${f(x + 22 * k + g)} ${f(y - 22 * k)}`, m, 6 * k) }
  /** Đám mây trắng đáy phẳng, tâm đáy (x, y), rộng khoảng 240k. */
  const may = (x, y, k = 1, m = M.trang) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})">${mien('M-104 0C-142-4-138-56-98-54C-96-96-42-108-22-78C2-116 72-104 74-60C112-70 142-6 100 0Z', m)}</g>`

  /* ================= HÀNG RÀO ================= */
  const thanhRao = (x, w, h, m) => mien(goc([[x - w / 2, 0, w * 0.1], [x - w / 2, -h + w * 0.52, w * 0.16], [x, -h, w * 0.18], [x + w / 2, -h + w * 0.52, w * 0.16], [x + w / 2, 0, w * 0.1]]), m)
  /** Hàng rào gỗ làm nền, giữa ở x, chân ở y, dài dai (sân 1024). o: { cao, kin: 1 thì ván sát nhau không nhìn qua được, lo: { x, y, r } khoét một lỗ tối (toạ độ sân) }. */
  DO_CANH.hangRao = (x, y, dai = 560, { cao = 190, kin = 0, lo } = {}) => {
    const w = cao * 0.25, n = Math.max(2, Math.round(dai / (w * (kin ? 1.05 : 1.55)))), b = dai / n, X = Array.from({ length: n }, (_, i) => (i + 0.5) * b - dai / 2), W = kin ? b * 0.95 : w
    const ngang = [0.72, 0.3].map((k) => hop(-dai / 2 - w * 0.2, -cao * k, dai / 2 + w * 0.2, -cao * (k - 0.115), w * 0.12, GO_DAM)).join('')
    return `<g transform="translate(${f(x)} ${f(y)})">${ngang}${X.map((a, i) => thanhRao(a, W, cao * (1 + 0.025 * S(i * 4.7)), i % 3 === 1 ? '#bb8148' : GO)).join('')}${X.map((a) => cham(f(a), f(-cao * 0.66), f(w * 0.075), GO_DAM) + cham(f(a), f(-cao * 0.24), f(w * 0.075), GO_DAM)).join('')}${lo ? E(lo.x - x, lo.y - y, lo.r, lo.r * 0.94, GO_DAM) + E(lo.x - x + lo.r * 0.05, lo.y - y + lo.r * 0.05, lo.r * 0.86, lo.r * 0.8, '#3a2a1c') : ''}</g>`
  }
  const RAO = [-60, -36, -12, 12, 36, 60], CAO_R = [66, 68, 66.5, 68.5, 67, 65.5], VR = 8.4
  NHAN_VAT.hangrao = vat('Hàng rào', 150, 68, goc([[-75, -49, 3], ...RAO.flatMap((x, i) => [[x - VR, -49, 1], [x - VR, -CAO_R[i] + 8, 2], [x, -CAO_R[i], 2.5], [x + VR, -CAO_R[i] + 8, 2], [x + VR, -49, 1]]), [75, -49.5, 3], [75, -24, 3], ...[...RAO].reverse().flatMap((x) => [[x + VR, -24, 1], [x + VR, 0, 1.5], [x - VR, 0, 1.5], [x - VR, -24, 1]]), [-75, -24.5, 3]]), { x: 12, y: -36.5, to: 1.75 }, () => [
    { lop: 'than', thu: 0, goc: [0, -36], ve: hop(-76, -50, 76, -23.5, 3.5, GO_DAM) + RAO.map((x) => cham(x, -45.5, 1.4, GO) + cham(x, -28, 1.4, GO)).join('') }], { mau: { mau: GO } })

  /* ================= 跳: lấy đà, bật qua hàng rào ================= */
  Object.assign(CANH, {
    跳: {
      lon: 4.3, dat: 872, D: 7.4, vai: { rao: { ai: 'hangrao', x: 526, y: 862, lon: 2.4 / 4.3 }, muc: { ai: 'muctinh', x: 330, them: ['mieng 2.25 hau 3.5 cuoito 6.6 0'] } },
      dien: ['0.35 muc nhin xuongphai', '0.7 rao nhin trentrai', '1.5 rao mat tron 0.72', '3.5 rao nhin trenphai', '3.75 rao mat vui 2.4', '3.85 muc mat vui 2.6', '3.75 muc nhin ta'],
      BAT: 2.12, CHAM: 3.52,
      /** Đã bay tới đâu 0…1: nhanh lúc bật, chậm lại ở đỉnh. */
      u(t) { const w = kep((t - this.BAT) / (this.CHAM - this.BAT)); return w + 0.115 * S(2 * PI * w) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, r = the.rao, { BAT, CHAM } = this, lui = len(ta, 0.55, 0.5), v = kep((ta - 1.2) / 0.72), chay = v * v * 0.6 + v * 0.4, u = this.u(ta), bay = ta > BAT && ta < CHAM, h = S(kep((ta - BAT) / (CHAM - BAT)) * PI)
        const X0 = 330 - 86 * lui + 126 * chay, X = tron(X0, 790, u); p.nhinRot *= 0.4
        datChan(vai, the, 'muc', X, 872, v > 0 ? 126 * chay : -86 * lui, Math.max(khoang(ta, 0.55, 1.05, 0.1), khoang(ta, 1.2, 1.98, 0.1)), v > 0 ? 40 : 24)
        // Lùi lại lấy đà, đổ người chạy, thụp xuống rồi bật.
        const nhun = xung(ta, 1.86, 2.2); p.rot += -5 * xung(ta, 0.6, 1.25) + 9 * khoang(ta, 1.2, 1.95, 0.12) + 16 * khoang(ta, BAT, 2.75, 0.16) - 11 * khoang(ta, 2.85, 3.6, 0.2); p.q += 0.27 * nhun - 0.12 * xung(ta, 2.1, 2.55) - 0.05 * h + 0.3 * rung(ta, CHAM, 15, 6.5); p.dy -= (4 * 262 * u * (1 - u)) / m.s; p.dat = 1 - 0.45 * h
        hai(p, (s) => ({ c: [s * 42 - 7, -5], k: 0.8 }), khoang(ta, 1.2, 2.18, 0.1)); hai(p, (s) => ({ c: [s * 48, -86 + 9 * S(ta * 8 + s)], k: 0.8, dai: 60 }), khoang(ta, 2.1, 3.62, 0.12)); hai(p, GIO2(ta), khoang(ta, 3.78, 6.7, 0.2))
        if (bay) p.chan = (i, [x, y]) => { const co = h ** 0.7; return [x * (1 - 0.15 * co) + 15 * co * C(u * PI) * -1 + 3 * S(i * 2), y - 13 * co * ((i % 2) * 0.5 + 0.7)] }
        const mung = Math.abs(S((ta - 4) * 6.2)) * khoang(ta, 4, 5.5, 0.12); p.dy -= 9 * mung
        // Hàng rào: thấy lao tới thì co rúm, mực qua đầu thì ngước theo.
        nin(vai.rao.m, r, ta, this.D, 0); r.dat = 0.8; r.q += 0.05 * khoang(ta, 1.4, 2.2, 0.2) + 0.17 * h - 0.09 * xung(ta, 3.6, 3.95); if (ta > 0.9 && ta < 3.75) { const [a, b] = m.raSan(p, [0, -40]); trong(r, vai.rao.m, a, b) } if (bay) r.mat = 'tron'
        if (ta > 1 && ta < 2) trong(p, m, 700, 640)
      },
      dung(x) {
        khongVien(x.vai.muc, x.vai.rao); const g = x.el(x.sau, 'g'), v = sauLung(x.vai.muc), t = x.el(x.truoc, 'g')
        const P = (w) => { const u = w; return [tron(370, 790, u), 872 - 190 - 4 * 262 * u * (1 - u)] }, cung = 'M' + Array.from({ length: 25 }, (_, i) => P(i / 24).map(f).join(' ')).join('L')
        return (ta, the, { hien }) => {
          bong(g, hien, mien('M-20 1040V806Q240 790 520 800T1044 796V1040Z', CO) + [[70, 850], [208, 960], [470, 975], [700, 948], [960, 890], [890, 985]].map(([a, b]) => cumCo(a, b, 1, ta)).join(''))
          v.innerHTML = duongDut(cung, this.u(ta) * (ta > this.BAT ? 0.96 : 0), { mau: M.trang, w: 11, net: 26, ho: 26 }); v.style.opacity = f(khoang(ta, 2.1, 6.6, 0.4) * 100) / 100
          t.innerHTML = bui(300, 872, (ta - 1.24) / 0.5, 1, -1) + bui(330, 872, (ta - this.BAT) / 0.55, 1.5, -1) + bui(790, 876, (ta - this.CHAM) / 0.6, 2)
        }
      },
    },
  })

  /* ================= 登 歇: cùng một ngọn núi ================= */
  const NUI = [[-120, 940], [90, 926], [190, 884], [330, 768], [440, 692], [500, 678], [590, 674], [650, 624], [730, 522], [786, 458], [832, 440], [908, 440], [952, 472], [1010, 566], [1160, 760]]
  /** Mặt sườn núi tại hoành độ X (theo khung của 登), cong mềm qua các mốc. */
  const doc = (X) => { let i = 0; while (i < NUI.length - 2 && X > NUI[i + 1][0]) i++; const d = (j) => { const a = NUI[Math.max(0, j - 1)], b = NUI[Math.min(NUI.length - 1, j + 1)]; return (b[1] - a[1]) / (b[0] - a[0]) }, [x0, y0] = NUI[i], [x1, y1] = NUI[i + 1], w = x1 - x0, t = kep((X - x0) / w), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * w * d(i) + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * w * d(i + 1) }
  /** Khung nhìn: phóng z lần quanh điểm (ax, ay) của ngọn núi, đặt điểm ấy vào (bx, by) trên sân. */
  const khungNui = (z, ax, ay, bx, by) => ({ z, X: (x) => (x - ax) * z + bx, Y: (y) => (y - ay) * z + by })
  const LN = 4, K_DENG = khungNui(1, 0, 0, 0, 52), K_XIE = khungNui(1.42, 545, 676, 470, 812)
  const nuiLeo = (K, mat) => {
    const R = ([x, y, k]) => [f((K.X(x) - 512) / LN), f((K.Y(y) - 1000) / LN), k], noi = (P) => P.map((q, i) => (i ? 'L' : 'M') + R(q).slice(0, 2).join(' ')).join(''), x0 = 512 - (512 + 60) / K.z - (K.X(512) - 512) / K.z, P = []
    for (let x = Math.max(-118, x0); K.X(x) <= 1096 && x <= 1158; x += 10) P.push([x, doc(x)])
    const a = P[0][0], b = P.at(-1)[0], day = 1300, vung = (Q) => mien(outline(Q.map(R)), '')
    return vat('Ngọn núi để leo', 290, 150, noi(P) + `L${(1096 - 512) / LN} 24L${(-60 - 512) / LN} 24Z`, { giua: (mat[0] - 512) / LN, y: (mat[1] - 1000) / LN, x: 15, to: 2 }, () => [
      { lop: 'ao', san: 1, goc: [0, 0], ve: vung([[770, 380, 0.3], [990, 380, 0.3], [1010, 560, 0.5], [976, 566, 0.6], [950, 520, 0.6], [918, 560, 0.6], [884, 506, 0.6], [846, 548, 0.6], [812, 500, 0.6], [780, 532, 0.6], [738, 512, 0.4]]).replace('fill=""', `fill="${M.trang}"`) + vung([[940, 480, 0.3], [1020, 520, 0.3], [1180, 700], [1180, 1300, 0.3], [960, 1300, 0.3], [1010, 1000, 0.6], [960, 860, 0.6], [990, 700, 0.6], [936, 590, 0.6]]).replace('fill=""', 'fill="#527380"') },
      { lop: 'ao', thu: 1, goc: [0, 0], ve: [[330, 850, 46], [560, 760, 60], [430, 940, 54], [650, 900, 44], [700, 640, 40], [250, 960, 36]].map(([x, y, l]) => vach(noi([[x, y], [x + l * 0.5, y - l * 0.42], [x + l, y - l * 0.3]]), '#527380', 2.4)).join('') }], { mau: { mau: '#6b8f99' } })
  }
  NHAN_VAT.nuileo = nuiLeo(K_DENG, [640, 830]); NHAN_VAT.nuileogan = nuiLeo(K_XIE, [610, 930])
  /** Leo từng nhịp: mỗi nhịp d giây, cắm gậy lên trước rồi mới nhấc người theo. Trả về { n: số bước người đã đi, g: số bước gậy đã đi, nang: gậy đang nhấc 0…1, co: đang rướn 0…1 }. */
  const nhipLeo = (t, a, N, d = 0.56) => { const u = kep((t - a) / d, 0, N), i = Math.min(N - 1, Math.floor(u)), w = u - i; return { n: i + muot((w - 0.28) / 0.72), g: i + muot(w / 0.4), nang: w < 0.4 ? S((w / 0.4) * PI) : 0, co: S(kep((w - 0.28) / 0.72) * PI) } }
  /** Cái gậy: mũi cắm ở A, ngọn ngả theo người ở hoành độ X, dài L. Trả về chỗ tay nắm. */
  const thanGay = ([ax, ay], X, L) => { const dx = kep(X - ax, -L * 0.3, L * 0.3), dy = Math.sqrt(L * L - dx * dx); return { A: [ax, ay], B: [ax + dx, ay - dy], tay: [ax + dx * 0.74, ay - dy * 0.74] } }
  const veGay = ({ A, B, tay }, k = 1, nam = 1) => vach(`M${A.map(f).join(' ')}L${B.map(f).join(' ')}`, GO_DAM, 15 * k) + vach(`M${A.map(f).join(' ')}L${B.map(f).join(' ')}`, '#d49a55', 8 * k) + (nam ? cham(f(tay[0]), f(tay[1]), f(13 * k), M.muc) : '')
  /** Đặt mực đứng trên sườn núi, từng tua chân bám đúng mặt dốc. */
  const dungDoc = (vai, the, K, x, q, dang) => { const m = vai.muc.m, p = the.muc, Y = (X) => K.Y(doc(X)); datChan(vai, the, 'muc', K.X(x), Y(x) + 5, q, dang, 30); const cu = p.chan, y0 = Y(x); p.chan = (i, c) => { const [a, b] = cu ? cu(i, c) : c; return [a, b + (Y(x + (a * m.s) / K.z) - y0) / m.s] }; p.dat = 0 }
  Object.assign(CANH, {
    登: {
      lon: LN, dat: 1000, D: 8.6, vai: { nui: { ai: 'nuileo', x: 512 }, muc: { ai: 'muctinh', x: 190, y: 936, lon: 0.85, them: ['balodi', 'mohoi 2.4 5.6', 'mieng 5.75 cuoito 8.1 0'] } }, net: { nui: [5, 6, 7, 8, 9, 10, 11], muc: [0, 1, 2, 3, 4] },
      dien: ['0.3 muc nhin trenphai', '3 muc mat chat 0.4', '4.6 muc mat chat 0.7', '5.75 muc nhin ta', '5.8 muc mat vui 2.2', '5.9 nui nhin len', '6.1 nui mat vui 1.9'],
      A: 0.55, N: 9, HET: 5.6, x(n) { return 190 + 646 * (n / this.N) }, nhip(t) { return nhipLeo(t, this.A, this.N) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, l = this.nhip(ta), x = this.x(l.n), di = ta > this.A && ta < this.HET ? 1 : 0; nin(vai.nui.m, the.nui, ta, this.D, 0); the.nui.dat = 0; p.nhinRot *= 0.3; const theo1 = khoang(ta, 0.6, 5.85, 0.3)
        dungDoc(vai, the, K_DENG, x, x - 190, di * l.co); if (di) trong(p, m, m.x + 320, m.y - 560)
        if (theo1) trong(the.nui, vai.nui.m, m.x, m.y - 180, theo1); const xong = khoang(ta, 5.8, 8.3, 0.2), nhay = Math.abs(S((ta - 5.95) * 5.6)) * khoang(ta, 5.95, 7.5, 0.1); p.rot += 11 * khoang(ta, 0.6, 5.5, 0.25) + 4 * l.co * di; p.q += 0.05 * l.nang * di - 0.05 * l.co * di + 0.14 * rung(ta, 5.62, 15, 6); p.dy -= 13 * nhay
        // Tay phải nắm gậy, tay trái đánh theo nhịp.
        const X = m.x; const mui = this.x(Math.min(this.N, l.g)) + 70; this.gay = thanGay([mui, K_DENG.Y(doc(mui)) + 6 - 42 * l.nang * di], X + 138, 262)
        tayToi(vai, the, 'muc', 'P', this.gay.tay, 1 - len(ta, 5.72, 0.12), { k: 0.6, dai: 50 }); p.tay.T = phaTay(p.tay.T, { c: [-48 + 6 * l.co, -30 - 14 * l.co], k: 0.9 }, khoang(ta, 0.6, 5.6, 0.2)); hai(p, GIO2(ta), xong)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, TROI), g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), mt = len(ta, 0.8, 4.9), Y = 690 - 384 * mt, k = 1 + 0.06 * xung(ta, 5.7, 6.3); nen(h)
          // Mặt trời mọc theo từng bước chân, lên tới đỉnh thì mực đứng giữa quầng nắng.
          let tia = ''; const z = khoang(ta, 5.65, 8.4, 0.3); if (z > 0.02) for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI + ta * 0.25; tia += `M${f(846 + C(a) * 196)} ${f(Y + S(a) * 196)}L${f(846 + C(a) * (196 + (i % 2 ? 34 : 58) * z))} ${f(Y + S(a) * (196 + (i % 2 ? 34 : 58) * z))}` }
          bong(g, h, cham(846, f(Y), f(168 * k), '#f2b632') + (tia ? vach(tia, '#f2b632', 13) : '') + may(230 + ta * 7, 250, 0.9) + may(560 - ta * 5, 150, 0.62) + mien('M-20 1040V790L120 660L236 770L330 700L470 830V1040Z', '#a9c4cd'))
          const co = kep(hien); t.innerHTML = co < 0.05 ? '' : `<g opacity="${f(co * 100) / 100}">${veGay(this.gay, 0.88, ta < 5.72)}</g>` + bui(K_DENG.X(this.x(this.N)), 498, (ta - 5.62) / 0.5, 0.9, 0, M.trang)
        }
      },
    },
  })

  /* ================= 飞: mọc cánh, vỗ, bay lượn qua mây ================= */
  /** Đôi cánh trắng: 'canhbay a' bật ra ở giây a. Nhịp vỗ do canhVo(t) quyết, đặt lại được: vai.m.mon có c: 1 là cánh. */
  const CANH_P = 'M12-52C16-84 46-116 98-120C114-121 116-110 104-103C116-100 112-86 98-85C106-80 99-68 85-69C88-61 77-53 65-56C62-46 48-42 38-46C28-40 16-42 12-52Z', NET_C = 'M38-84C56-92 74-98 92-103M38-73C56-78 72-82 87-85M37-62C50-65 62-67 75-69'
  DO_THEM.canhbay = (k, a = 1, vo = 'canh') => [-1, 1].map((s) => ({ lop: 'sau', thu: 0, goc: [0, 0], vien: 1, ve: `<g transform="scale(${s} 1)">${mien(CANH_P, M.trang)}${vach(NET_C, '#c9d9df', 3)}</g>`, sang: (t) => (t > +a ? 1 : 0), dong: (t) => { const z = Math.max(0.001, nay((t - a) / 0.38)), [g, e] = VO[vo](t); return `translate(${s * 14} -54) rotate(${f(s * g)}) scale(${f(z * 1000) / 1000} ${f(z * e * 1000) / 1000}) translate(${-s * 14} 54)` } }))
  /** Góc xoè (độ, dương là hạ xuống) và độ dày của cánh theo giờ. */
  const VO = { canh: (t) => { const w = PHA(t), a = 34 * S(w) * khoang(t, 1.45, 8.9, 0.25) + 6; return [a, 1 - 0.22 * Math.abs(C(w)) * khoang(t, 1.45, 8.9, 0.25)] } }
  const PHA = (t) => { const c = kep(t - 1.5, 0, 0.9), n = kep(t - 2.4, 0, 1.4), r = Math.max(0, t - 3.8); return 2 * PI * (c * 2.1 + n * 3.6 + r * 1.55) }
  const CAT_CANH = 2.55
  Object.assign(CANH, {
    飞: {
      lon: 4.15, dat: 850, D: 9.4, vai: { muc: { ai: 'muctinh', x: 490, them: ['canhbay 1', 'mieng 1.02 hau 1.5 0 3 cuoito 8.4 0'] }, chim: { ai: 'conchim', x: 1200, y: 300, lon: 0.4, rieng: 1 } },
      dien: ['0.45 muc nhin trai', '1.02 muc mat tron 0.5', '1.5 muc nhin phai', '2 muc nhin xuong', '2.75 muc nhin phai', '3.4 muc mat vui 1.3', '6.6 muc mat vui 1.7', '4.9 chim mat tron 2.6', '8.3 muc nhin ta'],
      /** Độ cao 0…1 (mặt đất tụt khỏi khung), quãng bay ngang. */
      cao: (t) => len(t, CAT_CANH, 1.9), xa: (t) => { const u = Math.max(0, t - 2.9); return 360 * (u < 1 ? (u * u) / 2 : u - 0.5) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, c = this.cao(ta), k = khoang(ta, 3.2, 8.7, 0.7), w = (ta - 3.2) * 1.65, nha = xung(ta, CAT_CANH - 0.32, CAT_CANH + 0.06)
        m.x = 490 + 62 * S(w) * k; m.y = 850 - 62 * c - 74 * S(w * 1.31 + 0.5) * k; const nghieng = (15 + 13 * C(w * 1.31 + 0.5) * -1) * k; p.rot += nghieng + 3 * rung(ta, 1.02, 18, 6); p.nhinRot *= 0.4
        const vo = S(PHA(ta) + 1.2); p.dy -= 5 * vo * khoang(ta, 1.6, 8.8, 0.3) * (c > 0 ? 1 : 0.35); p.q += 0.2 * nha - 0.1 * xung(ta, CAT_CANH, CAT_CANH + 0.5) - 0.16 * xung(ta, 1, 1.3) + 0.035 * vo * khoang(ta, 1.5, 8.7, 0.2); p.dat = 1 - c * 1.6 < 0 ? 0 : 1 - c * 1.6
        const treo = len(ta, CAT_CANH, 0.35); if (treo) p.chan = (i, [x, y]) => [x * (1 - 0.35 * treo) - 9 * k + 3 * S(ta * 5 + i), y + (7 + 4 * S(ta * 5.5 + i * 0.9)) * treo]
        hai(p, (s) => ({ c: [s * 46, -2], k: 0.8 }), khoang(ta, 1.5, 2.9, 0.2)); p.tay.P = phaTay(p.tay.P, { c: [55, -78 + 3 * S(ta * 4)], k: 0.5, dai: 58 }, k); p.tay.T = phaTay(p.tay.T, { c: [-46, -8 + 3 * S(ta * 4)], k: 0.7 }, k)
        // Con chim bay ngược chiều, vừa lướt qua vừa ngoái nhìn.
        const q = the.chim, n = vai.chim.m, u = (ta - 4.5) / 3; q.hien = u > 0 && u < 1 ? 1 : 0; n.x = tron(1130, -120, kep(u)); n.y = 226 + 20 * S(ta * 3); q.dat = 0; q.rot = 4 * S(ta * 3); if (q.hien) trong(q, n, m.x, m.y - 230)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); for (const q of x.vai.chim.m.mon) if (q.dong) { const s = q.lop === 'sau' ? 1 : -1; q.dong = (t) => (s > 0 ? `translate(-28 -48) rotate(${f(52 + 40 * S(t * 15))}) translate(28 48)` : `translate(8 -48) rotate(${f(-52 - 40 * S(t * 15))}) scale(1.3) translate(-8 48)`) }
        const nen = troi(x.sau, TROI), g = x.el(x.sau, 'g'), nhaG = x.el(x.sau, 'g'), nha = DO_CANH.datNha(nhaG, x.kieu, { x: 868, y: 800, lon: 0.92 }), t = x.el(x.truoc, 'g')
        const xa = [[80, 250, 0.75], [560, 130, 0.6], [900, 420, 0.8], [1240, 200, 0.7]], gan = [[420, 860, 1.7], [1180, 790, 1.35], [1900, 900, 1.8]], cuon = (v, n) => ((v % n) + n) % n
        return (ta, the, { hien }) => {
          const h = kep(hien), c = this.cao(ta), X = this.xa(ta), ha = 820 * c, het = 1; nen(h)
          bong(g, h, xa.map(([a, b, k]) => may(cuon(a - X * 0.5 + 200, 1420) - 200, b + 40 - 420 * (1 - c) * (b > 300 ? 1 : 0.35), k, '#eef6f8')).join('') + (ha < 400 ? mien(`M-20 1640V${f(792 + ha)}Q300 ${f(772 + ha)} 560 ${f(786 + ha)}T1044 ${f(780 + ha)}V1640Z`, CO) + [[120, 880], [330, 950], [700, 960], [950, 890]].map(([a, b]) => cumCo(a, f(b + ha), 1, ta)).join('') : ''))
          nha(h, 0, ta); nhaG.setAttribute('transform', `translate(0 ${f(ha)})`)
          t.innerHTML = (h < 1 ? `<g opacity="${f(h * 100) / 100}">` : '<g>') + (c > 0.3 ? gan.map(([a, b, k]) => may(cuon(a - X * 1.5 + 400, 2300) - 400, b + 560 * (1 - c) + 40, k)).join('') : '') + '</g>' + toe(490 - 20, 630, (ta - 1.02) / 0.32, { r: 300, d: 70, n: 6, g0: 165, g1: 250, w: 17 }) + toe(490 + 20, 630, (ta - 1.02) / 0.32, { r: 300, d: 70, n: 6, g0: -70, g1: 15, w: 17 }) + bui(490, 850, (ta - CAT_CANH) / 0.6, 2.2)
        }
      },
    },
  })

  /* ================= 摔: vấp hòn đá, chồng đĩa bay tung ================= */
  const VAP = 1.32, BET = 1.78, XD = 384, YS = 872
  /** Một cái đĩa sứ viền lam, tâm (x, y), nghiêng g độ, e: độ dẹt (1 nhìn thẳng mặt, 0.16 nhìn ngang). */
  const dia = (x, y, g, e, r = 84) => { const n = Math.abs(e), d = Math.max(0.15, n); return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${E(0, r * 0.07 * (1.2 - n), r, r * d, '#b9c9d2')}${E(0, 0, r, r * d, M.trang)}<ellipse rx="${f(r * 0.86)}" ry="${f(r * 0.86 * d)}" fill="none" stroke="${M.lam}" stroke-width="${f(5 * (0.5 + 0.5 * n))}"/>${E(0, r * 0.02, r * 0.55, r * 0.55 * d, '#e6ebe8')}</g>` }
  /** Từng cái đĩa bay: [giờ rơi, chỗ rơi x y, đỉnh cao, vòng quay]. Cái cuối không vỡ. */
  const BAY = [[2.86, 500, 958, 300, 1.5], [3.1, 660, 984, 390, -2], [3.34, 330, 940, 330, 2.5], [3.58, 806, 962, 450, -1.5], [3.95, 900, 822, 520, 2]], YEN = 6.35
  const MANH = [[-1, -30, 0], [1, -44, 1], [-0.45, -70, 2], [0.5, -62, 0], [0.05, -36, 1]]
  Object.assign(CANH, {
    摔: {
      lon: 3.85, dat: YS, D: 8.6, vai: { muc: { ai: 'muctinh', x: 176, them: ['mieng 1.36 hato 1.8 0 4.35 ha 6.4 cuoi 8 0'] }, da: { ai: 'tangda', x: XD, y: YS + 16, lon: 0.86 / 3.85 } }, net: { da: [0, 1, 2], muc: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
      dien: ['0.3 muc nhin len', '0.3 da nhin ta', '1.05 da mat hoang 0.7', '1.34 muc mat hoang 0.42', '1.78 muc mat chat 1.25', '3.03 muc mat xoay 1.1', '4.13 muc mat tron 2.1', '6.4 muc mat vui 1.7', '1.8 da mat chat 0.4', '4.1 da nhin phai', '6.5 da mat vui 1.4'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, d = the.da, di = kep((ta - 0.3) / (VAP - 0.3)), u = kep((ta - VAP) / (BET - VAP)), nga = u * u, day = len(ta, 3.95, 0.4) * (1 - 0) ; nin(vai.da.m, d, ta, this.D, 0); d.rot += 9 * rung(ta, VAP, 18, 5); p.nhinRot *= 0.3
        const X = tron(176, 290, di) + 172 * u ** 1.15 + 14 * len(ta, BET, 0.4); datChan(vai, the, 'muc', X, YS, X - 176, khoang(ta, 0.3, VAP + 0.02, 0.1), 34)
        // Người gập sấp xuống đất, nảy lên một cái, rồi chống tay ngẩng đầu trông theo cái đĩa cuối.
        const nay1 = xung(ta, BET, BET + 0.24); p.rot += 4 * S(ta * 9) * (1 - u) * di + 87 * nga - 7 * nay1 - 21 * day; p.dy -= 27 * nga + 22 * S(u * PI) + 7 * nay1; p.q += 0.16 * xung(ta, BET - 0.02, BET + 0.2) * -1; p.dat = 1 - 0.0 * u; p.dau = -74 * len(ta, 1.62, 0.3) + 0
        if (ta > VAP) p.chan = (i, [x, y]) => [x - 5 * u + 5 * S(ta * 21 + i) * xung(ta, VAP, 2.3), y + (i % 2 ? -8 : 4) * S(u * PI) - 2 * i * u * 0.6]
        // Bưng chồng đĩa trước ngực; vấp thì hai tay hất tung lên; nằm bẹp thì tay duỗi trước.
        const bung = 1 - len(ta, VAP + 0.04, 0.1); this.day = m.raSan(p, [60, -46]); if (ta < VAP + 0.12) this.da0 = this.day; tayToi(vai, the, 'muc', 'P', [this.day[0] + 26, this.day[1] + 10], bung, { k: 0.5, dai: 54, tr: 1 }); tayToi(vai, the, 'muc', 'T', [this.day[0] - 52, this.day[1] + 14], bung, { k: 0.3, dai: 60, tr: 1 })
        hai(p, (s) => ({ c: [s * 40 + 16, -98], k: 0.6, dai: 66 }), khoang(ta, VAP + 0.03, 1.86, 0.1)); const nam = len(ta, 1.72, 0.16); p.tay.P = phaTay(p.tay.P, { c: [tron(29, 47, day), tron(-88, -64, day)], k: 0.5, dai: 58 }, nam); p.tay.T = phaTay(p.tay.T, { c: [tron(-42, -30, day), -84], k: 0.7, dai: 60 }, nam)
        if (ta > 4 && ta < 8) trong(p, m, 905, 800)
        if (ta > 4.1) { const a = p.gx, b = p.gy, g = -(p.rot + p.dau) / deg; p.gx = a * C(g) - b * S(g); p.gy = a * S(g) + b * C(g) }
      },
      dung(x) {
        const o = x.vai.da.m.mon.at(-1); if (o.song) o.sang = () => 0; const g = x.el(x.sau, 'g'), s1 = sauLung(x.vai.muc), t = x.el(x.truoc, 'g'), m = x.vai.muc.m
        // Chồng đĩa lúc bắt đầu bay tính sẵn từ tư thế ở giây VAP, để kéo tới kéo lui đều ra cùng một đường.
        return (ta, the, { hien }) => {
          const h = kep(hien); bong(g, h, hop(-20, 790, 1044, 1044, 0, NEN) + vach('M80 838h70M214 948h54M560 846h60M900 1000h64', '#e4d3ae', 9)); let a = '', b = ''
          const [x0, y0] = ta < VAP + 0.12 ? this.day : [500, 712]
          BAY.forEach(([t1, X1, Y1, H, vong], i) => {
            const t0 = VAP + 0.09 + i * 0.02
            if (ta < t0) { const k = nay((ta - 0.3 - i * 0.07) / 0.25) * kep(h * 1.5); if (k > 0.02) a += `<g transform="translate(${f(x0 + 4 + (i - 2) * 3 * S(ta * 8 + i * 0.5))} ${f(y0 - 6 - i * 21 - 260 * (1 - Math.min(1, k)))})">${dia(0, 0, 3 * S(ta * 8 + i * 0.4), 0.17)}</g>`; return }
            const w = kep((ta - t0) / (t1 - t0)), u = w + 0.09 * S(2 * PI * w), X = tron(504, X1, u), Y = tron(706 - i * 21, Y1, u) - 4 * H * u * (1 - u)
            if (w < 1) { a += dia(X, Y, 200 * vong * u * 0.35 + (i % 2 ? -20 : 20) * S(u * PI), i === 4 ? tron(0.2, 0.75, S(u * PI)) : C(u * PI * 2 * vong) * 0.62 + 0.3 * S(u * PI), 84); return }
            if (i < 4) { // vỡ: năm mảnh văng ra rồi nằm yên
              const r = ta - t1; a += toe(X1, Y1 - 6, r / 0.3, { r: 26, d: 62, n: 7, g0: 185, g1: 355, w: 11 })
              MANH.forEach(([dx, dy, q], j) => { const v = kep(r / 0.42), nx = X1 + dx * (60 + 30 * ((i + j) % 3)) * (1 - (1 - v) ** 1.7), ny = Y1 + dy * 1.7 * S(v * PI) + ((j * 7) % 11) - 4; a += `<g transform="translate(${f(nx)} ${f(ny)}) rotate(${f((j * 77 + i * 40) * v)}) scale(${1.45 - 0.14 * (j % 3)} ${f(1.4 - 0.4 * v)})">${mien(['M-30 10Q-22-20 12-22L4-2L18 12Z', 'M-24-12L10-20Q28-6 22 16L-6 10Z', 'M-14-14L16-6L6 16L-16 10Z'][q], M.trang, 'stroke="#c3cfd3" stroke-width="3" stroke-linejoin="round"')}${q < 2 ? vach(q ? 'M10-12Q20-2 16 11' : 'M-23 5Q-16-13 9-15', M.lam, 4) : ''}</g>` }); return }
            // Cái cuối chạm đất bằng mép, quay tít, càng lúc càng xẹp, rồi nằm im nguyên vẹn.
            const r = ta - t1, c = kep(1 - r / (YEN - t1)), z = c ** 0.7, pha = 26 * r + 9 * r * r, no = 26 * xung(ta, t1, t1 + 0.26); if (r < YEN - t1) a += dia(X1, Y1 - 62 * z * 0.8 - no, 38 * z * C(pha), 0.24 + 0.5 * z * Math.abs(S(pha)), 84) + (c > 0.1 ? vach(`M${X1 - 104} ${Y1 + 6}q-16-16-8-36M${X1 + 104} ${Y1 + 6}q16-16 8-36`, M.trang, f(8 * kep(c * 2))) : ''); else a += dia(X1, Y1, 0, 0.24, 84)
          })
          a += toe(784, YS + 6, (ta - BET) / 0.36, { r: 40, d: 90, n: 6, g0: -70, g1: 10, w: 13 }) + bui(640, YS + 6, (ta - BET) / 0.6, 2.4)
          t.innerHTML = h > 0.01 ? a : ''; t.style.opacity = f(h * 100) / 100
        }
      },
    },
  })

  /* ================= 躲: trốn tìm, sau gốc cây chỉ còn đôi mắt ================= */
  const XC = 716, YC = 878, HOC = 664, QUAY = 3.85
  const than1 = 'M590 888C614 850 610 770 604 700C600 620 598 540 588 440H846C836 540 832 620 830 700C826 770 824 850 850 888C810 902 776 884 748 896C718 906 690 884 662 896C634 904 612 902 590 888Z', hoc = `M${XC + 2} ${HOC - 58}C${XC + 56} ${HOC - 60} ${XC + 86} ${HOC - 32} ${XC + 84} ${HOC + 4}C${XC + 82} ${HOC + 42} ${XC + 48} ${HOC + 58} ${XC} ${HOC + 57}C${XC - 48} ${HOC + 57} ${XC - 84} ${HOC + 38} ${XC - 83} ${HOC}C${XC - 82} ${HOC - 38} ${XC - 50} ${HOC - 58} ${XC + 2} ${HOC - 58}Z`
  const GACH = (() => { let s = hop(-30, 372, 330, 846, 6, '#e3cdb0'); for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const w = 92, a = i * w - 60 - (j % 2 ? 46 : 0), b = 380 + j * 52, x0 = Math.max(-28, a), x1 = Math.min(324, a + w - 8); if (x1 - x0 > 8) s += hop(x0, b, x1, b + 44, 4, ['#b8674c', '#c0705a', '#ab5c43'][(i * 2 + j) % 3]) } return s + hop(-30, 356, 338, 384, 6, '#9a5038') })()
  Object.assign(CANH, {
    躲: {
      lon: 3.75, dat: 866, D: 9.6, vai: { tim: { ai: 'muctinh', x: 176, y: 878, lon: 0.76, them: ['aomau cam'] }, muc: { ai: 'muctinh', x: 446, y: 850, them: ['mieng 2.12 hau 2.55 0'] } },
      dien: ['0.4 muc nhin trai', '0.85 muc nhin phai', '7.2 tim mat do 0.8'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.tim, n = vai.tim.m, chay = khoang(ta, 0.85, 1.95, 0.12), v = len(ta, 0.85, 1.1), ra = len(ta, 1.98, 0.18) * (1 - len(ta, 2.5, 0.12)) ; p.nhinRot *= 0.4; q.nhinRot = 0
        // Rón rén chạy ra sau gốc cây, thò đầu ngó một cái, thụt vào.
        const X = 446 + (XC - 446) * v; datChan(vai, the, 'muc', X - 118 * ra, 850, X - 446, chay, 34); p.rot += 9 * chay - 13 * ra; p.dy -= 5 * Math.abs(S(ta * 11)) * chay; p.dat = 1 - len(ta, 1.6, 0.3); p.q += 0.06 * chay
        hai(p, (s) => ({ c: [s * 45, -60 + 9 * S(ta * 14 + s * 1.5)], k: 0.9 }), chay); hai(p, (s) => ({ c: [s * 23, -12], k: 0.3 }), len(ta, 1.8, 0.2)); if (ra > 0) trong(p, m, 190, 620, ra)
        // Trong hốc cây: mắt đảo theo con đi tìm, nó nhìn sang thì nhắm tịt.
        const nin1 = khoang(ta, 2.7, 9.4, 0.12); if (nin1) { p.gx = moc([[2.7, -0.9], [4.2, -0.9], [5, -0.9], [5.35, 0.9], [5.9, 0.9], [6.2, -0.9], [8, -0.9], [8.3, 0], [9.6, 0]], ta)[0]; p.gy = 0; p.chan = (i, [a, b]) => [a * 0.7, b] } if (ta > 6.75 && ta < 7.55) p.mat = 'chat'; if (ta > 8.35 && ta < 9.2) p.mat = 'vui'
        // Con đi tìm: úp mặt vào tường đếm, quay ra, ngó hai bên, gãi đầu.
        const u = len(ta, QUAY, 0.5); this.goc = tron(180, 360, u); const dem = [0.6, 1.65, 2.75].reduce((s, a) => s + xung(ta, a, a + 0.4), 0); q.q += 0.06 * dem; hai(q, (s) => ({ c: [s * 25, -73], k: 1.3, dai: 64 }), 1 - len(ta, QUAY - 0.1, 0.3)); q.dy -= 12 * xung(ta, QUAY, QUAY + 0.35)
        q.gx = moc([[QUAY, 0], [4.5, 0], [4.8, -0.95], [5.5, -0.95], [5.85, 0.95], [6.4, 0.95], [6.7, 0.95], [7.5, 0.95], [7.9, 0], [9.6, 0]], ta)[0]; if (ta < QUAY + 0.2) q.gx = q.gy = 0; const buoc = len(ta, 6.1, 0.6) ; const X2 = 176 + 74 * buoc; datChan(vai, the, 'tim', X2, 878, 74 * buoc, khoang(ta, 6.1, 6.7, 0.1), 30); q.rot += 7 * khoang(ta, 6.6, 7.6, 0.2)
        q.tay.P = phaTay(q.tay.P, { c: [27 + 4 * S(ta * 17), -99], k: 1.4, dai: 74 }, khoang(ta, 7.7, 9.3, 0.25))
      },
      dung(x) {
        khongVien(x.vai.muc, x.vai.tim); const g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), n = x.vai.tim.m; DO_CANH.quayNguoi(n, this.goc); bong(g, h, mien('M-20 1040V812Q300 796 560 806T1044 800V1040Z', CO) + GACH + E(XC + 6, 896, 190, 20, '#8faa79') + cumCo(420, 960, 1, ta) + cumCo(90, 975, 1, ta))
          const z = 0.6 + 0.4 * nay(hien), rung1 = 1.4 * rung(ta, 2.6, 16, 4); let s = `<g opacity="${h}" transform="translate(${XC} ${YC}) rotate(${f(rung1)}) scale(${f(z * 1000) / 1000}) translate(${-XC} ${-YC})"><path fill-rule="evenodd" fill="${THAN}" d="${than1}${hoc}"/>${vach(hoc, THAN_DAM, 11)}${vach('M640 480Q646 540 644 584M668 760Q662 812 652 852M782 770Q784 820 796 856M790 470Q784 520 786 566', THAN_DAM, 8)}${mien(outline([[560, 460], [470, 440], [414, 360], [440, 262], [530, 214], [590, 130], [706, 82], [832, 118], [900, 206], [984, 262], [992, 370], [930, 446], [846, 462], [716, 440]]), M.luc)}${mien(outline([[520, 330], [560, 250], [640, 236], [690, 190], [770, 196], [700, 262], [640, 300], [590, 350]]), '#74a463')}${[[520, 400, 0], [850, 380, 1], [890, 290, 0]].map(([a, b]) => vach(`M${a} ${b}q22 20 48 2`, '#46703a', 8)).join('')}${cumCo(596, 902, 1.1, ta)}${cumCo(852, 904, 1.1, ta)}</g>`
          ;[[0.6, 1, M.ngoc], [1.65, 2, M.cam], [2.75, 3, M.son]].forEach(([a, c, m]) => { const k = Math.min(nay((ta - a) / 0.28), 1 - muot((ta - a - 0.72) / 0.22)); if (k > 0.2) s += `<g transform="translate(176 ${f(262 - 14 * kep((ta - a) / 0.9))}) scale(${f(k * 100) / 100})">${so(0, 0, c, 170, m)}</g>` })
          t.innerHTML = s
        }
      },
    },
  })

  /* ================= 歇: nửa đường thì ngồi xuống tảng đá, xoa chân, rồi đi tiếp ================= */
  const DA_X = 556, NGOI = 2.35, DUNG = 6.55
  Object.assign(CANH, {
    歇: {
      lon: LN, dat: 1000, D: 10, vai: { nui: { ai: 'nuileogan', x: 512 }, da: { ai: 'tangda', x: K_XIE.X(DA_X), y: K_XIE.Y(doc(DA_X)) + 14, lon: 1.62 / LN }, muc: { ai: 'muctinh', x: 196, y: 884, lon: 1, them: ['balodi', 'mohoi 0.5 3.1', 'mieng 0.7 ha 2.2 0 3 hato 3.35 cuoi 4.6 ha 5.1 cuoi 6.3 0'] } }, net: { nui: [0, 1, 2, 3], da: [4, 5, 6], muc: [7, 8, 9, 10, 11, 12] },
      dien: ['0.4 da nhin trentrai', '0.5 muc mat lo 1.35', '1.88 muc mat tron 0.4', '2.45 muc mat chat 0.5', '2.5 da mat chat 0.75', '3.35 da nhin len', '3 muc mat ngu 3.05', '6.7 muc nhin trenphai', '7.3 muc mat vui 0.9', '7.1 da mat vui 1.6', '7 da nhin trenphai'],
      nhip(t) { return t < 4 ? nhipLeo(t, 0.35, 3, 0.62) : nhipLeo(t, 7.15, 4, 0.62) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, d = the.da, l = this.nhip(ta), sau = ta >= 4, z = K_XIE.z, ngoi = len(ta, NGOI, 0.5) * (1 - len(ta, DUNG, 0.45)), leo = (ta > 0.35 && ta < 2.21) || (ta > 7.15 && ta < 9.63) ? 1 : 0
        nin(vai.nui.m, the.nui, ta, this.D, 0); nin(vai.da.m, d, ta, this.D, 0); the.nui.dat = d.dat = 0; p.nhinRot *= 0.3; d.q += 0.13 * ngoi + 0.12 * rung(ta, NGOI + 0.4, 16, 5) - 0.1 * rung(ta, DUNG + 0.2, 16, 5)
        const x = sau ? tron(DA_X + 6, 760, l.n / 4) : tron(352, 512, l.n / 3) + 44 * len(ta, NGOI - 0.12, 0.45)
        dungDoc(vai, the, K_XIE, x, (x - 352) * z, leo * l.co); const day1 = 1.62 * 92, h = ngoi * (day1 - 44) + 34 * xung(ta, NGOI, NGOI + 0.45) + 20 * xung(ta, DUNG, DUNG + 0.45); p.dy -= h / m.s
        p.rot += 11 * khoang(ta, 0.35, 2.2, 0.2) + 10 * khoang(ta, 7.15, 9.8, 0.25) + 4 * l.co * leo + 5 * ngoi; p.q += 0.17 * ngoi + 0.03 * S(ta * 7) * khoang(ta, 0.5, 3.4, 0.3) + 0.12 * rung(ta, NGOI + 0.42, 14, 5) - 0.07 * xung(ta, 6.95, 7.3)
        // Ngồi: một chân duỗi ra trước, tua đỏ lên vì mỏi; hai tay ôm lấy mà xoa.
        const cu = p.chan, xoa = khoang(ta, 3.3, 6.35, 0.3), lac = S(ta * 7.5), duoi1 = [70, -29]; if (ngoi) p.chan = (i, c) => { const a = cu ? cu(i, c) : c, b = i === 4 ? [duoi1[0] + 1.5 * lac * xoa, duoi1[1] - 2 * S(ta * 3.7) * xoa] : [c[0] * 1.05 - 9 + i, c[1] + 9 + (i % 2) * 5]; return [tron(a[0], b[0], ngoi), tron(a[1], b[1], ngoi)] }
        this.chan = m.raSan(p, duoi1); this.xoa = xoa; this.ngoi = ngoi
        p.tay.P = phaTay(p.tay.P, { c: [53 + 6 * lac, -33 + lac], k: 1.1, dai: 48, tr: 1 }, xoa); p.tay.T = phaTay(p.tay.T, { c: [42 - 6 * lac, -15 - lac], k: 0.5, dai: 70 }, xoa); if (ngoi > 0.5 && ta > 3) { p.gx = tron(p.gx, 0.7, xoa); p.gy = tron(p.gy, 0.8, xoa) }
        // Gậy: chống lúc đi, dựng vào tảng đá lúc ngồi.
        const cam = 1 - khoang(ta, NGOI + 0.1, 6.95, 0.35), mui = (sau ? tron(DA_X + 6, 760, Math.min(4, l.g) / 4) : tron(352, 512, Math.min(3, l.g) / 3)) + 60, A = [K_XIE.X(mui), K_XIE.Y(doc(mui)) + 6 - 46 * l.nang * leo], A1 = [K_XIE.X(DA_X) + 176, K_XIE.Y(674) + 14]
        this.cam = cam; this.gay = thanGay([tron(A1[0], A[0], cam), tron(A1[1], A[1], cam)], tron(A1[0] - 66, m.x + 170, cam), 325); if (cam > 0.5) tayToi(vai, the, 'muc', 'P', this.gay.tay, muot(cam * 2 - 1) * khoang(ta, 0.2, 9.9, 0.2), { k: 0.6, dai: 50 }); if (leo) trong(p, m, m.x + 300, m.y - 520)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const o = x.vai.da.m.mon.at(-1); if (o.song) o.sang = () => 0; const nen = troi(x.sau, TROI), g = x.el(x.sau, 'g'), s1 = sauLung(x.vai.muc), t = x.el(x.truoc, 'g'), c4 = x.vai.muc.m.chan[4], ngon = el(x.vai.muc.m.g, 'use', { href: '#' + c4.id }); c4.after(ngon); ngon.style.setProperty('--muc', '#e0503f'); ngon.setAttribute('fill', '#e0503f'); const deo = (t) => 1 - khoang(t, NGOI + 0.3, DUNG + 0.4, 0.2), BL = DO_THEM.balodi(); for (const q of x.vai.muc.m.mon.slice(0, 3)) q.sang = deo; const balo = BL.slice(0, 2).map((q) => q.ve).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), cam = this.cam, moi = this.ngoi * (1 - 0.92 * len(ta, 3.8, 2.3)) * (0.86 + 0.14 * S(ta * 8)); nen(h); bong(g, h, cham(150, 210, 78, '#f2b632') + may(430 + ta * 8, 190, 0.95) + may(840 - ta * 6, 120, 0.6) + mien('M-20 1040V700L90 560L210 680L330 590L520 760V1040Z', '#a9c4cd'))
          ngon.style.display = moi > 0.02 ? '' : 'none'; ngon.style.opacity = f(moi * 100) / 100
          const gayS = h < 0.05 ? '' : `<g opacity="${f(h * 100) / 100}">${veGay(this.gay, 1.05, cam > 0.9)}</g>`; const bo = (1 - deo(ta)) * h; s1.innerHTML = (bo > 0.02 ? `<g transform="translate(214 ${f(K_XIE.Y(doc(392)) + 6)}) rotate(-9) scale(${f(2.8 * (0.7 + 0.3 * bo) * 100) / 100}) translate(0 16)" opacity="${f(bo * 100) / 100}">${balo}</g>` : '') + (cam < 0.5 ? gayS : '')
          // Tua chân thở phì: mỗi lần tay vuốt qua là một cụm khói trắng bé xíu.
          let k = cam >= 0.5 ? gayS : ''; const [X, Y] = this.chan; for (let i = 0; i < 4; i++) { const u = (ta - 3.55 - i * 0.7) / 0.85; if (u > 0 && u < 1) k += [0, 1, 2].map((j) => cham(f(X + 24 + (34 + 22 * j) * u), f(Y - 14 - (40 + 24 * j) * u - 5 * S(u * 8 + j)), f((9 + 4 * j) * S(u ** 0.7 * PI)), M.trang)).join('') }
          t.innerHTML = k
        }
      },
    },
  })

  /* ================= 爬: bò sát đất, rồi ôm thân cây trèo ================= */
  const TX = 742, YB = 892, TOI = 2.95
  /** Nhịp trèo: [giây, độ cao]. Lên hai nấc, tụt một nấc, lại lên. */
  const TREO = [[2.95, 0], [3.1, 0], [3.5, 74], [3.65, 74], [4.05, 150], [4.3, 150], [4.55, 78], [4.95, 78], [5.35, 160], [5.5, 160], [5.9, 240], [6.05, 240], [6.45, 318]]
  Object.assign(CANH, {
    爬: {
      lon: 3.35, dat: YB, D: 9.2, vai: { muc: { ai: 'muctinh', x: 256, them: ['mieng 4.3 hato 4.75 0 6.6 cuoito 8.7 0', 'mohoi 4.9 6.5'] } },
      dien: ['0.4 muc nhin phai', '3.1 muc mat chat 0.42', '3.65 muc mat chat 0.42', '4.27 muc mat hoang 0.62', '4.95 muc mat gian 1.5', '6.6 muc mat vui 2'],
      BO: [0.75, 1.27, 1.79], n(t) { return this.BO.reduce((s, a) => s + muot((t - a - 0.1) / 0.4), 0) },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, nam = len(ta, 0.35, 0.4) * (1 - len(ta, 2.38, 0.5)), n = this.n(ta), co = this.BO.reduce((s, a) => s + xung(ta, a - 0.14, a + 0.4), 0), cao = moc(TREO, ta)[0], om = len(ta, 2.5, 0.45), X = 256 + 72 * n + (TX - 118 - 256 - 72 * 3) * len(ta, 2.38, 0.5)
        // Bò: người nằm rạp, đầu hướng về gốc cây, co lại rồi rướn dài ra.
        m.x = X; m.y = YB; p.nhinRot *= 0.3; p.xoay = 82 * nam; const day = m.tam * m.s; p.dy += nam * (-day - 33 * m.s + 6 * co) / m.s; p.dau = -78 * nam; p.q += nam * (0.2 * co - 0.1 + 0.04 * S(n * 2 * PI)); p.dat = 1 - om * kep(cao / 40)
        const v = n % 1, tr = S(n * PI * 2) ; if (nam > 0.02) { p.tay.P = phaTay(p.tay.P, { c: [23 + 3 * tr, -96 - 26 * co], k: 0.5, dai: 62 }, nam); p.tay.T = phaTay(p.tay.T, { c: [-34, -92 + 26 * co - 13], k: 0.8, dai: 62 }, nam); p.chan = (i, [a, b]) => [a + 5 * S(n * 6 + i * 1.7) * nam, b + (3 + 5 * S(n * 2 * PI + i * 1.3)) * nam] }
        // Trèo: hai tay với lên trước, người kéo theo sau.
        if (om) {
          const sap = [3.1, 3.65, 4.95, 5.5, 6.05].reduce((s, a) => s + xung(ta, a - 0.16, a + 0.24), 0), keo = [3.1, 3.65, 4.95, 5.5, 6.05].reduce((s, a) => s + xung(ta, a + 0.02, a + 0.42), 0), tut = khoang(ta, 4.27, 4.62, 0.06), het = len(ta, 6.5, 0.3)
          p.dy -= (cao + 14 * om) / m.s; p.rot += 9 * om + 4 * S(ta * 40) * tut * 0.4; p.q += 0.1 * sap - 0.11 * keo - 0.06 * tut + 0.12 * rung(ta, 4.55, 17, 6)
          const H = YB - cao - 14, voi = (a) => H - 150 - 72 * a; tayToi(vai, the, 'muc', 'P', [TX + 52, voi(sap) - 62 - 20 * tut], om, { k: 0.6, dai: 40 }); tayToi(vai, the, 'muc', 'T', [TX + 44, voi(sap) + 84 - 20 * tut], om, { k: 0.2, dai: 60 })
          const cu = p.chan; p.chan = (i, c) => { const a = cu ? cu(i, c) : c, b = i > 1 ? [30 + i * 5, -20 + i * 5 + 5 * keo] : [a[0] + 7, a[1] + 5 + 3 * S(ta * 7 + i) + 4 * tut * S(ta * 40 + i)]; return [tron(a[0], b[0], om), tron(a[1], b[1], om)] }
          if (ta < 6.5) trong(p, m, TX, H - 700, om * (1 - tut)); if (ta > 4.25 && ta < 4.7) p.gy = 0.9
        }
      },
      dung(x) {
        khongVien(x.vai.muc); const g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); const T1 = 'M668 896C692 850 690 760 688 660C686 540 692 420 700 250H790C794 420 796 540 798 660C800 760 798 850 826 896C800 906 776 892 748 902C722 910 694 894 668 896Z'
        return (ta, the, { hien }) => {
          const h = kep(hien), r = 1.1 * rung(ta, 4.55, 15, 4) + 0.6 * rung(ta, TOI, 15, 5)
          bong(g, h, mien('M-20 1040V820Q300 802 560 814T1044 806V1040Z', CO) + E(TX + 6, 900, 150, 18, '#8faa79') + [[90, 860], [210, 975], [470, 960], [930, 960]].map(([a, b]) => cumCo(a, b, 1, ta)).join('') + `<g transform="rotate(${f(r)} ${TX} 900)">` + mien(outline([[470, 250], [496, 150], [590, 118], [640, 44], [752, 26], [858, 52], [900, 124], [984, 160], [1000, 262], [930, 330], [820, 346], [730, 322], [620, 350], [520, 330]]), M.luc) + mien(outline([[560, 200], [610, 160], [690, 140], [740, 92], [812, 106], [760, 170], [690, 204], [620, 240]]), '#74a463') + mien(T1, THAN) + vach('M722 420V500M762 470V560M718 640Q720 700 714 742M770 700V770M740 800V850', THAN_DAM, 8) + mien('M700 330Q748 356 790 326L790 250H700Z', '#46703a') + mien(outline([[590, 250], [680, 232], [770, 244], [872, 226], [936, 270], [858, 320], [768, 312], [690, 330], [610, 306]]), M.luc) + '</g>' + cumCo(664, 906, 1.1, ta) + cumCo(832, 908, 1.1, ta))
          let s = ''; for (let i = 0; i < 6; i++) { const u = (ta - 4.32 - i * 0.045) / 0.85; if (u > 0 && u < 1) s += `<path d="M-10-5L8-7L11 5L-6 7Z" fill="${i % 2 ? THAN_DAM : '#a8673a'}" transform="translate(${f(TX - 46 + i * 19 + (i % 2 ? 26 : -22) * u)} ${f(600 + 300 * u * u)}) rotate(${f(300 * u + i * 60)})"/>` } if (ta > 4.27 && ta < 4.62) s += vach(`M${TX - 210} ${520}v80M${TX - 244} 580v70M${TX + 104} 500v84`, M.trang, 9)
          for (const a of this.BO) s += bui(256 + 72 * this.n(a) - 190, YB + 4, (ta - a - 0.1) / 0.5, 0.8, -1); t.innerHTML = s
        }
      },
    },
  })

  /* ================= 冲: theo lá cờ, cả nhóm lao lên dốc ================= */
  const DOC_C = 15.5, TAN_C = Math.tan(DOC_C / deg), YC0 = (X) => 836 - (X - 330) * TAN_C, LAO = 1.45, TOI_C = 5.3
  const QUAN = [['c1', 378, 76, 0.66, 'cham', 0.1], ['c3', 188, 74, 0.66, 'ngoc', 0.25], ['c2', 282, -130, 0.62, 'nghe', 0.42], ['c4', 122, -124, 0.62, 'tia', 0.6]]
  /** Quãng cả nhóm đã chạy: phần chạy trong khung và phần cảnh vật trôi ngược lại. */
  const chayC = (t) => { const u = kep((t - LAO) / (TOI_C - LAO)), v = u < 0.12 ? (u * u) / 0.24 : u > 0.9 ? 0.94 - 0.06 - ((1 - u) ** 2) / 0.2 + 0.01 : u - 0.06; return 1150 * kep(v / 0.89) }
  Object.assign(CANH, {
    冲: {
      lon: 3.6, dat: 836, D: 8.4, vai: { ...Object.fromEntries([...QUAN].reverse().map(([k, X, dy, c, m]) => [k, { ai: 'muctinh', x: X, y: YC0(X) + dy, lon: c, them: ['aomau ' + m, `mieng ${LAO} hato ${TOI_C} cuoito 7.9 0`] }])), muc: { ai: 'muctinh', x: 562, y: YC0(562), them: [`mieng 0.85 hato ${TOI_C} cuoito 7.9 0`] } },
      dien: ['0.4 muc nhin phai', '0.9 muc mat gian 4.3', '5.5 muc mat vui 2.3', '5.5 muc nhin ta', ...QUAN.flatMap(([k, , , , , a]) => [`${0.3 + a / 2} ${k} nhin phai`, `${1.2 + a / 3} ${k} mat gian ${3.9}`, `${5.5 + a / 3} ${k} mat vui 2.2`])],
      sua(the, ta, vai) {
        const q = chayC(ta), chay = khoang(ta, LAO, TOI_C, 0.16), xong = khoang(ta, TOI_C + 0.15, 8.1, 0.2), doi1 = 60 * len(ta, LAO, 2.6), moi = [['muc', 562, 0, 1, '', 0], ...QUAN]
        for (const [k, X0, dy, , , a] of moi) {
          const p = the[k], m = vai[k].m, X = X0 + doi1 + 11 * S(ta * 2.3 + a * 9) * chay; p.nhinRot *= 0.3; datChan(vai, the, k, X, YC0(X) + dy + 5, q + a * 90, chay, 44); const nh = Math.abs(S(((q + a * 90) / m.s / 44) * PI * 2)); p.dy -= 7 * nh * chay; p.rot += 13 * chay - 6 * xung(ta, 1.05, 1.5) * (k === 'muc' ? 1 : 0.8); p.q += 0.09 * xung(ta, 1.1, LAO + 0.12); p.dat = 0
          const cu = p.chan; p.chan = (i, c) => { const [e, g] = cu ? cu(i, c) : c; return [e, g - e * TAN_C] }
          if (k !== 'muc') { hai(p, (s) => ({ c: [s * 47 + 8, -58 - 26 * S(ta * 15 + s * 1.5 + a * 9)], k: 0.9, dai: 52 }), chay); hai(p, GIO2(ta + a, 4), xong) } p.dy -= 15 * Math.abs(S((ta - TOI_C - a * 0.6) * 5.5)) * khoang(ta, TOI_C + 0.2 + a * 0.3, 7.4, 0.15)
        }
        // Con cầm cờ: giơ cờ lên, phất chỉ về phía trước, rồi dẫn đầu.
        const p = the.muc, m = vai.muc.m, gio = len(ta, 0.45, 0.35), chi = len(ta, 0.95, 0.22) * (1 - len(ta, TOI_C + 0.1, 0.3)); p.tay.P = phaTay(phaTay(p.tay.P, { c: [44, -72], k: 0.8, dai: 56 }, gio), { c: [55, -62 + 3 * S(ta * 13) * chay], k: 0.6, dai: 56 }, chi); p.tay.T = phaTay(p.tay.T, { c: [-48, -50 - 20 * S(ta * 15)], k: 0.9 }, chay); p.tay.T = phaTay(p.tay.T, GIO2(ta)(-1), xong)
        this.co = m.raSan(p, p.tay.P.c); this.ngaCo = -7 * gio + 22 * chi - 6 * xung(ta, 0.75, 1.05) + 2.5 * S(ta * 14) * chay + 6 * S(ta * 5) * xong; this.q = q; this.chay = chay
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const nen = troi(x.sau, TROI), g = x.el(x.sau, 'g'), buiS = x.el(x.sau, 'g'), coG = x.el(x.truoc, 'g'), t = x.el(x.truoc, 'g')
        // Cờ đuôi nheo màu cam trơn, không giống cờ nước nào.
        const co = (h, tt) => { const a = 9 * S(tt * 5.3), b = 11 * S(tt * 5.3 - 1.6); coG.style.opacity = f(kep(h) * 100) / 100; coG.innerHTML = hop(-9, -208, 9, 2, 8, GO_DAM) + mien(`M5-200C45 ${f(-204 + a)} 82 ${f(-176 + b)} 126 ${f(-158 + b)}C84 ${f(-146 + b)} 44 ${f(-122 - a)} 5-112Z`, M.cam, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`) + vach(`M9-156Q50 ${f(-164 + a)} 92 ${f(-160 + b)}`, '#f6a860', 8) + cham(0, -214, 14, GO) }
        return (ta, the, { hien }) => {
          const h = kep(hien), q = this.q; nen(h); const cay = (X, k) => { const Y = YC0(X) - 78; return `<g transform="translate(${f(X)} ${f(Y)}) scale(${k})">${mien('M-15 6L-11-110H11L15 6Z', THAN)}${mien(outline([[-78, -92], [-92, -160], [-58, -222], [0, -262], [60, -224], [92, -158], [76, -92], [0, -78]]), M.luc)}</g>` }
          const cung = (X0, n) => X0 - q * C(DOC_C / deg) + n
          bong(g, h, may(230 - q * 0.05, 210, 0.9) + may(640 - q * 0.05, 130, 0.62) + [[60, 0.9], [830, 1], [1330, 0.85], [1890, 1.05]].map(([X, k]) => { const a = cung(X, 0); return a > -140 && a < 1160 ? cay(a, k) : '' }).join('') + mien(`M-20 ${f(YC0(-20) - 88)}L1044 ${f(YC0(1044) - 88)}V1040H-20Z`, CO) + Array.from({ length: 16 }, (_, i) => { const X = cung(i * 142 - 30, 0), Y = YC0(X) + 96 + (i * 67) % 170; return X > -50 && X < 1080 && Y < 1060 ? cumCo(f(X), f(Y), 1, ta) : '' }).join('') + mien(`M-20 ${f(YC0(-20) - 74)}L1044 ${f(YC0(1044) - 74)}V${f(YC0(1044) + 58)}L-20 ${f(YC0(-20) + 58)}Z`, '#d3bf98'))
          // Bụi cuộn lên sau từng đôi chân.
          let b = '', c = ''; for (let i = 0; i < 72; i++) { const a = LAO + 0.02 + i * 0.054; if (a > TOI_C) break; const u = (ta - a) / 1.05, tr = i % 5 < 2; if (u <= 0 || u >= 1) continue; const X = [470, 350, 230, 130, 40, 290, 90][(i * 3) % 7] + 60 * len(a, LAO, 2.6) - 200 * u, Y = YC0(X) + (tr ? 64 : -40) - (tr ? 26 : 110 + ((i * 37) % 120)) * u, R = ((tr ? 30 : 44) + ((i * 13) % 34)) * S(Math.min(1, u * 1.1 + 0.12) * PI), q1 = cham(f(X), f(Y), f(R), ['#efe6d0', '#e3d5b6', '#f6eedb'][i % 3]); b += q1 }
          if (this.chay > 0.05) b += `<g transform="rotate(${-DOC_C} 400 500)">${vetGio(40, 250, 520, 260, ta, this.chay, { n: 5 })}</g>`; buiS.innerHTML = b
          coG.setAttribute('transform', `translate(${f(this.co[0])} ${f(this.co[1])}) rotate(${f(this.ngaCo)}) translate(0 74)`); co(h, ta * 1.7); t.innerHTML = cham(f(this.co[0]), f(this.co[1]), 13, h > 0.5 ? M.muc : 'none') + c
        }
      },
    },
  })

  /* ================= 滚: cuộn tròn, lăn từ đỉnh đồi xuống ================= */
  const RL = 118, LBL = RL / 36, LAN = 1.95, HETL = 4.55, DOI = [[-120, 492], [120, 486], [250, 500], [360, 566], [470, 664], [590, 772], [700, 844], [800, 868], [900, 872], [1160, 872]]
  const mat1 = (K) => (X) => { let i = 0; while (i < K.length - 2 && X > K[i + 1][0]) i++; const d = (j) => { const a = K[Math.max(0, j - 1)], b = K[Math.min(K.length - 1, j + 1)]; return (b[1] - a[1]) / (b[0] - a[0]) }, [x0, y0] = K[i], [x1, y1] = K[i + 1], w = x1 - x0, t = kep((X - x0) / w), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * w * d(i) + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * w * d(i + 1) }
  const doi1 = mat1(DOI), xLan = (t) => { const u = kep((t - LAN) / (HETL - LAN)); return tron(202, 770, u < 0.72 ? 0.82 * (u / 0.72) ** 2.1 : 0.82 + 0.18 * (1 - (1 - (u - 0.72) / 0.28) ** 2.2)) }
  /** Cỏ dính vào quả bóng mực: [góc, giây dính, độ xiên]. */
  const COD = Array.from({ length: 15 }, (_, i) => [(i * 137.5) % 360, 2.5 + i * 0.12, ((i * 53) % 50) - 25])
  const nhanhCo = (k) => vach('M-5 3Q-8-8-15-13M0 3Q0-10 1-19M5 3Q8-8 15-12', '#7fa765', 4.2 * k)
  NHAN_VAT.mucbong = vat('Mực cuộn tròn', 72, 72, outline(Array.from({ length: 10 }, (_, i) => [S((i * PI) / 5) * 36, -36 - C((i * PI) / 5) * 36])), { x: 11, y: -39, to: 1.25 }, () => [
    { lop: 'than', san: 1, goc: [0, -36], ve: vach('M27-20C15-7-10-5-22-20C-29-30-28-45-20-54M20-12C10-6-2-5-10-9', '#4a443a', 2.2) }])
  /** Cỏ dính quanh người: 'dinhco bong' cho quả bóng, 'dinhco nguoi' cho con mực đã duỗi ra. */
  DO_THEM.dinhco = (k, kieu = 'nguoi') => kieu === 'bong' ? [{ lop: 'than', san: 1, goc: [0, 0], ve: COD.map(([a, , x], i) => `<g transform="rotate(${f(a)} 0 -36) translate(0 ${i % 3 ? -70 : -52}) rotate(${x}) scale(.62)">${nhanhCo(1.1)}</g>`).join(''), song: (g, t) => { [...g.children].forEach((e, i) => { e.style.display = t > COD[i][1] ? '' : 'none' }) } }]
    : [{ lop: 'truoc', thu: 0, goc: [0, -60], ve: [[-20, -106, -40], [6, -123, 8], [25, -98, 50], [-29, -76, -70], [28, -66, 70], [-14, -86, -10], [13, -80, 24], [-25, -34, -50], [18, -30, 30], [-4, -27, -8], [30, -44, 80]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(.68)">${nhanhCo(1.1)}</g>`).join('') }]
  Object.assign(CANH, {
    滚: {
      lon: 3.65, dat: 492, D: 8.6, vai: { muc: { ai: 'muctinh', x: 202, cuoi: { x: 770, y: 870 }, hoa: [{ ai: 'mucbong', t: 0.95, giay: 0.6, them: ['dinhco bong'] }, { ai: 'muctinh', t: 4.85, giay: 0.6, them: ['dinhco', 'mieng 5.5 luon 7.3 cuoi 8.3 0'] }] } },
      dien: ['0.3 muc nhin xuongphai', '1.6 muc mat tron 0.5', '2.2 muc mat chat 2.4', '4.6 muc mat xoay 2.6', '7.2 muc mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, v = vai.muc, X = xLan(ta) - 13 * xung(ta, 1.6, LAN + 0.05), a = Math.atan((doi1(X + 6) - doi1(X - 6)) / 12), tron1 = ta > 1.25 && ta < 5.15, q = X - 202, say = khoang(ta, 5.35, 7.4, 0.3)
        // Quả bóng chạm đất ở chân đường pháp tuyến: tâm lệch theo dốc, không lún vào đồi.
        const cx = X + RL * S(a), cy = doi1(X) - RL * C(a); for (const m of [v.m, ...v.chuoi.map((c) => c.m)]) { m.x = tron1 ? cx : X; m.y = tron1 ? cy + RL : doi1(X) + 5 } v.chuoi[0].m.s = LBL
        p.nhinRot *= 0.3; p.dat = 0; p.q += 0.2 * xung(ta, 0.6, 1.1); if (tron1) { p.xoay = (q / RL) * deg * 0.94 * (1 - 0) + 6 * rung(ta, HETL, 6, 2); const g = ((p.xoay % 360) + 360) % 360; if (ta > 4.6) p.xoay = tron(p.xoay, Math.round(p.xoay / 360) * 360, len(ta, 4.5, 0.4)); p.q = 0.05 * xung(ta, 2.4, 4.2) * S(ta * 23) } else { p.rot += 9 * S((ta - 5.4) * 3.9) * say; giuChan(p); hai(p, (s) => ({ c: [s * 50, -30 - 13 * s * S((ta - 5.4) * 3.9)], k: 0.8 }), say); p.tay.P = phaTay(p.tay.P, { c: [22 + 4 * S(ta * 13), -98], k: 1.4, dai: 70 }, khoang(ta, 7.3, 8.4, 0.2)) }
        if (ta < 1.2) p.dy -= 4 * xung(ta, 0.4, 0.75); this.a = a; this.tam = [cx, cy]
      },
      dung(x) {
        khongVien(x.vai.muc); const nen = troi(x.sau, TROI), g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); let d = 'M-20 1040'; for (let X = -20; X <= 1044; X += 12) d += `L${X} ${f(doi1(X))}`; d += 'L1044 1040Z'
        const CO1 = [60, 210, 300, 372, 450, 530, 610, 690, 950, 1000]
        return (ta, the, { hien }) => {
          const h = kep(hien), X = xLan(ta), nhanh = Math.max(0, xLan(ta + 0.02) - xLan(ta - 0.02)) / 0.04, k = kep((nhanh - 150) / 300); nen(h)
          bong(g, h, cham(850, 190, 74, '#f2b632') + may(560 + ta * 6, 250, 0.85) + `<g transform="translate(952 ${f(doi1(952) + 4)}) scale(.86)">${mien('M-17 6L-12-130H12L17 6Z', THAN)}${mien(outline([[-62, -104], [-76, -190], [-46, -262], [0, -290], [46, -260], [74, -188], [60, -104], [0, -90]]), M.luc)}</g>` + mien(d, CO) + [[120, 640], [260, 760], [190, 920], [420, 860], [560, 950], [720, 965], [900, 940]].map(([a, b]) => cumCo(a, b, 1, ta)).join('') + CO1.map((a) => { const ep = khoang(ta, 0, 99, 0.1) * (X > a + 10 && ta > LAN ? 0.55 : 1); return `<g transform="translate(${a} ${f(doi1(a) + 6)}) rotate(${f(Math.atan((doi1(a + 6) - doi1(a - 6)) / 12) * deg)}) scale(1 ${ep})">${cumCo(0, 0, 1.15, ta)}</g>` }).join(''))
          // Cỏ vụn văng lên sau lưng, vệt gió chạy dọc sườn đồi.
          let s = ''; for (let i = 0; i < 16; i++) { const a = 2.35 + i * 0.13, u = (ta - a) / 0.6; if (u > 0 && u < 1) { const X0 = xLan(a) - 20; s += `<g transform="translate(${f(X0 - (50 + (i % 4) * 24) * u)} ${f(doi1(X0) - 20 - (150 + (i % 3) * 40) * u * (1 - u) * 2)}) rotate(${f(240 * u + i * 50)})">${vach('M-9 0Q0-6 10 0', i % 2 ? CO_DAM : '#7fa765', 6)}</g>` } }
          if (k > 0.03) { const [cx, cy] = this.tam; s += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(this.a * deg)})">${vetGio(-RL - 330, -RL * 0.9, 300, RL * 1.7, ta, k, { n: 4, day: 10 })}</g>` }
          if (ta > 5.4 && ta < 7.3) { const z = khoang(ta, 5.4, 7.3, 0.25), [hx, hy] = x.vai.muc.chuoi[1].m.raSan(the.muc, [0, -124]); for (let i = 0; i < 3; i++) { const w = ta * 4 + (i * 2 * PI) / 3; s += sao(hx + 82 * C(w), hy - 46 + 18 * S(w), 24 * z * (0.8 + 0.2 * S(w)), '#f2b632') } }
          t.innerHTML = s + bui(700, 846, (ta - 3.75) / 0.6, 1.5, -1)
        }
      },
    },
  })

  /* ================= 退: giật lùi trước con chó gầm gừ ================= */
  const LUI = [1.55, 2.45, 3.35, 4.25], XA = [492, 420, 352, 290, 236]
  const lui = (t) => LUI.reduce((s, a, i) => s + (XA[i + 1] - XA[i]) * muot((t - a) / 0.5), XA[0])
  /** Khúc xương, tâm (x, y). */
  const xuong = (x, y, k = 1, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${hop(-42, -10, 42, 10, 5, M.trang) + [[-46, -11], [-46, 11], [46, -11], [46, 11]].map(([a, b]) => cham(a, b, 14, M.trang)).join('') + vach('M-30 5H28', '#dccfb4', 5)}</g>`
  Object.assign(CANH, {
    退: {
      lon: 4.1, dat: 868, D: 8.8, vai: { cho: { x: 838, y: 872, lon: 1.13 }, muc: { ai: 'muctinh', x: XA[0], them: ['mohoi 1 6', 'mieng 0.8 luon 5.6 0 6.6 cuoi 8.2 0'] } },
      dien: ['0.35 muc nhin phai', '0.7 muc mat hoang 0.8', '1.6 muc mat lo 0.01', '0.3 cho nhin trai', '0.65 cho mat gian 4.6', '6 cho mat vui 2.3', '6.7 muc mat vui 0.01', '6.9 muc mat ngu 0.5'],
      CHO: [2.05, 2.95, 3.85, 4.75],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.cho, n = vai.cho.m, X = lui(ta), dang = LUI.reduce((s, a) => s + khoang(ta, a, a + 0.52, 0.1), 0), nhay = this.CHO.reduce((s, a) => s + xung(ta, a, a + 0.34), 0), tien = this.CHO.reduce((s, a) => s + muot((ta - a) / 0.34), 0)
        p.nhinRot = 0; datChan(vai, the, 'muc', X, 868, X - XA[0], dang, 26); const so1 = khoang(ta, 0.8, 5.7, 0.3); if (ta < 6.6) trong(p, m, n.x - 90, n.y - 190)
        // Người ngả ra sau, hai tay xua trước ngực, chân dò từng bước lùi.
        p.rot = (dang ? -7 * dang : 0) - 6 * so1; p.q += 0.05 * so1 + 0.006 * S(ta * 44) * so1 - 0.07 * dang; p.tay.P = phaTay(p.tay.P, { c: [54 + 3 * S(ta * 11), -58 + 4 * S(ta * 11)], k: 0.7, dai: 52 }, so1); p.tay.T = phaTay(p.tay.T, { c: [-49, -34 - 10 * dang], k: 0.9 }, so1); p.tay.T = phaTay(p.tay.T, { c: [17, -83], k: 1.2, dai: 70, tr: 1 }, khoang(ta, 6.7, 8.1, 0.25))
        // Con chó: rung người gầm gừ, nhảy lên từng nhịp, tới khúc xương thì thôi.
        const gam = khoang(ta, 0.65, 5.2, 0.2); n.x = 838 - 24 * tien; q.nhinRot = 0; q.dx += 0.8 * S(ta * 52) * gam; q.dy -= 11 * nhay; q.q += 0.07 * gam - 0.06 * nhay + 0.1 * rung(ta, 6, 14, 4); q.rot += -4 * gam + 3 * S(ta * 9) * khoang(ta, 6, 8.4, 0.2); if (ta > 5.2 && ta < 6) q.gy = 1; if (ta >= 5.2) q.gx = -0.3; if (ta > 6) q.dy -= 6 * Math.abs(S(ta * 7)) * khoang(ta, 6, 7.6, 0.2); this.gam = gam; this.X = X
        this.mom = n.raSan(q, [-18, -37])
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); bong(g, h, hop(-20, 790, 1044, 1044, 0, NEN) + DO_CANH.hangRao(300, 812, 560, { cao: 200 }) + vach('M80 940h70M300 986h54M560 960h60M850 976h64', '#e4d3ae', 9))
          // Vết chân đã lùi qua, khúc xương, hàm răng nhe, sóng gầm.
          const ngam = len(ta, 5.55, 0.35), [mx, my] = this.mom; let s = ''; const xg = xuong(tron(628, mx, ngam), tron(904, my + 16, ngam) - 30 * S(ngam * PI), 0.95 * h, 8 * S(ngam * PI) + (ngam ? 10 * S(ta * 9) * ngam : 0))
          if (this.gam > 0.05) { const z = this.gam; s += `<g transform="translate(${f(mx - 2)} ${f(my + 17)}) scale(${f(z * 100) / 100})">${mien('M-34-13Q0-24 34-13Q36 12 0 14Q-36 12-34-13Z', '#8c2a22')}${mien('M-31-14L-24 0L-17-16L-9-1L-1-18L7-1L15-16L23 0L31-14Q0-23-31-14Z', M.trang)}</g>` + [0, 1, 2].map((i) => { const u = (ta * 1.7 + i / 3) % 1, r = 70 + 110 * u, y = (i - 1) * 6; return vach(`M${f(mx - r)} ${f(my - 34 * (0.6 + u) + y)}q-18 ${f(17 * (0.6 + u))} 0 ${f(34 * (0.6 + u))}t0 ${f(34 * (0.6 + u))}`, M.trang, f(9 * S(u * PI) * z)) }).join('') }
          const k = Math.min(nay((ta - 1.35) / 0.35), muot((6.1 - ta) / 0.3)); s += xg + DO_CANH.muiTen(this.X - 20 - 16 * Math.max(0, S((ta - 1.5) * 7)), 214, 180, 230, k); t.innerHTML = s
        }
      },
    },
  })

  /** Co giãn bề ngang cả một vai quanh chỗ đứng của nó: boc(x, 'muc') trả về hàm (X, k). */
  const boc = (x, ten) => { const g = el(null, 'g'), m = x.vai[ten].m; m.g.before(g); g.append(m.g); return (X, k) => g.setAttribute('transform', k === 1 ? '' : `translate(${f(X)} 0) scale(${k.toFixed(3)} 1) translate(${f(-X)} 0)`) }

  /* ================= 转: xoay tít tại chỗ như con quay ================= */
  const XQ = 1.15, HQ = 5.0, VONG_Q = 10
  Object.assign(CANH, {
    转: {
      lon: 4.95, dat: 872, D: 8.2, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 5.05 luon 7.2 cuoi 7.9 0'] } },
      dien: ['0.35 muc nhin ta', '5.02 muc mat xoay 2.15', '7.2 muc mat vui 0.7'],
      /** Góc đã xoay (độ) và độ nhanh 0…1. */
      goc(t) { const u = kep((t - XQ) / (HQ - XQ)), a = 0.22, b = 0.2, T = 1 - a / 2 - b / 2; return (VONG_Q * 360 * (u < a ? (u * u) / (2 * a) : u > 1 - b ? T - ((1 - u) ** 2) / (2 * b) : u - a / 2)) / T - 34 * xung(t, 0.6, XQ + 0.1) },
      nhanh: (t) => khoang(t, XQ, HQ, 0.75),
      sua(the, ta, vai) {
        const p = the.muc, g = this.goc(ta), n = this.nhanh(ta), c = C(g / deg), say = khoang(ta, HQ, 7.5, 0.35), w = (ta - HQ) * 4.1; p.nhinRot = 0; this.n = n; this.g = g; this.co = 1 - 0.17 * n * (1 - c * c) - 0.05 * n
        if (n > 0.02) p.gx = p.gy = 0; p.q += 0.13 * xung(ta, 0.55, XQ + 0.1) - 0.07 * n; p.rot += 4.5 * S(ta * 6.4) * n - 5 * xung(ta, 0.6, XQ) + (12 * S(w) * (1 - 0.35 * kep((ta - HQ) / 2.4))) * say
        hai(p, (s) => ({ c: [s * (38 + 27 * Math.abs(C(g / deg + s * 0.3))), -58 - 9 * S(g / deg * 2 + s)], k: 0.45, dai: 40 }), n); hai(p, (s) => ({ c: [s * 53, -40 - 17 * s * S(w)], k: 0.7, dai: 52 }), say)
        const loang = 34 * S(w - 0.9) * say; p.dx += loang / vai.muc.m.s; if (n > 0.02) p.chan = (i, [x, y]) => [x * (1 - 0.55 * n) + 5 * S(g / deg + i * 1.3) * n, y + (3 - 3 * Math.abs(S(g / deg + i))) * n]; else if (say > 0.02) { p.chan = (i, [x, y]) => [x + 3 * S(w + i), y - 5 * Math.max(0, S(w * 1.5 + i * 2.1)) * say]; giuChan(p) }
      },
      dung(x) {
        const m = x.vai.muc.m; khongVien(x.vai.muc); const co = boc(x, 'muc'), g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), id = maId('nua'); el(el(x.truoc, 'clipPath', { id }), 'rect', { x: 0, y: 772, width: 1024, height: 260 }); const nua = x.el(x.truoc, 'g', { 'clip-path': `url(#${id})` })
        const E1 = (a) => [512 + 316 * C(a / deg), 772 + 74 * S(a / deg)], cung = 'M' + Array.from({ length: 61 }, (_, i) => E1(52 - i * 4.95).map(f).join(' ')).join('L')
        const vong = (y, rx, ry, a0, dai1, w) => vach('M' + Array.from({ length: 10 }, (_, i) => { const a = a0 - (i / 9) * dai1; return `${f(512 + rx * C(a))} ${f(y + ry * S(a))}` }).join('L'), M.trang, w)
        return (ta, the, { hien }) => {
          const n = this.n * kep(hien); DO_CANH.quayNguoi(m, n > 0.005 ? this.g : 0); co(512, this.co); bong(g, hien, hop(-20, 800, 1044, 1044, 0, NEN) + E(512, 884, 190, 24, NEN_DAM)); let sau = '', tr = ''
          // Vệt gió ôm quanh người, nửa sau khuất, nửa trước đè lên.
          if (n > 0.1) for (const [y, rx, o] of [[372, 176, 0], [520, 214, 2.1], [668, 250, 4.2]]) { const a = -(this.g / deg) * 0.5 + o, q = ((a % (2 * PI)) + 2 * PI) % (2 * PI), s1 = vong(y, rx, rx * 0.2, a, 1.5, f(11 * n)); if (S(q - 0.75) > 0) tr += s1; else sau += s1 }
          for (let i = 0; i < 12; i++) { const a = 1.7 + i * 0.27, u = (ta - a) / 0.6; if (u > 0 && u < 1 && a < HQ) { const s1 = i % 2 ? 1 : -1; tr += cham(f(512 + s1 * (90 + 190 * u)), f(884 - 60 * S(u * PI) * 0.7), f((12 + (i % 3) * 6) * S(u * PI)), '#e8dcc0') } }
          const k = kep(hien) * len(ta, 1.3, 0.8), mo = 1 - len(ta, HQ + 0.05, 0.35), mt = k > 0.02 && mo > 0.01 ? `<g opacity="${f(mo * 100) / 100}">${muiTenTheo(cung, k, { s: 0.66 })}</g>` : ''; g.innerHTML += sau + mt; nua.innerHTML = mt
          const z = khoang(ta, HQ + 0.1, 7.3, 0.25); if (z > 0.02) { const [hx, hy] = m.raSan(the.muc, [0, -122]); for (let i = 0; i < 4; i++) { const w = ta * 4.2 + (i * PI) / 2; tr += sao(hx + 118 * C(w), hy - 26 + 26 * S(w), 32 * z * (0.8 + 0.25 * S(w)), '#f2b632') } } t.innerHTML = tr
        }
      },
    },
  })

  /* ================= 逃: bẻ song sắt, chạy trốn, đèn pha đuổi theo ================= */
  const DEM = '#54708f', DAT_DEM = '#3f5a76', TUONG = '#8a94a0', TUONG_DAM = '#76808d', SONG = '#a3afbb', LOT = 1.62, CHAY = 2.15, DUNG_T = 6.75
  /** Áo và mũ tù nhân sọc đen trắng. */
  DO_THEM.aosoc = () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: [[-47, 8], [-33.5, 7], [-21, 6.5], [-9.5, 6]].map(([y, h]) => mien(`M-60 ${y}Q0 ${y + 5} 60 ${y}V${y + h}Q0 ${y + h + 5}-60 ${y + h}Z`, M.trang)).join('') },
    { lop: 'truoc', thu: 1, goc: [0, -104], lac: 0.5, ve: mien(outline([[-26, -100, 0.5], [-20, -118], [-9, -131], [4, -134], [16, -126], [23, -112], [27, -100, 0.5], [0, -95]]), M.trang) + vach('M-17-121Q0-114 20-119M-23-109Q0-101 25-108', M.muc, 5) }]
  const quangT = (t) => { const u = kep(t - CHAY, 0, DUNG_T - CHAY), T = DUNG_T - CHAY, a = 0.7, b = 0.7; return 560 * (u < a ? (u * u) / (2 * a) : u > T - b ? T - a / 2 - b / 2 - ((T - u) ** 2) / (2 * b) : u - a / 2) }
  Object.assign(CANH, {
    逃: {
      lon: 3.95, dat: 886, D: 9.2, vai: { muc: { ai: 'muctinh', x: 232, y: 874, them: ['aosoc', 'mohoi 2.4 6.4 ban', 'mieng 0.65 rang 1.4 0 1.85 cuoito 2.3 hato 6.6 ha 7.5 cuoito 8.7 0'] } },
      dien: ['0.35 muc nhin phai', '0.7 muc mat chat 0.75', '1.9 muc nhin trai', '2.2 muc mat hoang 0.9', '4.35 muc mat hoang 1.1', '7.45 muc mat vui 1.3', '6.8 muc nhin trai', '7.4 muc nhin ta'],
      den(t) { return moc([[1.95, 40], [2.5, 330], [3.1, 190], [3.7, 330], [4.2, 270], [4.7, 505], [5.3, 330], [5.9, 420], [6.6, 210], [7.4, -170], [9, -260]], t)[0] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, be = khoang(ta, 0.45, 1.5, 0.15), chay = khoang(ta, CHAY, DUNG_T, 0.2), q = quangT(ta), lot = xung(ta, 1.38, 1.95), X = 232 + 26 * len(ta, LOT, 0.3) + 372 * len(ta, CHAY, 1.3); this.q = q; this.lot = lot; this.X = X; p.nhinRot *= 0.3
        datChan(vai, the, 'muc', X, 874 + 14 * len(ta, LOT, 0.25), q, chay, 46); p.dy -= 9 * xung(ta, LOT - 0.05, LOT + 0.36) + 11 * Math.abs(S((q / m.s / 46) * PI * 2)) * chay; p.rot += 1.6 * S(ta * 43) * be + 17 * chay + 8 * xung(ta, 4.35, 5.2); p.q += 0.06 * be - 0.12 * lot + 0.06 * S(ta * 8) * khoang(ta, 6.8, 7.5, 0.2)
        // Hai tay bẻ song sắt sang hai bên.
        const b = this.be(ta); for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [232 + s * (32 + 62 * b), 646], khoang(ta, 0.35, 1.5, 0.15), { k: 0.9, dai: 48 })
        hai(p, (s) => ({ c: [s * 50 - 6, -66 + 24 * S(ta * 19 + s * 1.5)], k: 0.8, dai: 56 }), chay); p.tay.P = phaTay(p.tay.P, { c: [19 + 7 * S(ta * 6), -82], k: 1.3, dai: 70, tr: 1 }, khoang(ta, 7.35, 8.7, 0.25)); if (chay > 0.4) { p.gx = ta > 4.3 && ta < 5.2 ? -0.8 : 0.8; p.gy = 0 }
      },
      be: (t) => 0.35 * len(t, 0.6, 0.3) + 0.65 * len(t, 1.0, 0.35),
      dung(x) {
        khongVien(x.vai.muc); const co = boc(x, 'muc'), nen = troi(x.sau, DEM), g = x.el(x.sau, 'g'), song1 = x.el(x.sau, 'g'), denG = x.el(x.sau, 'g'), song2 = x.el(x.truoc, 'g'), t = x.el(x.truoc, 'g'), vong = (v, n) => ((v % n) + n) % n
        const da = (() => { let s = hop(-300, 150, 452, 886, 0, TUONG); for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) if ((i * 5 + j * 3) % 7 < 3) { const a = i * 128 - 280 + (j % 2 ? 60 : 0), b = 176 + j * 58; if (a + 104 < 440) s += hop(a, b, a + 104, b + 46, 7, TUONG_DAM) } for (let i = 0; i < 6; i++) s += hop(-290 + i * 126, 104, -206 + i * 126, 156, 4, TUONG); return s + hop(66, 392, 398, 886, 14, '#646f7c') + hop(84, 410, 380, 886, 6, '#26303b') })()
        return (ta, the, { hien }) => {
          const h = kep(hien), q = this.q, b = this.be(ta), X = this.X; nen(h); co(X, 1 - 0.42 * this.lot)
          const nha = (a, w, c1, l) => { const X1 = vong(a - q * 0.28, 1500) - 220; return hop(X1, 880 - c1, X1 + w, 900, 4, '#46617f') + [0, 1, 2, 3].map((i) => ((i * 3 + l) % 4 < 2 ? hop(X1 + 20 + (i % 2) * (w / 2), 920 - c1 + 66 * (i >> 1), X1 + 52 + (i % 2) * (w / 2), 958 - c1 + 66 * (i >> 1), 3, '#f7e2a4') : '')).join('') }
          bong(g, h, cham(836, 170, 62, '#f7e2a4') + cham(862, 152, 52, DEM) + [[120, 90], [420, 210], [600, 80], [700, 260], [960, 330]].map(([a, c]) => sao(a, c, 15 + 4 * S(ta * 2.4 + a), '#f7e2a4')).join('') + [[430, 150, 250, 0], [610, 130, 340, 1], [780, 170, 210, 2], [980, 140, 300, 3], [1170, 160, 230, 1], [1370, 130, 320, 2]].map((a) => nha(...a)).join('') + hop(-20, 868, 1044, 1044, 0, DAT_DEM) + Array.from({ length: 7 }, (_, i) => { const X1 = vong(i * 210 - q, 1470) - 200; return vach(`M${f(X1)} ${938 + (i % 3) * 30}h${70 + (i % 2) * 30}`, '#34506b', 9) }).join('') + (q < 480 ? `<g transform="translate(${f(-q)} 0)">${da}</g>` : ''))
          // Song sắt: ở trước mặt cho tới lúc lách ra, rồi nằm lại phía sau.
          const cong = (x0, s) => { const e = s * 78 * b; return `M${x0} 412C${f(x0 + e * 0.2)} 520 ${f(x0 + e)} 560 ${f(x0 + e)} 646S${f(x0 + e * 0.2)} 780 ${x0} 884` }, S1 = q < 480 && h > 0 ? `<g opacity="${f(h * 100) / 100}" transform="translate(${f(-q)} 0)">${vach(cong(112, -0.12) + cong(156, -0.35) + cong(200, -1) + cong(264, 1) + cong(308, 0.35) + cong(352, 0.12), SONG, 15) + vach(cong(200, -1) + cong(264, 1), '#cbd4dc', 5)}</g>` : ''
          song1.innerHTML = ta >= LOT ? S1 : ''; song2.innerHTML = ta < LOT ? S1 : ''
          // Đèn pha từ chòi canh phía sau lia theo.
          const d = h * khoang(ta, 1.85, 8.9, 0.3), L = this.den(ta); denG.innerHTML = d > 0.02 ? `<g opacity="${f(d * 100) / 100}">${mien(`M-90 90L${f(L - 150)} 912Q${f(L)} 962 ${f(L + 150)} 912L-60 60Z`, '#f7e2a4', 'opacity=".3"')}${E(L, 914, 152, 34, '#f7e2a4', 'opacity=".75"')}</g>` : ''
          const chay = khoang(ta, CHAY, DUNG_T, 0.2); let s = ''; if (chay > 0.05) s += vetGio(X - 470, 480, 330, 330, ta, chay, { n: 5, mau: '#c4d4e2' }); for (let i = 0; i < 26; i++) { const a = CHAY + 0.1 + i * 0.17, u = (ta - a) / 0.55; if (a < DUNG_T && u > 0 && u < 1) s += cham(f(232 + 372 * len(a, CHAY, 1.3) - 70 - 240 * u), f(884 - (24 + (i % 3) * 22) * u), f((13 + (i % 3) * 7) * S(u * PI)), '#8fa6bd') }
          s += toe(258, 640, (ta - LOT) / 0.32, { r: 170, d: 80, n: 9, g0: 150, g1: 390, w: 13 }); if (ta > 0.6 && ta < 1.4) s += toe(150, 560, (ta - 1.02) / 0.3, { r: 30, d: 50, n: 4, g0: 170, g1: 290, w: 10 }) + toe(316, 560, (ta - 1.02) / 0.3, { r: 30, d: 50, n: 4, g0: -110, g1: 10, w: 10 }); t.innerHTML = s
        }
      },
    },
  })

  /* ================= 避: mỗi quả bóng một kiểu né ================= */
  /** [giờ vào, giờ ra, x0 y0, x1 y1, màu, vòng xoáy]. Quả cuối đi theo nhịp riêng, chậm như phim quay chậm. */
  const BONG_N = [[1.0, 1.85, 800, -110, 610, 1140, M.nghe, 1], [1.95, 2.8, 224, -110, 414, 1140, M.ngoc, -1], [2.95, 3.65, 1140, 400, -120, 440, M.hong, -2], [3.85, 4.6, -120, 806, 1140, 822, M.lam, 2]], CUOI_N = 4.95
  const xCuoi = (t) => { const u = t - CUOI_N; return u < 0.4 ? tron(1130, 830, u / 0.4) : u < 2.25 ? tron(830, 250, (u - 0.4) / 1.85) : tron(250, -470, (u - 2.25) / 0.4) }
  const quaBong = (x, y, r, m, g, mt = 0, nx = 0) => `<g transform="translate(${f(x)} ${f(y)})">${cham(0, 0, r, m)}<g transform="rotate(${f(g)})">${vach(`M${-r * 0.93} ${-r * 0.3}Q0 ${r * 0.28} ${r * 0.93} ${-r * 0.3}M${-r * 0.72} ${r * 0.66}Q0 ${r * 0.2} ${r * 0.72} ${r * 0.66}`, M.trang, r * 0.13)}</g>${mt ? [-1, 1].map((s) => cham(f(s * r * 0.3 + nx * 8), f(-r * 0.1 + 6), f(r * 0.17), M.muc)).join('') : ''}</g>`
  Object.assign(CANH, {
    避: {
      lon: 4.6, dat: 880, D: 9.6, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng 5.15 hau 7.35 0 7.8 cuoito 9.1 0', 'mohoi 2.6 5'] } },
      dien: ['0.4 muc nhin len', '0.85 muc mat tron 0.95', '1.95 muc mat tron 0.8', '2.9 muc mat chat 0.72', '3.8 muc mat tron 0.8', '5 muc mat tron 2.2', '7.8 muc nhin ta', '7.85 muc mat vui 1.3'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, trai = khoang(ta, 1.02, 1.82, 0.17), phai = khoang(ta, 1.95, 2.78, 0.17), cui = khoang(ta, 2.92, 3.62, 0.14), nhay = xung(ta, 3.92, 4.52), lay = xung(ta, 3.72, 3.98), nga = len(ta, 5.05, 0.5) * (1 - nay((ta - 7.2) / 0.4)); p.nhinRot *= 0.2
        const g = -30 * trai + 30 * phai - 57 * nga; p.rot += g + 5 * S(ta * 8) * (nga > 0.9 ? 0.35 : 0) + 4 * rung(ta, 7.35, 13, 4); p.dx += (-60 * trai + 60 * phai + 46 * nga) / m.s; p.q += 0.47 * cui + 0.2 * lay - 0.1 * nhay + 0.13 * rung(ta, 4.5, 15, 6) - 0.04 * nga; p.dy -= (250 * nhay) / m.s; p.dat = 1 - 0.4 * nhay
        if (nhay > 0) p.chan = (i, [x, y]) => [x * (1 + 0.12 * nhay), y - 10 * nhay * (i % 2 ? 1 : 0.4)]; else giuChan(p, p.rot)
        hai(p, (s) => ({ c: [s * 51, -62 - 17 * s * Math.sign(trai - phai)], k: 0.7, dai: 56 }), Math.max(trai, phai)); hai(p, (s) => ({ c: [s * 23, -92], k: 1.2, dai: 60 }), cui); hai(p, (s) => ({ c: [s * 50, -92], k: 0.8, dai: 60 }), nhay)
        // Ngả hẳn ra sau, hai tay quạt vòng để giữ thăng bằng.
        const w = ta * 7.5; hai(p, (s) => ({ c: [(s < 0 ? -37 : 52) + 7 * C(w + s), -62 + (s < 0 ? 14 : 24) * S(w * s + s)], k: 0.6, dai: 60 }), nga)
        const n = BONG_N.find((b) => ta > b[0] - 0.15 && ta < b[1] - 0.1); let D = null; if (n) { const u = (ta - n[0]) / (n[1] - n[0]); D = [tron(n[2], n[4], u), tron(n[3], n[5], u)] } else if (ta > CUOI_N && ta < 7.4) D = [xCuoi(ta), 396]
        if (D) { trong(p, m, ...D); const e = -p.rot / deg, a = p.gx, b = p.gy; p.gx = a * C(e) - b * S(e); p.gy = a * S(e) + b * C(e) }
      },
      dung(x) {
        khongVien(x.vai.muc); const g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), R = 74
        return (ta, the, { hien }) => {
          bong(g, hien, hop(-20, 800, 1044, 1044, 0, NEN) + vach('M90 850h76M250 960h54M640 984h60M880 870h64', '#e4d3ae', 9)); let s = ''
          for (const [a, b, x0, y0, x1, y1, m, v] of BONG_N) { const u = (ta - a) / (b - a); if (u <= 0 || u >= 1) continue; const X = tron(x0, x1, u), Y = tron(y0, y1, u), d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d; let l = ''; for (const k of [-0.55, 0, 0.55]) { const A = R + 26 + (k ? 0 : 20), B = A + (k ? 100 : 150); l += `M${f(X - ux * A - uy * k * R)} ${f(Y - uy * A + ux * k * R)}L${f(X - ux * B - uy * k * R)} ${f(Y - uy * B + ux * k * R)}` } s += vach(l, M.trang, 11) + quaBong(X, Y, R, m, 500 * u * v) }
          // Quả cuối: chậm lại, kéo theo mấy vòng sóng trong không khí, ngó mực một cái rồi mới vút đi.
          const u = ta - CUOI_N; if (u > 0 && u < 2.65) { const X = xCuoi(ta), Y = 396 + 5 * S(ta * 3), z = khoang(ta, CUOI_N + 0.35, CUOI_N + 2.3, 0.2); if (z > 0.02) for (let i = 1; i < 6; i++) { const q = xCuoi(ta - i * 0.17); s += `<ellipse cx="${f(q + 34)}" cy="${f(Y)}" rx="${f(30 + i * 5)}" ry="${f(R + 8 + i * 7)}" fill="none" stroke="${M.trang}" stroke-width="${f(8 - i)}" opacity="${f(z * (1 - i * 0.15) * 100) / 100}"/>` } else s += vach(`M${f(X + 100)} ${Y - 40}h110M${f(X + 118)} ${Y}h150M${f(X + 100)} ${Y + 40}h110`, M.trang, 11); s += quaBong(X, Y, R, M.cam, -ta * 60, 1, kep((512 - X) / 160, -1, 1)) }
          s += bui(610, 890, (ta - 1.72) / 0.5, 1.3) + bui(414, 890, (ta - 2.67) / 0.5, 1.3) + bui(512, 884, (ta - 4.5) / 0.5, 1.8); t.innerHTML = s
        }
      },
    },
  })

  /* ================= 返: ném boomerang, nó lượn một vòng rồi về đúng tay ================= */
  const NEM = 1.3, VE = 4.35, DI = 'M498 566C580 330 740 170 856 240', VEN = 'M856 240C968 330 910 640 760 706C660 744 580 690 510 588', LB = 1.75
  NHAN_VAT.bumerang = vat('Boomerang', 112, 80, outline([[-55, -8, 0.7], [-52, -20], [-34, -42], [-14, -70], [0, -80], [14, -70], [34, -42], [52, -20], [55, -8, 0.7], [45, -1, 0.7], [34, -8], [18, -30], [0, -46], [-18, -30], [-34, -8], [-45, -1, 0.7]]), { x: 8.5, y: -61, to: 1.25 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -40], ve: doi(() => mien('M29-26L46-42L70-14L38 6L29-10Z', M.nghe) + vach('M26-31L41-43M20-36L35-50', M.trang, 4)) }], { mau: { mau: M.cam } })
  Object.assign(CANH, {
    返: {
      lon: 4.35, dat: 880, D: 8.2, net: { muc: [0, 1, 2, 3, 4], bu: [5, 6] }, vai: { muc: { ai: 'muctinh', x: 274, them: ['mieng 1.2 ha 1.6 0 3.3 hau 4.3 cuoito 7.5 0'] }, bu: { ai: 'bumerang', x: 520, y: 640, lon: LB / 4.35 } },
      dien: ['0.4 muc nhin phai', '0.5 bu nhin trai', '1.2 bu mat tron 0.9', '2.5 bu mat vui 1.8', '3.2 muc mat tron 0.9', '4.4 muc mat vui 2.7', '4.5 bu mat vui 2.6', '4.5 bu nhin trai', '5 muc nhin ta'],
      /** Chỗ của boomerang: đi rồi về, chậm lại ở chỗ xa nhất, càng xa càng nhỏ. */
      cho(t) { const w = kep((t - NEM) / (VE - NEM)), u = w + 0.075 * S(2 * PI * w), a = DO_CANH.dt.doDuong(DI), b = DO_CANH.dt.doDuong(VEN), l = u * (a.L + b.L); return { u, di: kep(l / a.L), ve: kep((l - a.L) / b.L), P: l < a.L ? a.tai(l) : b.tai(l - a.L), co: 1 - 0.26 * S(kep(u) * PI) } },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, q = the.bu, n = vai.bu.m, da = khoang(ta, 0.55, NEM - 0.08, 0.2), nem = khoang(ta, NEM - 0.14, 1.95, 0.12), don = len(ta, 3.25, 0.4) , bat = ta - VE; const c = this.cho(ta); this.c = c; p.nhinRot *= 0.3
        // Lấy đà vặn người ra sau, vung một cái, rồi đứng trông theo.
        p.rot += -12 * da + 15 * nem + 6 * khoang(ta, 3.4, VE, 0.3) - 11 * xung(ta, VE, VE + 0.4); p.q += 0.09 * da - 0.05 * nem + 0.11 * rung(ta, VE, 15, 6); giuChan(p)
        const cam = { c: [55, -64], k: 0.8, dai: 54 }; p.tay.P = phaTay(p.tay.P, cam, len(ta, 0, 0.3) * (1 - len(ta, 1.95, 0.3))); p.tay.P = phaTay(p.tay.P, { c: [32, -106], k: 1, dai: 72 }, da); p.tay.P = phaTay(p.tay.P, { c: [63, -76], k: 0.3, dai: 58 }, nem)
        p.tay.T = phaTay(p.tay.T, { c: [-44, -50], k: 0.8 }, Math.max(da, nem)); p.tay.P = phaTay(p.tay.P, { c: [29, -80], k: 0.9, dai: 62, tr: 1 }, khoang(ta, 2.2, 3.2, 0.25)); tayToi(vai, the, 'muc', 'P', ta < VE ? [510, 588] : [500 + 8 * rung(ta, VE, 16, 5), 582], don * (1 - len(ta, 7.6, 0.35)), { k: 0.6, dai: 56 })
        const nh = Math.abs(S((ta - 4.9) * 5.8)) * khoang(ta, 4.9, 6.4, 0.12); p.dy -= 9 * nh; p.tay.T = phaTay(p.tay.T, GIO2(ta)(-1), khoang(ta, 4.7, 7.4, 0.25))
        const bay = ta > NEM && ta < VE; if (ta > NEM - 0.05 && ta < VE) trong(p, m, ...c.P)
        // Boomerang: trong tay, xoay tít trên đường bay, rồi lại trong tay.
        nin(n, q, ta, this.D, 0); q.nhinRot = 0; q.dat = 0; const H = m.raSan(p, p.tay.P.c), T = [H[0] + 14, H[1] - 26], cho1 = ta < NEM ? T : bay ? c.P : [tron(c.P[0], T[0], kep(bat / 0.12)), tron(c.P[1], T[1], kep(bat / 0.12))]; n.s = LB * (bay ? c.co : 1); q.xoay = bay ? 360 * 6 * c.u : 12 * rung(ta, VE, 18, 4) + (ta < NEM ? -26 * da : 0); n.x = cho1[0]; n.y = cho1[1] - n.tam * n.s * (1 - q.q); q.gx *= bay ? 0 : 1; this.H = H
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const g = x.el(x.sau, 'g'), v = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          bong(g, hien, hop(-20, 800, 1044, 1044, 0, NEN) + mien(outline([[596, 836, 0.5], [588, 804], [616, 780], [646, 786], [676, 762], [716, 774], [736, 800], [730, 836, 0.5]]), '#74a463') + vach('M90 860h76M400 962h54M640 984h60M880 880h64', '#e4d3ae', 9)); const c = this.c, an = kep(hien) * (1 - len(ta, 7.2, 0.4))
          v.style.opacity = f(an * 100) / 100; v.innerHTML = ta > NEM && an > 0.01 ? duongDut(DI, c.di, { mau: M.trang, w: 12, net: 26, ho: 26 }) + (c.ve > 0.12 ? muiTenTheo(VEN, Math.min(0.97, c.ve * 0.97 - 0.09 * (1 - len(ta, VE - 0.1, 0.2))), { s: 0.56 }) : '') : ''
          // Tay nắm ra ngoài boomerang; lúc bay có vệt xoáy; lúc bắt được thì "bộp".
          let s = ta < NEM || ta > VE ? (hien > 0.4 ? cham(f(this.H[0]), f(this.H[1]), 15, M.muc) : '') : ''; if (ta > NEM && ta < VE) { const [X, Y] = c.P, r = 118 * c.co; for (const o of [0, PI]) { const a = ta * 15 + o; s += vach('M' + Array.from({ length: 7 }, (_, i) => `${f(X + r * C(a + i * 0.15))} ${f(Y + r * S(a + i * 0.15))}`).join('L'), M.trang, 8) } } s += toe(528, 560, (ta - VE) / 0.32, { r: 110, d: 70, n: 8, w: 13 }); t.innerHTML = s
        }
      },
    },
  })
}
