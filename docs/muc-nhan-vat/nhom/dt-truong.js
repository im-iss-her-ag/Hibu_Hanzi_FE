/* ĐỘNG TỪ · Trường lớp: 学 习 练 考 算 读 念 举 绍 测 会 比 动   (giao-viec-14.md, V19) */
{
  const { tayMem, chuHan } = DO_CANH, E = (x, y, rx, ry, m) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}"/>`, { hop, len, khoang, xung, nin } = DO_CANH.tien, { toe, so, buoc, bongThoai } = DO_CANH.dt

  /* ================= đồ dùng chung: phòng học, bàn học, quyển sách mở ================= */
  const TUONG = '#e9dfc6', SAN_GO = '#c99a62', SAN_VACH = '#b4854f', BANG = '#35594f', KHUNG = '#7d4f28', GO = '#d0a15c', GO_DAM = '#a8703c'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const so3 = (v) => v.toFixed(3)
  const dat = (s, X, Y, g = 0, kx = 1, ky = kx) => (Math.abs(kx) <= 0.01 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${so3(kx)} ${so3(ky)})">${s}</g>`)
  const lat = (a, b, u) => a.map((v, i) => tron(v, b[i], u))
  /** Đi qua các mốc [giây, giá trị hoặc mảng], êm từng đoạn. */
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? lat(a, b, u) : tron(a, b, u) } return K.at(-1)[1] }
  const moc = (ta, D) => Math.min(nay(ta / 0.36), muot((D - 0.02 - ta) / 0.3))
  const giauTay = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  /** Chót tua vắt đè lên mép đồ: cho thấy là đang giữ. */
  const vat1 = (X, Y, g = 0, k = 1) => dat(vach('M-24-18Q10-24 15 15', GIAY, 33) + vach('M-24-18Q10-24 15 15', 'var(--muc)', 23), X, Y, g, k)
  const tayTren = (d) => (d ? mien(d, 'var(--muc)') : '')

  /** Phòng học: tường kem, sàn gỗ từ y = san, bảng xanh khung gỗ [x0, y0, x1, y1]. Trả về (độ bung) => void. */
  const phongHoc = (x, { san = 830, bang = null } = {}) => {
    const g = x.el(x.sau, 'g'); let s = hop(-20, -20, 1044, san, 0, TUONG) + hop(-20, san, 1044, 1060, 0, SAN_GO) + vach(`M-20 ${san + 4}H1044`, SAN_VACH, 12) + vach(`M-20 ${san + 74}H1044M-20 ${san + 160}H1044M180 ${san + 8}v64M660 ${san + 8}v64M420 ${san + 76}v82M880 ${san + 76}v82`, SAN_VACH, 6)
    if (bang) { const [x0, y0, x1, y1] = bang; s += hop(x0, y0, x1, y1, 12, KHUNG) + hop(x0 + 20, y0 + 20, x1 - 20, y1 - 20, 5, BANG) + hop(x0 + 44, y1 - 4, x1 - 44, y1 + 18, 7, GO_DAM) + hop(x0 + 80, y1 - 14, x0 + 130, y1 - 2, 4, M.trang) }
    g.innerHTML = s
    for (const v of Object.values(x.vai)) v.m.g.style.setProperty('--bong', '#a5794a')
    return (h) => g.setAttribute('opacity', f(kep(h) * 100) / 100)
  }
  /** Bàn học: mặt bàn ở y = Y, rộng W, tâm x = X, chân dài tới Y + cao. */
  const banHoc = (X, Y, W, cao = 140) => hop(X - W / 2 + 34, Y + 40, X - W / 2 + 70, Y + cao, 9, KHUNG) + hop(X + W / 2 - 70, Y + 40, X + W / 2 - 34, Y + cao, 9, KHUNG) + hop(X - W / 2, Y, X + W / 2, Y + 52, 12, GO) + hop(X - W / 2, Y + 36, X + W / 2, Y + 60, 8, GO_DAM)
  /** Quyển sách mở nhìn từ phía người đọc, chân gáy ở (0, 0), mỗi trang rộng w cao h.
      dong(trang, hang) trả về [đã đọc tới đâu 0…1, đang đọc]. */
  const sachMo = ({ w = 300, h = 176, bia = M.lam, dong = () => [0, 0] } = {}) => {
    const trang = (s) => mien(`M0 ${-h + 16}Q${s * w * 0.5} ${-h - 12} ${s * w} ${-h}L${s * w} -16Q${s * w * 0.5} -28 0 0Z`, M.trang)
    let o = mien(`M0 ${-h + 24}Q${-w * 0.5} ${-h - 4} ${-w - 18} ${-h + 4}L${-w - 18} 0Q${-w * 0.5} -12 0 18Q${w * 0.5} -12 ${w + 18} 0L${w + 18} ${-h + 4}Q${w * 0.5} ${-h - 4} 0 ${-h + 24}Z`, bia, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + trang(-1) + trang(1) + vach(`M0 ${-h + 18}V-2`, '#cdbf9f', 7)
    for (const t of [0, 1]) for (let i = 0; i < 3; i++) {
      const x0 = t ? w * 0.13 : -w * 0.89, L = w * 0.76, y = -h + 46 + i * 42, [p, nay1] = dong(t, i), d = `M${f(x0)} ${y}h`
      if (p > 0.01) o += vach(d + f(L * p), nay1 ? '#ffc52e' : '#ffe3a1', 34)
      o += vach(d + f(i === 2 ? L * 0.8 : L), '#b7b0a2', 16)
      if (p > 0.01) o += vach(d + f((i === 2 ? L * 0.8 : L) * p), nay1 ? '#6f4a12' : '#8d7f63', 16)
    }
    return o
  }
  /** Bóng đèn sáng: ý hay. */
  const bongDen = (X, Y, k, t) => (k <= 0.01 ? '' : dat(vach(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * PI + 0.39; return S(a) > 0.8 ? '' : `M${f(C(a) * 66)} ${f(S(a) * 66)}L${f(C(a) * (86 + 6 * S(t * 9 + i)))} ${f(S(a) * (86 + 6 * S(t * 9 + i)))}` }).join(''), '#f2b632', 12) + cham(0, 0, 46, '#ffd65a', `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + hop(-19, 38, 19, 68, 7, '#8f9592') + vach('M-15 50H15M-13 60H13', '#6f7674', 5) + vach('M-12 14Q-18-6 0-8Q18-6 12 14', '#c98a1c', 7), X, Y, 0, k))


  /** Thu phóng quanh một điểm: đồ bung ra lúc vào, thu lại lúc ra. */
  const quanh = (X, Y, k, s) => (k <= 0.02 ? '' : k >= 0.999 && k <= 1.001 ? s : `<g transform="translate(${f(X)} ${f(Y)}) scale(${so3(k)}) translate(${f(-X)} ${f(-Y)})">${s}</g>`)
  const VIEN = `stroke="${GIAY}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"`
  /** Cửa sổ trời xanh, có mây, đồi và chậu cây. */
  const cuaSo = (x0, y0, x1, y1, t) => hop(x0 - 14, y0 - 14, x1 + 14, y1 + 14, 12, M.trang, VIEN) + hop(x0, y0, x1, y1, 4, '#a9d0e4') + cham(x0 + 68, y0 + 70, 34, '#ffd65a') + [[0.6, 0.32, 1], [0.3, 0.55, 0.7]].map(([u, v, c]) => { const X = tron(x0, x1, u) + 14 * S(t * 0.5 + u * 9), Y = tron(y0, y1, v); return cham(f(X - 26 * c), f(Y), f(20 * c), M.trang) + cham(f(X), f(Y - 11 * c), f(27 * c), M.trang) + cham(f(X + 28 * c), f(Y), f(19 * c), M.trang) }).join('') + mien(`M${x0} ${y1}V${y1 - 66}Q${x0 + 80} ${y1 - 118} ${x0 + 170} ${y1 - 62}T${x1} ${y1 - 78}V${y1}Z`, '#8fb07a') + vach(`M${(x0 + x1) / 2} ${y0}V${y1}M${x0} ${(y0 + y1) / 2 - 20}H${x1}`, M.trang, 14) + hop(x0 - 30, y1 + 10, x1 + 30, y1 + 36, 8, GO_DAM)
  /** Ống tua trơn dọc đường cong bậc ba A-B-C-D, nửa bề dày w(u), hai đầu tròn. */
  const ong = (A, B, C1, D1, w, n = 26) => {
    const P = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; P.push([0, 1].map((j) => v * v * v * A[j] + 3 * v * v * u * B[j] + 3 * v * u * u * C1[j] + u * u * u * D1[j])) }
    const T = [], R = []; let tx = 1, ty = 0, W = 0, tx0, ty0
    for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; tx = (b[0] - a[0]) / h; ty = (b[1] - a[1]) / h; if (!i) { tx0 = tx; ty0 = ty } W = w(i / n); T.push([P[i][0] - ty * W, P[i][1] + tx * W]); R.unshift([P[i][0] + ty * W, P[i][1] - tx * W]) }
    const mu = (e, r, dx, dy, s) => Array.from({ length: 7 }, (_, i) => { const a = s * (PI / 2 - ((i + 1) / 8) * PI); return [e[0] + s * (dx * C(a) - dy * S(a)) * r, e[1] + s * (dy * C(a) + dx * S(a)) * r] })
    const dau = mu(P[n], W, tx, ty, 1), goc0 = Array.from({ length: 7 }, (_, i) => { const a = Math.atan2(ty0, tx0) - PI / 2 - ((i + 1) / 8) * PI; return [P[0][0] + C(a) * w(0), P[0][1] + S(a) * w(0)] })
    return 'M' + [...T, ...dau, ...R, ...goc0].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z'
  }
  /** Tua vẽ đè lên đồ, có viền giấy. */
  const tayVien = (d, mau = 'var(--muc)') => (d ? mien(d, GIAY, `stroke="${GIAY}" stroke-width="13" stroke-linejoin="round"`) + mien(d, mau) : '')
  /** Mắt đồ vật: trắng trên nền đậm. kieu: 'mo', 'vui', 'nham'. */
  const matDo = (x, y, cach, r, kieu = 'mo', nhin = [0, 0]) => [-1, 1].map((s) => { const X = x + s * cach + nhin[0] * r * 0.5, Y = y + nhin[1] * r * 0.5; return kieu === 'vui' ? vach(`M${f(X - r)} ${f(Y + r * 0.45)}Q${f(X)} ${f(Y - r * 1.2)} ${f(X + r)} ${f(Y + r * 0.45)}`, M.trang, r * 0.62) : kieu === 'nham' ? vach(`M${f(X - r)} ${f(Y)}h${f(2 * r)}`, M.trang, r * 0.55) : cham(f(X), f(Y), r, M.trang) }).join('')
  /** Pha đỏ vào màu mực: k = 0…1. */
  const doMau = (k) => (k <= 0.01 ? 'var(--muc)' : `color-mix(in srgb, ${M.son} ${f(k * 100)}%, var(--muc))`)

  /* ================= 读: đọc thầm, mắt đưa theo dòng, dòng sáng dần ================= */
  /** Sáu dòng đầu: bắt đầu ở 0,7 và cách nhau 0,8 giây, mỗi dòng quét 0,66 giây. */
  const DONG = (k) => 0.7 + 0.8 * k, QUET = 0.66, LAT = [5.75, 6.35], THEM = 6.55, SACH = { X: 512, Y: 872, w: 282, h: 176 }
  Object.assign(CANH, {
    读: {
      lon: 6, dat: 862, D: 9.1, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -38:1.15 0.2 ngang 7.3 cuoi 9.05 0', 'maHong 7.4 9'] } },
      dien: ['7.25 muc mat sao 0.45', '7.75 muc mat vui 1.3'],
      /** Chỗ mắt đang nhìn: [trang, hàng, đã đọc 0…1]. */
      mat(t) { if (t >= LAT[0]) return t < THEM ? [1, 1, 0] : [0, 0, kep((t - THEM) / QUET)]; let k = 0; while (k < 5 && t >= DONG(k + 1) - 0.1) k++; return [k < 3 ? 0 : 1, k % 3, kep((t - DONG(k)) / QUET)] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0); giauTay(p)
        const [tr, hang, u] = this.mat(ta), doc = khoang(ta, 0.35, 7.2, 0.3), xT = (tr ? 0.13 : -0.89) * SACH.w + 0.76 * SACH.w * u
        // Mắt nhảy về đầu dòng: êm nhưng nhanh.
        let gx = xT / 230
        for (let k = 1; k < 6; k++) { const a = DONG(k) - 0.1; if (ta > a && ta < a + 0.12) { const t0 = this.mat(a - 0.001), x0 = (t0[0] ? 0.13 : -0.89) * SACH.w + 0.76 * SACH.w * t0[2]; gx = tron(x0, xT, muot((ta - a) / 0.12)) / 230 } }
        const lat0 = khoang(ta, LAT[0] - 0.1, THEM, 0.2); gx = tron(gx, khoa(ta, [[LAT[0], 0.9], [LAT[1], -0.7], [THEM, -0.89 * SACH.w / 230]]), lat0)
        p.gx = tron(p.gx, kep(gx, -1, 1), doc); p.gy = tron(p.gy, 0.55 + 0.18 * hang, doc); p.rot += 2.4 * kep(gx, -1, 1) * doc; p.dx += 3.5 * kep(gx, -1, 1) * doc
        p.q += 0.05 * xung(ta, 7.2, 7.45) - 0.05 * xung(ta, 7.4, 7.8); p.dy -= 5 * xung(ta, 7.35, 7.8)
      },
      dung(x) {
        const nen = phongHoc(x, { san: 905 }), cua = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, { X, Y, w, h: H } = SACH, [tg, hg, u] = this.mat(ta)
          viet(cua, quanh(195, 250, h, cuaSo(40, 96, 350, 396, ta)))
          let o = `<g transform="translate(0 ${f(300 * (1 - h))})">${banHoc(512, 852, 900)}</g>`
          const uL = kep((ta - LAT[0]) / (LAT[1] - LAT[0]))
          const dong = (t, i) => {
            if (ta >= THEM) return t === 0 && i === 0 ? [u, 1] : [0, 0]
            if (ta >= LAT[1]) return [0, 0]
            if (ta >= LAT[0]) return t === 0 ? [1, 0] : [0, 0]
            const n = t * 3 + i, v = kep((ta - DONG(n)) / QUET); return [v, n === tg * 3 + hg && ta < DONG(n) + 0.8]
          }
          let s = sachMo({ w, h: H, dong })
          // Tờ giấy cong lật từ phải sang trái.
          if (uL > 0 && uL < 1) { const a = muot(uL) * PI, c = C(a), n = 30 * S(a); s += mien(`M0 ${-H + 16}Q${f(w * 0.55 * c)} ${f(-H - 12 - n)} ${f(w * c)} ${f(-H - n * 0.5)}L${f(w * c)} ${f(-16 - n * 0.5)}Q${f(w * 0.5 * c)} ${f(-28 - n)} 0 0Z`, '#f1e8d4', 'stroke="#cdbf9f" stroke-width="5"') + [0, 1, 2].map((i) => vach(`M${f(w * 0.13 * c)} ${f(-H + 46 + i * 42 - n * 0.6)}L${f(w * 0.86 * c)} ${f(-H + 46 + i * 42 - n * 0.6)}`, '#b7b0a2', 14)).join('') }
          o += dat(s, X, Y, 0, k)
          // Hai tua vòng phía trên, vắt vào hai mép sách nên không che dòng chữ; tua phải rời ra lật trang.
          const giu = [[X - w - 4, Y - H + 42], [X + w + 4, Y - H + 42]], goc0 = (c) => m.raSan(p, [c * 36, -16])
          const ra = len(ta, 0.1, 0.45), latTr = ta > 5.45 && ta < 6.5
          let B = lat(goc0(1), giu[1], ra); const mep = (t) => { const a = muot(kep((t - LAT[0]) / (LAT[1] - LAT[0]))) * PI; return [X + w * C(a) - 8 * C(a), Y - H + 40 - 30 * S(a)] }
          if (latTr) B = ta < LAT[0] ? lat(giu[1], mep(LAT[0]), muot((ta - 5.45) / (LAT[0] - 5.45))) : ta < 6.12 ? mep(ta) : lat(mep(6.12), giu[1], muot((ta - 6.12) / 0.38))
          const dA = t2(the, [-23, -40], lat(goc0(-1), giu[0], ra), { g0: 182, g1: 96, w: [25, 17], la: 5, cong: 0.55, k }), ry = muot((ta - 5.45) / 0.4) * (1 - muot((ta - 6.12) / 0.38))
          // Tua lật trang: đi ra ngoài rồi vòng xuống thành một đường cong rộng, chót tua giữ mép giấy.
          const V1 = m.raSan(p, [25, -30]), dL = latTr ? ong(V1, [V1[0] + 170, V1[1] - 20], [B[0] + tron(26, 230, ry), B[1] + tron(-60, 150, ry)], B, (u) => tron(25, 17, u) * k) : ''
          t1(the, [23, -40], B, { g0: -2, g1: 84, w: [25, 17], la: 5, cong: 0.55, k: latTr ? 0 : k })
          o += tayVien(dL) + (k > 0.95 && ra > 0.95 ? vat1(giu[0][0] + 8, giu[0][1] + 6, 115) + (latTr ? '' : vat1(giu[1][0] - 8, giu[1][1] + 6, 65)) : '')
          void dA
          // Hiểu ra: bóng đèn trên đầu.
          o += bongDen(760, 232, 1.3 * nay((ta - 7.2) / 0.35) * muot((D - 0.05 - ta) / 0.25), ta)
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 念: đứng trước lớp đọc to, chữ bay từ sách qua miệng ra ngoài ================= */
  const CHU6 = ['大', '小', '上', '下', '天', '人'], BD = (i) => 0.6 + 0.98 * i
  /** Chữ Hán có viền giấy để nổi trên mọi nền. */
  const chuNoi = (c, X, Y, co, mo = 1) => (co < 4 || mo <= 0.02 ? '' : `<g opacity="${f(mo * 100) / 100}" stroke="${GIAY}" stroke-width="110" stroke-linejoin="round" paint-order="stroke">${chuHan(c, { x: X, y: Y, lon: co, mau: M.muc })}</g><g opacity="${f(mo * 100) / 100}" stroke="${M.muc}" stroke-width="34" stroke-linejoin="round">${chuHan(c, { x: X, y: Y, lon: co, mau: M.muc })}</g>`)
  const QB = (a, b, c, u) => [0, 1].map((j) => (1 - u) * (1 - u) * a[j] + 2 * u * (1 - u) * b[j] + u * u * c[j])
  const BANNGHE = [['a', 158, 'luc', -1], ['b', 514, 'nghe', 1], ['c', 858, 'lam', 1]]
  const MIENG_NIEM = 'mieng -38:1.55 0.2 ngang ' + CHU6.map((_, i) => `${(BD(i) + 0.3).toFixed(2)} ha ${(BD(i) + 0.48).toFixed(2)} hato ${(BD(i) + 0.82).toFixed(2)} ngang`).join(' ') + ' 6.75 cuoi 7.6 cuoito 8.9 0'
  Object.assign(CANH, {
    念: {
      lon: 5.6, dat: 850, D: 9, vai: { muc: { ai: 'muctinh', x: 450, them: ['aomau cam', MIENG_NIEM, 'maHong 6.9 8.8'] }, ...Object.fromEntries(BANNGHE.map(([ten, X, mau]) => [ten, { ai: 'muctinh', x: X, y: 1052, lon: 0.49, rieng: 1, them: [`aomau ${mau}`] }])) },
      dien: ['6.95 muc mat vui 1.9', '7.1 a mat vui 1.8', '7.2 b mat vui 1.7', '7.3 c mat vui 1.6'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.2); giauTay(p, 'T')
        const noi = CHU6.reduce((a, _, i) => a + xung(ta, BD(i) + 0.42, BD(i) + 0.86), 0), cui = khoang(ta, 6.75, 7.75, 0.3)
        p.q += -0.035 * noi + 0.18 * cui; p.rot += 2 * noi - 3 * khoang(ta, 0.5, 6.4, 0.3) * S(ta * 3.2) * 0.4; p.dy -= 4 * noi
        let i = 0; while (i < 5 && ta >= BD(i + 1) - 0.08) i++
        const nhin = khoang(ta, BD(i) - 0.08, BD(i) + 0.3, 0.1) * (ta < 6.4 ? 1 : 0); p.gx = tron(p.gx, -0.9, nhin); p.gy = tron(p.gy, 0.75, nhin)
        for (const [k, [ten, X]] of BANNGHE.entries()) { const q = the[ten]; q.hien = nay((ta - 0.1 - k * 0.12) / 0.4) * muot((D - 0.05 - ta) / 0.3); nin(vai[ten].m, q, ta, D, 0); q.dat = 0; const huong = kep((vai.muc.m.x - X) / 300, -1, 1); q.gx = huong * 0.9; q.gy = -0.85; q.rot = huong * 4; const vo = khoang(ta, 7.0, 8.9, 0.15); q.dy -= 6 * Math.abs(S((ta - 7) * 5.5 + k * 0.9)) * vo; if (ta > 6.9) { q.gx *= 1 - vo; q.gy *= 1 - vo } giauTay(q) }
      },
      dung(x) {
        const nen = phongHoc(x, { san: 828, bang: [70, 96, 610, 430] }), giua = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        // Đồ của người đọc nằm dưới ba bạn ngồi nghe.
        x.vai.a.m.g.before(giua)
        const tayNghe = BANNGHE.map(([ten]) => tayMem(x, ten, 1))
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc
          const mieng = m.raSan(p, [0, -38]), sx = 190, sy = 744 + 3 * S(ta * 3), gap = len(ta, 6.55, 0.35), mo = 1 - gap
          // Tua trái đỡ quyển sách từ dưới.
          const A = m.raSan(p, [-30, -20]), d = t1(the, [-24, -24], lat(A, [sx + 8, sy + 14], len(ta, 0.1, 0.4)), { g0: 130, g1: 248, w: [25, 17], la: 5, cong: 0.6, k })
          let o = tayTren(d)
          const trang = sachMo({ w: 128, h: 150, bia: M.son })
          if (mo > 0.04) o += dat(trang, sx, sy, -6, k * (0.25 + 0.75 * mo), k)
          if (gap > 0.04) o += dat(hop(-66, -134, 66, 6, 10, M.son, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + hop(-46, -108, 46, -66, 6, M.trang) + vach('M-28-87H28', '#b7b0a2', 10) + vach('M-52-130V2', '#8f2219', 9), sx + 8, sy, -6, k * gap, k)
          if (k > 0.95 && ta > 0.5) o += vat1(sx + 12, sy + 6, -92)
          // Từng chữ: rời trang sách, cong vào miệng, rồi bay ra to dần và tan.
          for (const [i, c] of CHU6.entries()) {
            const u = (ta - BD(i)) / 0.42, v = (ta - BD(i) - 0.5) / 0.95
            if (u > 0 && u < 1) { const e = u * u * (2 - u), [X, Y] = QB([sx + (i % 2 ? 58 : -58), sy - 86], [sx + 70, mieng[1] - 30], [mieng[0] - 18, mieng[1] + 6], e); o += chuNoi(c, X, Y, (u < 0.3 ? tron(80, 150, muot(u / 0.3)) : tron(150, 34, muot((u - 0.3) / 0.7)))) }
            if (v > 0 && v < 1) { const e = 1 - (1 - v) * (1 - v), [X, Y] = QB([mieng[0] + 26, mieng[1] + 8], [mieng[0] + 220, mieng[1] + 70], [846, 420], e); o += chuNoi(c, X, Y, tron(40, 230, e), 1 - kep((v - 0.68) / 0.32)) }
          }
          // Ba vạch âm thanh cạnh miệng theo mỗi tiếng.
          for (const [i] of CHU6.entries()) { const v = (ta - BD(i) - 0.48) / 0.42; if (v <= 0 || v >= 1) continue; let s = ''; for (let j = 0; j < 3; j++) { const r = 56 + j * 30 + 16 * v; s += `M${f(mieng[0] + C(-0.42) * r)} ${f(mieng[1] + 14 + S(-0.42) * r)}Q${f(mieng[0] + r * 1.12)} ${f(mieng[1] + 14)} ${f(mieng[0] + C(0.42) * r)} ${f(mieng[1] + 14 + S(0.42) * r)}` } o += `<g opacity="${f(S(v * PI) * 100) / 100}">${vach(s, GIAY, 24) + vach(s, '#d0703a', 12)}</g>` }
          // Gập sách: tia nhỏ.
          o += toe(sx + 8, sy - 140, (ta - 6.85) / 0.35, { n: 5, r: 20, d: 40, w: 9, g0: -160, g1: -20 })
          viet(giua, o)
          // Ba bạn nhún tại chỗ, giơ một tua ngắn bên ngoài lên vẫy.
          const vo = khoang(ta, 7.0, 8.85, 0.2); let sao3 = ''
          for (const [n, [ten, , , ben]] of BANNGHE.entries()) {
            const q = the[ten], mb = x.vai[ten].m, v = S((ta - 7) * 11 + n * 1.3), E1 = mb.raSan(q, [ben * (48 + 5 * v), -64 + 3 * v])
            tayNghe[n](the, [ben * 27, -30], lat(mb.raSan(q, [ben * 30, -20]), E1, vo), { g0: ben > 0 ? 14 : 166, g1: ben > 0 ? -80 + 24 * v : -100 - 24 * v, w: [13, 9], la: 4, cong: 0.55, k: vo > 0.03 ? 1 : 0 })
            const sx1 = E1[0] + ben * 4, sy1 = E1[1] - 30
            if (vo > 0.6) sao3 += DO_CANH.sao(sx1 - ben * 6, sy1 - 16, 17 * xung((ta * 1.6 + n * 0.33) % 1, 0, 0.8), '#f2b632') + DO_CANH.sao(sx1 + ben * 12, sy1 + 16, 12 * xung((ta * 1.6 + n * 0.33 + 0.5) % 1, 0, 0.8), '#f2b632')
          }
          if (sao3) viet(giua, o + sao3)
        }
      },
    },
  })

  /* ================= 举: giơ thẳng một tua lên cao xin phát biểu ================= */
  /** Dấu hỏi hoặc dấu tích to trên bảng, tâm (0, 0), cao khoảng 190. */
  const HOI = vach('M-46-48C-46-104 52-108 52-48C52-10 2-8 2 38', M.trang, 34) + cham(2, 90, 21, M.trang)
  const TICH = vach('M-74 2L-22 58L78-62', '#8fe08a', 40)
  Object.assign(CANH, {
    举: {
      lon: 5.3, dat: 960, D: 8.6,
      vai: { a: { ai: 'muctinh', x: 158, lon: 0.66, them: ['aomau luc', 'mieng -40:1.1 0.6 hau 1.7 ngang 5.3 cuoi 8.5 0'] }, b: { ai: 'muctinh', x: 866, lon: 0.66, them: ['aomau lam', 'mieng -40:1.1 0.6 ngang 5.3 cuoi 8.5 0'] }, muc: { ai: 'muctinh', x: 512, them: ['aomau cam', 'mieng -38:1.15 0.3 ngang 1.1 cuoi 1.6 cuoito 8.5 0', 'maHong 5.4 8.4'] } },
      dien: ['1.05 muc mat sao 0.55', '5.5 muc mat vui 2.8', '5.6 a mat vui 1.2', '5.7 b mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0); giauTay(p)
        const gio = nay((ta - 1.5) / 0.35), nhun = khoang(ta, 1.85, 5.1, 0.2), v = Math.abs(S(ta * 8.5))
        p.q += -0.06 * gio * (1 - muot((ta - 1.9) / 0.4)) - 0.03 * nhun + 0.02 * nhun * (1 - v); p.dy -= 11 * v * nhun; p.rot += 3 * nhun + 0.8 * S(ta * 17) * nhun
        p.gy = tron(p.gy, -0.75, khoang(ta, 0.6, 1.3, 0.2) + khoang(ta, 5.2, 5.7, 0.15))
        for (const [ten, ben] of [['a', 1], ['b', -1]]) { const q = the[ten]; nin(vai[ten].m, q, ta, D, 0); giauTay(q); const nghi = khoang(ta, 0.6, 1.5, 0.2), nhin = khoang(ta, 1.85, 5.2, 0.25) + khoang(ta, 5.9, 8.4, 0.3)
          q.gx = tron(q.gx, ben * 0.6, khoang(ta, 0.4, 1.6, 0.2)); q.gy = tron(q.gy, -0.9, khoang(ta, 0.4, 1.6, 0.2) + khoang(ta, 5.2, 5.9, 0.15)); q.rot += -ben * 7 * nghi + ben * 4 * nhin; q.gx = tron(q.gx, ben * 1, nhin); q.gy = tron(q.gy, -0.45, nhin) }
      },
      dung(x) {
        const nen = phongHoc(x, { san: 800, bang: [224, 34, 800, 344] }), bang = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D
        const t = tayMem(x, 'muc'), t0 = tayMem(x, 'muc'), ta1 = tayMem(x, 'a'), tb1 = tayMem(x, 'b')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc
          // Dấu hỏi trên bảng, rồi lật thành dấu tích.
          const hoi = nay((ta - 0.5) / 0.35), lx = ta < 5.2 ? 1 : C(kep((ta - 5.2) / 0.36) * PI)
          viet(bang, hoi > 0.02 && h > 0.02 ? dat(lx > 0 ? HOI : TICH, 370, 190 + 5 * S(ta * 3), 0, h * hoi * Math.max(0.05, Math.abs(lx)), h * hoi) + toe(370, 190, (ta - 5.55) / 0.45, { n: 10, r: 110, d: 60, w: 13, mau: '#ffd65a' }) : '')
          // Tua phải giơ thẳng lên, nhấp nháy đỏ; tua trái chống xuống mép bàn.
          const gio = nay((ta - 1.5) / 0.35), do1 = khoang(ta, 1.85, 5.1, 0.12) * (0.5 - 0.5 * C((ta - 1.85) * 11)), nghi = m.raSan(p, [42, -24]), cao = [704 + 6 * S(ta * 8.5) * khoang(ta, 1.9, 5.1, 0.2), 176 + 4 * S(ta * 3)]
          const d = t(the, [25, -42], lat(nghi, cao, gio), { g0: tron(20, -32, kep(gio)), g1: tron(100, -96, kep(gio)), w: [31, 20], la: 6, cong: 0.3, k, mau: doMau(do1) })
          const dT = t0(the, [-24, -34], [372 + 8 * S(ta * 2), 852], { g0: 160, g1: 80, w: [25, 17], la: 5, cong: 0.55, k })
          let o = ''
          // Ba cái bàn.
          o += quanh(512, 1000, h, banHoc(158, 884, 236, 108) + banHoc(866, 884, 236, 108) + banHoc(512, 852, 440, 140))
          if (k > 0.95) o += vat1(374, 858, 40)
          o += tayTren(k > 0.3 ? dT : '')
          if (do1 > 0.05) o += `<g opacity="${f(do1)}">${[-1, 1].map((s) => vach(`M${cao[0] + s * 44} ${cao[1] - 6}l${s * 36} -10M${cao[0] + s * 38} ${cao[1] + 34}l${s * 34} 10`, M.son, 13)).join('')}</g>`
          o += toe(cao[0], cao[1] - 10, (ta - 1.82) / 0.3, { n: 7, r: 34, d: 34, w: 10, mau: '#d0703a', g0: -180, g1: 0 })
          viet(tr, o)
          // Hai bạn gãi đầu.
          for (const [ten, ben, tay] of [['a', -1, ta1], ['b', 1, tb1]]) { const q = the[ten], mb = x.vai[ten].m, gai = khoang(ta, 0.7, 1.55, 0.25), c = mb.raSan(q, [ben * (21 + 2 * S(ta * 19)), -100 + 3 * S(ta * 19)])
            tay(the, [ben * 25, -36], lat(mb.raSan(q, [ben * 33, -22]), c, gai), { g0: ben > 0 ? tron(30, -55, gai) : tron(150, 235, gai), g1: ben > 0 ? tron(110, 205, gai) : tron(70, -25, gai), w: [16, 11], la: 4, cong: 0.34, k }) }
        }
      },
    },
  })

  /* ================= 考: ba bạn cắm cúi làm bài, giám thị đi qua đi lại, đồng hồ chạy ================= */
  const DH = [512, 118, 90], BAN3 = [['a', 188, 'luc', 1], ['b', 512, 'nghe', 1], ['c', 836, 'lam', -1]]
  /** Bút chì: ngòi ở (0, 0), thân chĩa lên. */
  const BUT = mien('M0 0L-11-24H11Z', '#e8c9a0', VIEN) + mien('M-4.500-9L0 0L4.500-9Z', M.muc) + hop(-11, -96, 11, -23, 3, '#f2b632', VIEN) + hop(-11, -104, 11, -88, 5, M.son)
  /** Tờ bài làm: tâm (0, 0), rộng 2a cao 2b, viết tới đâu p (0…1). */
  const toBai = (a, b, p) => hop(-a, -b, a, b, 6, M.trang, VIEN) + Array.from({ length: 4 }, (_, i) => { const u = kep(p * 4 - i), y = -b + (i + 0.8) * ((2 * b) / 4.6); return u > 0.02 ? vach(`M${f(-a + 14)} ${f(y)}h${f((2 * a - 28) * u * (i === 3 ? 0.6 : 1))}`, '#6f6a5e', 8) : '' }).join('')
  Object.assign(CANH, {
    考: {
      lon: 4.2, dat: 958, D: 9.2,
      vai: {
        thay: { ai: 'thaynghiem', x: 150, y: 612, lon: 0.72, them: ['mieng -46:1.2 0.4 ngang 9 0'] },
        ...Object.fromEntries(BAN3.map(([ten, X, mau]) => [ten, { ai: 'muctinh', x: X, lon: 0.97, them: [`aomau ${mau}`, ten === 'b' ? 'mieng -38:1.1 0.4 ngang 4.3 meo 6.3 ngang 6.7 hau 7.5 cuoito 9.1 0' : 'mieng -38:1.1 0.4 ngang 7 cuoi 9.1 0', ...(ten === 'b' ? ['mohoi 2.6 6.2'] : [])] }])),
      },
      dien: ['4.3 b mat hoang 0.45', '6.7 b mat ngu 0.7', '7.5 b mat vui 1.6', '7.2 a mat vui 1.8', '7.3 c mat vui 1.7'],
      sua(the, ta, vai) {
        const D = this.D, p = the.thay; nin(vai.thay.m, p, ta, D, 0)
        const di = buoc(vai, the, 'thay', ta, [[0.5, 150, 612], [3.0, 846], [3.3, 846], [4.3, 512], [5.5, 512], [6.5, 344], [9.2, 344]], { dai: 24, nhin: 1 })
        p.gy = tron(p.gy, 0.9, khoang(ta, 0.4, 6.1, 0.25)); p.gx = tron(p.gx, 0, khoang(ta, 4.35, 5.5, 0.2)); this.di = di
        for (const [k, [ten]] of BAN3.entries()) {
          const q = the[ten], m = vai[ten].m; nin(m, q, ta, D, 0); giauTay(q)
          const nghi = ten === 'b' ? khoang(ta, 2.5, 3.6, 0.2) : 0, liec = ten === 'b' ? khoang(ta, 4.0, 4.5, 0.12) : 0, cui = ten === 'b' ? khoang(ta, 4.55, 6.15, 0.12) : 0, viet1 = khoang(ta, 0.6, 6.15, 0.2) * (1 - nghi) * (1 - liec)
          q.gx = tron(q.gx, 0.25 + 0.25 * S(ta * (7 + k) + k), viet1); q.gy = tron(q.gy, 0.6, viet1); q.q += (0.03 + 0.012 * S(ta * (9 + 2 * k) + k * 2)) * viet1 + 0.1 * cui; q.rot += 1.6 * S(ta * (6 + k) + k) * viet1
          q.gy = tron(q.gy, -0.9, nghi); q.gx = tron(q.gx, -0.3, nghi); q.rot += -6 * nghi; q.gx = tron(q.gx, -1.2, liec); q.gy = tron(q.gy, 0, liec); q.dy -= 6 * xung(ta, 6.2, 6.5)
        }
      },
      dung(x) {
        const nen = phongHoc(x, { san: 590 }), dh = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), D = this.D
        const tay = BAN3.map(([ten]) => [tayMem(x, ten), tayMem(x, ten)])
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D)
          // Đồng hồ: kim chạy nhanh, tới giờ thì rung chuông.
          const [X, Y, R] = DH, reng = khoang(ta, 6.2, 7.1, 0.1), lac = 4 * S(ta * 55) * reng, g = kep((ta - 0.3) / 5.9) * 2 * PI * 4
          const kim = (a, L, w, mau) => vach(`M0 0L${f(S(a) * L)} ${f(-C(a) * L)}`, mau, w)
          let c = [-1, 1].map((s) => vach(`M${s * 44} ${R - 8}L${s * 62} ${R + 22}`, KHUNG, 15) + cham(s * 60, -R + 14, 30, '#f2b632', VIEN)).join('') + cham(0, 0, R, M.son, VIEN) + cham(0, 0, R - 16, M.trang) + vach(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI, l = i % 3 ? 10 : 18; return `M${f(S(a) * (R - 24))} ${f(-C(a) * (R - 24))}L${f(S(a) * (R - 24 - l))} ${f(-C(a) * (R - 24 - l))}` }).join(''), M.muc, 7) + kim(g / 4 - 0.9, 40, 13, M.muc) + kim(g, 62, 9, M.son) + cham(0, 0, 10, M.muc)
          let am = ''; if (reng > 0.02) am = `<g opacity="${f(reng)}">${[-1, 1].map((s) => vach(`M${X + s * 126} ${Y - 62}q${s * 34} 44 0 90M${X + s * 158} ${Y - 84}q${s * 50} 66 0 134`, '#d0703a', 13)).join('')}</g>`
          viet(dh, dat(c, X + lac, Y, lac, h) + am)
          // Bàn, tờ bài, bút.
          let o = ''
          for (const [n, [ten, bx, , ben]] of BAN3.entries()) {
            const q = the[ten], m = x.vai[ten].m, gio = muot((ta - 6.6 - 0.08 * n) / 0.45), nghi = ten === 'b' ? khoang(ta, 2.5, 3.6, 0.2) : 0, cui = ten === 'b' ? khoang(ta, 4.55, 6.15, 0.12) : 0
            o += quanh(bx, 1000, h, banHoc(bx, 858, 300, 138))
            const nhanh = 21 + n * 4 + 8 * cui, viet1 = kep((ta - 0.6) / 5.4), hang = Math.min(3, Math.floor(viet1 * 4)), uh = viet1 * 4 - hang
            const PX = bx - ben * 14, PY = 896, ngoi = [PX - 58 + 112 * uh + 9 * S(ta * nhanh), PY - 24 + hang * 14 + 6 * C(ta * nhanh * 1.3)]
            const mieng = m.raSan(q, [ben * 6, -36]), NG = lat(ngoi, [mieng[0] - ben * 46, mieng[1] + 14], nghi), goc1 = tron(ben * 62, ben * 86, nghi), a = (goc1 * PI) / 180
            const cam = [NG[0] + S(a) * 44, NG[1] - C(a) * 44]
            // Tua cầm bút và tua giữ giấy; lúc nộp thì một tua giơ bài lên.
            const bai = QB([PX, PY], [bx - 164, 906], [bx - 118, 672], gio), d1 = tay[n][0](the, [ben * 28, -27], lat(cam, [bai[0] + 8, bai[1] + 66], ben < 0 ? gio : 0), { g0: ben > 0 ? tron(32, 14, nghi) : tron(148, 160, gio), g1: ben > 0 ? tron(168, 190, nghi) : tron(12, -88, gio), w: [23, 15], la: 5, cong: 0.5, k })
            const d2 = tay[n][1](the, [-ben * 28, -25], lat([PX - ben * 86, 876], [bai[0] + 8, bai[1] + 66], ben > 0 ? gio : 0), { g0: ben > 0 ? 160 : 20, g1: ben > 0 ? tron(30, 250, gio) : 140, w: [23, 15], la: 5, cong: 0.55, k })
            o += quanh(bai[0], bai[1], h, dat(toBai(tron(80, 50, kep(gio * 2)), tron(40, 62, gio), viet1), bai[0], bai[1], tron(0, -6 * ben, gio)))
            o += tayTren(k > 0.3 ? d1 : '') + tayTren(k > 0.3 ? d2 : '')
            if (k > 0.95) o += (ben > 0 ? vat1(bai[0] + 14, bai[1] + 62, -92) : vat1(bai[0] + 4, bai[1] + 62, -92))
            if (gio < 0.6) o += quanh(NG[0], NG[1], h * (1 - gio), dat(BUT, NG[0], NG[1], goc1, 0.74)) + (k > 0.95 ? vat1(cam[0], cam[1] + 4, ben > 0 ? 20 : 160, 0.8) : '')
          }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 算: gảy bàn tính, số bay quanh đầu rồi xếp thành phép tính ================= */
  const COT = [516, 640, 764, 888], HAT = ['#c93a2e', '#dda033', '#5b8a4c', '#5a8fb8'], GAY = [0.95, 1.95, 2.95, 6.0], TUT = 122
  const chuSo = (X, Y, s, co, mau, mo = 1) => (co < 5 || mo <= 0.02 ? '' : `<g opacity="${f(mo * 100) / 100}">${so(X, Y, s, co, mau, `stroke="${GIAY}" stroke-width="${f(co * 0.2)}" stroke-linejoin="round" paint-order="stroke"`)}</g>`)
  Object.assign(CANH, {
    算: {
      lon: 4.7, dat: 920, D: 8.8, vai: { muc: { ai: 'muctinh', x: 242, them: ['aomau cam', 'mieng -38:1.15 0.4 cuoi 4.7 bi 6.05 hato 6.6 cuoito 8.7 0', 'maHong 6.4 8.6'] } },
      dien: ['4.75 muc mat chat 1.2', '6.05 muc mat tron 0.35', '6.45 muc mat vui 2.1'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0); giauTay(p)
        const tinh = khoang(ta, 0.4, 3.7, 0.25) + khoang(ta, 5.85, 6.25, 0.12), nghi = khoang(ta, 3.7, 6.0, 0.25)
        p.gx = tron(p.gx, 0.95, tinh); p.gy = tron(p.gy, 0.2, tinh); p.rot += 3 * tinh; p.gy = tron(p.gy, -1, nghi); p.gx = tron(p.gx, 0.4 * S(ta * 2.6), nghi); p.rot += -5 * nghi
        const vui = khoang(ta, 6.5, 8.6, 0.2); p.dy -= 16 * Math.abs(S((ta - 6.5) * 5)) * vui; p.q += 0.04 * C((ta - 6.5) * 10) * vui
      },
      dung(x) {
        const nen = phongHoc(x, { san: 870 }), ban = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        const tut = (i, t) => nay((t - GAY[i]) / 0.24)
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, vui = ta > 6.4
          // Bàn tính: khung gỗ, thanh trên có mắt, bốn cọc, mỗi cọc năm hạt.
          let b = hop(432, 318, 978, 912, 26, KHUNG, VIEN) + hop(460, 420, 950, 872, 8, '#f0dcae')
          for (const [i, X] of COT.entries()) { b += vach(`M${X} 420V872`, '#8a6420', 13); for (let j = 0; j < 5; j++) { const u = j === 4 ? tut(i, ta) : 0, y = 456 + j * 58 + TUT * u - (j === 4 ? 9 * xung(ta, GAY[i] + 0.22, GAY[i] + 0.4) : 0); b += hop(X - 54, y - 27, X + 54, y + 27, 27, HAT[i], `stroke="${KHUNG}" stroke-width="5"`) + vach(`M${X - 30} ${f(y - 11)}h34`, M.trang, 8, 'opacity=".5"') } }
          const nhin = vui ? [0, 0] : ta < 3.7 || ta > 5.8 ? [-0.6, 0.7] : [-0.9, -0.5]
          b += matDo(705, 362, 74, 17, vui ? 'vui' : 'mo', nhin) + (vui ? mien('M670 384Q705 428 740 384Z', M.trang) : vach('M686 394Q705 404 724 394', M.trang, 9))
          viet(ban, quanh(705, 912, h, b))
          // Chót tua móc hạt kéo xuống: đi từ hạt này sang hạt kia.
          const day = (i, t) => [COT[i] - 34, 456 + 232 + TUT * tut(i, t) + 24]
          const moc1 = [[0.35, m.raSan(p, [44, -22])], [0.9, day(0, 0.9)], [1.3, day(0, 1.3)], [1.9, day(1, 1.9)], [2.3, day(1, 2.3)], [2.9, day(2, 2.9)], [3.3, day(2, 3.3)], [3.9, m.raSan(p, [46, -30])], [5.4, m.raSan(p, [46, -30])], [5.95, day(3, 5.95)], [6.35, day(3, 6.35)], [6.9, m.raSan(p, [52, -72])]]
          let E = khoa(ta, moc1); for (const [i, t] of GAY.entries()) if (ta >= t - 0.05 && ta < t + 0.35) E = day(i, ta)
          t1(the, [27, -28], E, { g0: ta > 6.4 ? -10 : 24, g1: ta > 6.4 ? -90 : -34, w: [28, 17], la: 8, cong: 0.45, k })
          const vay = khoang(ta, 6.5, 8.6, 0.2); t2(the, [-27, -28], lat(m.raSan(p, [-42, -18]), m.raSan(p, [-44, -76 + 8 * S(ta * 12)]), vay), { g0: 170, g1: tron(90, -100, vay), w: [27, 17], la: 7, cong: 0.45, k })
          let o = ''
          // Các con số bay: quanh đầu rồi xếp thành hàng.
          const hang = muot((ta - 4.6) / 0.7)
          for (const [i, s] of ['7', '5', '8'].entries()) {
            const t0 = GAY[i] + 0.08, ra = nay((ta - t0) / 0.3); if (ra <= 0.02) continue
            const goc1 = 2.5 * ta + i * 2.094, Q = [242 + 170 * C(goc1), 462 + 62 * S(goc1)], bay = muot((ta - t0) / 0.55), tu = [COT[i], 760]
            const P = lat(lat(tu, Q, bay), [96 + i * 206, 190], hang)
            o += chuSo(P[0], P[1] - 70 * S(bay * PI) * (1 - hang), s, tron(tron(60, 104, kep(ra)), 134, hang), HAT[i], h)
          }
          for (const [i, [s, X]] of [['+', 199], ['+', 405], ['=', 614]].entries()) o += chuSo(X, 190, s, 112 * nay((ta - 5.05 - i * 0.14) / 0.28), M.muc, h)
          o += chuSo(822, 190, '20', 190 * nay((ta - 6.12) / 0.34), M.son, h) + toe(822, 190, (ta - 6.2) / 0.45, { n: 12, r: 132, d: 50, w: 13, mau: '#f2b632' })
          for (const [i, t] of GAY.entries()) o += toe(COT[i] + 34, 456 + 232 + TUT, (ta - t - 0.14) / 0.26, { n: 4, r: 40, d: 30, w: 9, mau: '#d0703a', g0: -50, g1: 70 })
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 学: bố buộc dây giày một bước, con làm theo một bước ================= */
  /** Giày nhìn ngang, mũi quay sang trái (huong = 1) hoặc phải. Gốc ở giữa đế, rộng 250, cao 150. Mắt ở mũi giày. */
  const giay = (vui) => mien('M-126-22C-134-64-96-84-54-88C-34-90-26-106-18-134C-10-150 20-146 46-140C70-134 92-146 108-140C126-132 122-70 126-22Z', M.son, VIEN) + hop(-132, -28, 130, 2, 14, M.trang, VIEN) + vach('M-108-14H108', '#cdbf9f', 6) + mien('M108-140C124-132 122-100 124-84L96-90C98-112 100-130 108-140Z', '#8f2219') + matDo(-72, -62, 21, 9.5, vui ? 'vui' : 'mo', [0.3, -0.4]) + (vui ? mien('M-94-44Q-72-16-50-44Z', M.trang) : vach('M-86-40Q-72-32-58-40', M.trang, 6))
  /** Dây giày: mỗi dáng là [c1, c2, p] của dây trái rồi dây phải, tính từ chỗ thắt. 0 buông, 1 bắt chéo, 2 một tai, 3 thành nơ. */
  const DAY = [
    [[[-44, -34], [-96, 6], [-104, 74]], [[44, -34], [96, 6], [104, 74]]],
    [[[-6, -56], [44, -74], [84, -58]], [[6, -56], [-44, -74], [-84, -58]]],
    [[[-150, -88], [-120, 34], [0, 0]], [[34, -52], [88, -46], [106, 36]]],
    [[[-150, -92], [-124, 36], [0, 0]], [[150, -92], [124, 36], [0, 0]]],
  ]
  /** Dây ở mức z (0…3, lẻ là đang chuyển), cỡ c. Trả về { ve, giu: [chỗ tua trái giữ, chỗ tua phải giữ] }. */
  const dayGiay = (z, X, Y, c) => {
    const i = Math.min(2, Math.floor(z)), u = muot(z - i), net = [], giu = []
    for (let b = 0; b < 2; b++) { const Q = [0, 1, 2].map((j) => lat(DAY[i][b][j], DAY[i + 1][b][j], u)).map(([x, y]) => [X + x * c, Y + y * c])
      net.push(`M${f(X)} ${f(Y)}C${Q.map((q) => `${f(q[0])} ${f(q[1])}`).join(' ')}`)
      const vong = (k) => (Math.hypot(...DAY[k][b][2]) < 1 ? 1 : 0), v = tron(vong(i), vong(i + 1), u), w = tron(1, 0.5, v), a = 1 - w
      giu.push([0, 1].map((j) => a * a * a * [X, Y][j] + 3 * a * a * w * Q[0][j] + 3 * a * w * w * Q[1][j] + w * w * w * Q[2][j])) }
    const duoi = kep(z - 2), d2 = duoi > 0.05 ? [-1, 1].map((s) => `M${f(X)} ${f(Y)}q${f(s * 26 * c)} ${f(18 * c * duoi)} ${f(s * 52 * c * duoi)} ${f(64 * c * duoi)}`) : []
    const tat = [...net, ...d2].join('')
    return { ve: vach(tat, M.muc, 26 * c) + vach(tat, M.trang, 15 * c) + cham(f(X), f(Y), f(14 * c * kep(z)), M.trang, `stroke="${M.muc}" stroke-width="5"`), giu }
  }
  const GB = [262, 962], GC = [738, 980]
  // Em trai áo trơn: bỏ mặt cười trên áo cho khỏi rối với chiếc giày có mắt.
  NHAN_VAT.emtraihoc = { ...NHAN_VAT.emtrai, mon: (k) => { const q = NHAN_VAT.emtrai.mon(k); return k === 'mau' ? [{ ...q[0], ve: ao(-38, M.nghe) }, ...q.slice(1)] : q } }
  Object.assign(CANH, {
    学: {
      lon: 4.5, dat: 900, D: 9.5,
      vai: { bo: { x: 250, them: ['mieng -38:1 0.4 ngang 6.3 cuoi 9.4 0'] }, con: { ai: 'emtraihoc', x: 740, y: 940, lon: 1.45, them: ['mieng -34:1.1 0.4 ngang 5.0 meo 5.8 ngang 6.35 cuoito 9.4 0'] } },
      dien: ['4.95 con mat buon 0.75', '6.4 con mat vui 3', '6.5 bo mat vui 2.8'],
      /** Mức dây của bố và của con theo giây. */
      zBo: (t) => khoa(t, [[0.8, 0], [1.3, 1], [2.3, 1], [2.85, 2], [3.7, 2], [4.3, 3]]),
      zCon: (t) => khoa(t, [[1.5, 0], [2.0, 1], [3.05, 1], [3.6, 2], [4.4, 2], [4.85, 2.65], [4.98, 2.65], [5.3, 0.6], [5.6, 1], [5.95, 2], [6.3, 3]]),
      sua(the, ta, vai) {
        const b = the.bo, c = the.con, D = this.D; nin(vai.bo.m, b, ta, D, 0); nin(vai.con.m, c, ta, D, 0); giauTay(b); giauTay(c)
        const boLam = khoang(ta, 0.7, 1.45, 0.15) + khoang(ta, 2.2, 2.95, 0.15) + khoang(ta, 3.6, 4.35, 0.15), conLam = khoang(ta, 1.5, 2.1, 0.15) + khoang(ta, 3.0, 3.65, 0.15) + khoang(ta, 4.4, 6.3, 0.15)
        // Ai làm thì người kia nhìn sang; đang làm thì cúi nhìn giày mình.
        b.gx = tron(b.gx, 0.1, boLam); b.gy = tron(b.gy, 1, boLam); b.q += 0.045 * boLam; b.gx = tron(b.gx, 1.25, conLam); b.gy = tron(b.gy, 0.55, conLam); b.rot += 4 * conLam
        c.gx = tron(c.gx, -1.25, boLam); c.gy = tron(c.gy, 0.3, boLam); c.rot += -6 * boLam; c.gx = tron(c.gx, -0.1, conLam); c.gy = tron(c.gy, 1, conLam); c.q += 0.05 * conLam
        c.q += 0.05 * khoang(ta, 5.0, 5.55, 0.1)
        // Nhảy cẫng hai cái.
        for (const t0 of [6.55, 7.2]) { const u = kep((ta - t0) / 0.5); c.dy -= 24 * S(u * PI); c.q += -0.07 * S(u * PI) + 0.12 * xung(ta, t0 - 0.14, t0 + 0.04) + 0.12 * xung(ta, t0 + 0.47, t0 + 0.66) }
        const xoa = khoang(ta, 7.95, 9.3, 0.25); c.q += 0.05 * xoa * (0.5 + 0.5 * S(ta * 11)); c.gx = tron(c.gx, -0.8, xoa); c.gy = tron(c.gy, -0.6, xoa); b.gx = tron(b.gx, 1.1, xoa); b.gy = tron(b.gy, 0.2, xoa); b.rot += 5 * xoa
      },
      dung(x) {
        const nen = phongHoc(x, { san: 790 }), tr = x.el(x.truoc, 'g'), D = this.D, mb = x.vai.bo.m, mc = x.vai.con.m
        const tb = [tayMem(x, 'bo'), tayMem(x, 'bo')], tc = [tayMem(x, 'con'), tayMem(x, 'con')]
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), b = the.bo, c = the.con, vui = ta > 6.35
          let o = quanh(GB[0], GB[1], h, dat(giay(vui), GB[0], GB[1], 0, -1.2, 1.2)) + quanh(GC[0], GC[1], h, dat(giay(vui), GC[0], GC[1], 0, 1))
          const KB = [GB[0] - 10, GB[1] - 160], KC = [GC[0] + 8, GC[1] - 104]
          const A = dayGiay(this.zBo(ta), KB[0], KB[1], 1.3), B = dayGiay(this.zCon(ta), KC[0], KC[1], 1.05)
          o += quanh(KB[0], KB[1], h, A.ve) + quanh(KC[0], KC[1], h, B.ve)
          // Tua giữ hai đầu dây; thắt xong thì buông ra.
          const buB = muot((ta - 4.5) / 0.4), buC = muot((ta - 6.35) / 0.3), xoa = khoang(ta, 7.8, 9.35, 0.35), gio = khoang(ta, 6.4, 7.75, 0.2)
          for (const [j, s] of [-1, 1].entries()) {
            const nghiB = mb.raSan(b, [s * 40, -20]), ben = (Q) => [...Q].sort((u, v) => u[0] - v[0])[j]; let EB = lat(ben(A.giu), nghiB, buB), oB = { g0: s > 0 ? tron(10, 40, buB) : tron(170, 140, buB), g1: s > 0 ? tron(150, 90, buB) : tron(30, 90, buB), w: [23, 13], la: 5, cong: 0.55, k }
            if (s > 0 && xoa > 0.01) { const dau = mc.raSan(c, [-14 + 9 * S(ta * 11), -101]); EB = lat(EB, dau, xoa); oB = { g0: tron(oB.g0, -62, xoa), g1: tron(oB.g1, 46, xoa), w: [23, 13], la: 5, cong: tron(0.55, 0.42, xoa), k } }
            const d1 = tb[j](the, [s * 24, -40], EB, oB)
            const nghiC = mc.raSan(c, [s * 40, -18]), EC = lat(lat(ben(B.giu), nghiC, buC), mc.raSan(c, [s * 48, -74 + 5 * S(ta * 13)]), gio)
            const d2 = tc[j](the, [s * 23, -30], EC, { g0: s > 0 ? tron(10, 10, gio) : tron(170, 170, gio), g1: s > 0 ? tron(150, -80, gio) : tron(30, 260, gio), w: [16, 9], la: 3, cong: 0.55, k })
            o += (k > 0.3 ? tayVien(d1) + tayVien(d2) : '')
          }
          o += toe(KC[0], KC[1], (ta - 6.32) / 0.45, { n: 7, r: 92, d: 40, w: 12, mau: '#f2b632', g0: -15, g1: 195 })
          if (ta > 6.4) o += DO_CANH.sao(GB[0] - 150, GB[1] - 150, 28 * xung(ta, 6.5, 7.3), '#f2b632') + DO_CANH.sao(GC[0] + 150, GC[1] - 140, 28 * xung(ta, 6.8, 7.6), '#f2b632')
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 习: chim non tập bay, rơi hai lần, lần ba bay lên ================= */
  const XANHC = '#4f8fbf', XANHD = '#33698f'
  let CANHCHIM = 0
  const canhCon = (s) => ({ lop: 'truoc', thu: 1, goc: [s * 30, -42], ve: mien(`M${s * 24}-52C${s * 40}-56 ${s * 58}-44 ${s * 60}-24C${s * 50}-28 ${s * 44}-22 ${s * 38}-27C${s * 34}-22 ${s * 28}-26 ${s * 24}-30Z`, XANHD, `stroke="${GIAY}" stroke-width="2.600" paint-order="stroke"`), dong: () => `translate(${s * 27} -44) rotate(${f(-s * CANHCHIM)}) translate(${-s * 27} 44)` })
  Object.assign(NHAN_VAT, {
    chimnon: vat('Chim non', 80, 100, outline([[0, -96], [22, -92], [37, -78], [41, -62], [34, -47], [31, -30], [24, -15], [11, -8], [0, -7], [-11, -8], [-24, -15], [-31, -30], [-34, -47], [-41, -62], [-37, -78], [-22, -92]]), { x: 15, y: -68, to: 1.75 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -6], ve: vach('M-11-12V-1M-11-1l-8 3M-11-1l7 3M11-12V-1M11-1l-7 3M11-1l8 3', M.cam, 4.6) },
      { lop: 'sau', thu: 1, goc: [0, -94], ve: vach('M0-92C-2-104-10-108-16-105M1-92C2-108 8-112 13-110M2-92C8-101 14-102 19-98', XANHC, 4.4) },
      { lop: 'ao', thu: 0, goc: [0, -24], ve: E(0, -22, 23, 24, '#e8f2f6') },
      { lop: 'mat', thu: 1, goc: [0, -55], theo: 1, ve: mien('M-9-58Q0-64 9-58Q5-49 0-45Q-5-49-9-58Z', M.nghe, `stroke="${M.cam}" stroke-width="1.600"`) },
      canhCon(-1), canhCon(1),
    ], { mau: { mau: XANHC } }),
  })
  const DAT_CHIM = 888, long1 = (X, Y, g, k) => (k <= 0.02 ? '' : dat(mien('M0 0C10-12 28-14 46-4C30 8 12 10 0 0Z', XANHC, VIEN) + vach('M-10 2Q14-4 40-4', GIAY, 4), X, Y, g, k))
  /** Đường cong qua các mốc [giây, x, y, cỡ], êm cả đoạn. */
  const duong = (K, t) => {
    if (t <= K[0][0]) return K[0].slice(1); if (t >= K.at(-1)[0]) return K.at(-1).slice(1); let i = 0; while (t >= K[i + 1][0]) i++
    const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], u = (t - b[0]) / (c[0] - b[0])
    return [1, 2, 3].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))
  }
  const BAY = [[6.0, 566, 888, 1], [6.4, 712, 730, 0.78], [6.85, 728, 458, 0.66], [7.35, 506, 362, 0.66], [7.85, 326, 500, 0.66], [8.3, 436, 646, 0.74], [8.75, 560, 620, 0.8]]
  Object.assign(CANH, {
    习: {
      lon: 4.3, dat: DAT_CHIM, D: 9.4, vai: { chim: { ai: 'chimnon', x: 474 } },
      dien: ['1.95 chim mat xoay 0.55', '2.95 chim mat gian 1.2', '4.35 chim mat xoay 0.4', '6.9 chim mat vui 2.4'],
      /** [x, y của chân, cỡ] ở giây t. */
      cho(t) {
        if (t >= 6.0) { const P = duong(BAY, t); return t > 8.75 ? [P[0], P[1] + 12 * S((t - 8.75) * 7), P[2]] : P }
        let X = 474, Y = DAT_CHIM
        // Lần một: nhấc lên một chút rồi rơi.
        Y -= 82 * khoa(t, [[0.85, 0], [1.3, 0.7], [1.55, 1], [1.72, 0.9], [1.95, 0]]) * (t < 1.95 ? 1 : 0); X += 16 * S(t * 13) * khoang(t, 0.8, 1.8, 0.2)
        // Lần hai: cao hơn, chao đảo, rơi.
        if (t > 3.2 && t < 4.35) { Y -= khoa(t, [[3.2, 0], [3.55, 190], [3.8, 250], [4.05, 215], [4.35, 0]]); X += 46 * S((t - 3.2) * 9) * khoang(t, 3.3, 4.3, 0.2) }
        // Lùi lại lấy đà rồi chạy ba bước.
        if (t > 4.85) { X = khoa(t, [[4.85, 474], [5.3, 330], [5.45, 330], [6.0, 566]]); if (t > 5.45) Y -= 34 * Math.abs(S(((t - 5.45) / 0.55) * 3 * PI)) }
        return [X, Y, 1]
      },
      sua(the, ta, vai) {
        const p = the.chim, m = vai.chim.m, D = this.D, [X, Y, co] = this.cho(ta); m.s0 ??= m.s; m.s = m.s0 * co; m.x = X; const cao = DAT_CHIM - Y; p.dy = -cao / m.s; p.bong = kep(cao / 260)
        nin(m, p, ta, D, 0)
        const vo1 = khoang(ta, 0.6, 1.85, 0.1), vo2 = khoang(ta, 3.1, 4.25, 0.1), vo3 = khoang(ta, 5.5, 9.3, 0.2)
        CANHCHIM = vo1 * (40 + 52 * S(ta * 29)) + vo2 * (36 + 48 * S(ta * 23)) + vo3 * (26 + 44 * S(ta * 17))
        // Phịch: bẹp xuống; đứng dậy rũ mình.
        for (const t0 of [1.95, 4.35]) { const r = ta - t0; if (r > 0 && r < 0.6) p.q += 0.22 * Math.exp(-r * 6) * C(r * 14) }
        p.q += 0.06 * khoang(ta, 1.95, 2.5, 0.1) + 0.05 * khoang(ta, 4.4, 4.75, 0.1); p.rot += 9 * khoang(ta, 2.55, 2.95, 0.08) * S(ta * 42) + 12 * vo1 * S(ta * 11) + 16 * vo2 * S((ta - 3.2) * 9 + 1)
        p.q += 0.12 * xung(ta, 3.0, 3.25) + 0.11 * xung(ta, 4.85, 5.45); p.rot += 12 * khoang(ta, 5.45, 6.1, 0.15) + 14 * khoang(ta, 6.0, 8.3, 0.3) * C((ta - 6.0) * 2.6)
        p.gy = tron(p.gy, -0.9, khoang(ta, 3.0, 3.6, 0.15)); p.gx = tron(p.gx, 0.9, khoang(ta, 5.0, 6.2, 0.15)); p.gy += 0.12 * S(ta * 2)
      },
      dung(x) {
        const troi = x.el(x.sau, 'g'), vet = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), D = this.D
        const nen = () => hop(-20, -20, 1044, 1044, 0, '#cfe6ee')
        return (ta, the, { hien }) => {
          const h = kep(hien)
          const may = [[210, 170, 1], [760, 120, 0.8], [900, 420, 0.6]].map(([X, Y, c]) => { const x0 = X + 20 * S(ta * 0.5 + Y); return cham(f(x0 - 46 * c), Y, 36 * c, M.trang) + cham(f(x0), Y - 20 * c, 50 * c, M.trang) + cham(f(x0 + 50 * c), Y, 34 * c, M.trang) }).join('')
          const co = [[70, 0], [170, 1], [640, 0], [760, 1], [930, 0]].map(([X, i]) => vach(`M${X} 898q-6-26-18-34M${X} 898q2-30 2-44M${X} 898q8-22 20-30`, i ? '#4d7a3e' : '#5b8a4c', 9)).join('')
          const canh = vach('M-30 612C60 606 150 588 268 594', '#7d4f28', 30) + vach('M120 596C140 566 168 556 196 556', '#7d4f28', 16) + [[204, 552, -30], [262, 578, 20], [236, 614, 50], [96, 576, -60]].map(([X, Y, g]) => dat(mien('M0 0C10-22 40-26 56-6C40 12 14 16 0 0Z', '#5b8a4c', VIEN), X, Y, g + 4 * S(ta * 2 + X))).join('')
          viet(troi, h > 0.02 ? `<g opacity="${f(h)}">${nen() + may + mien('M-20 860Q260 822 520 862T1044 850V1044H-20Z', '#a9cb8c') + hop(-20, 892, 1044, 1044, 0, '#8fb873') + co + canh}</g>` : '')
          // Vệt đường bay nét đứt.
          let d = ''; if (ta > 6.0) { const den = Math.min(ta, 8.75); d = 'M'; for (let t = 6.0; t <= den + 0.001; t += 0.05) { const [X, Y, c] = duong(BAY, t); d += `${f(X)} ${f(Y - 48 * 4.3 * 0.8 * c)}L` } d = vach(d.slice(0, -1), M.trang, 14, 'stroke-dasharray="28 26"') }
          viet(vet, d)
          let o = ''
          // Bụi khi rơi, lông bay lên.
          for (const t0 of [1.95, 4.35]) { const u = (ta - t0) / 0.4; o += toe(406, 884, u, { n: 4, r: 60, d: 46, w: 15, mau: M.trang, g0: 165, g1: 235 }) + toe(542, 884, u, { n: 4, r: 60, d: 46, w: 15, mau: M.trang, g0: -55, g1: 15 }) }
          for (const [t0, X0, dX] of [[1.95, 660, 70], [4.38, 690, 60]]) { const u = ta - t0; if (u > 0 && u < 1.6) o += long1(X0 + dX * kep(u / 2) + 40 * S(u * 4.4), 700 - 160 * muot(u / 0.6) + 130 * muot((u - 0.6) / 1.6), 30 * S(u * 4.4 + 1), h * (1 - kep((u - 1.2) / 0.4)) * 2.2) }
          if (ta > 1.95 && ta < 2.5) o += `<g opacity="${f(khoang(ta, 1.95, 2.5, 0.1))}">${[0, 1, 2].map((i) => { const a = ta * 7 + i * 2.094; return DO_CANH.sao(474 + 135 * C(a), 530 + 30 * S(a), 24, '#f2b632') }).join('')}</g>`
          if (ta > 8.3) for (const [i, [X, Y]] of [[316, 420], [806, 500], [760, 300], [306, 700]].entries()) o += DO_CANH.sao(X, Y, 32 * xung((ta * 1.3 + i * 0.27) % 1, 0, 0.75) * h, '#f2b632')
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 练: kéo xà, số đếm nhảy tới 100, hai tua to dần từng nấc ================= */
  const XA = 462, XM = 420
  /** [giây, độ cao 0…1] từng cái kéo. */
  const KEO = [[0.5, 0], [1.05, 1], [1.5, 0], [1.95, 1], [2.35, 0], [2.8, 1], [3.05, 0], [3.35, 1], [3.6, 0], [3.9, 1], [4.15, 0], [4.45, 1], [4.7, 0], [5.0, 1], [5.25, 0], [5.55, 1], [5.85, 0], [6.6, 1], [7.0, 1]]
  const DEM = [[0, 0], [1.05, 1], [1.95, 2], [2.8, 3], [3.35, 10], [3.9, 25], [4.45, 50], [5.0, 80], [5.55, 99], [6.6, 100]], NAC = [1.9, 3.3, 4.4, 5.5, 6.6]
  Object.assign(CANH, {
    练: {
      lon: 4.6, dat: 910, D: 9.2, vai: { muc: { ai: 'muctomat', x: XM, them: ['aomau luc', 'bangdau son', 'mohoi 3.2 6.9 ban', 'mieng -34:1.1 0.4 ngang 3 hato 5.8 rang 6.65 0 6.9 cuoito 9.1 0'] } },
      dien: ['5.75 muc mat chat 0.9', '6.75 muc mat sao 0.5', '7.3 muc mat vui 1.8'],
      nac: (t) => NAC.reduce((s, a) => s + nay((t - a) / 0.3), 0),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D, s = m.s; nin(m, p, ta, D, 0); giauTay(p)
        const u = khoa(ta, KEO), treo = 1 - muot((ta - 7.0) / 0.3), rung1 = khoang(ta, 5.85, 6.55, 0.1)
        const base = tron(900, tron(800, 588, u), muot(ta / 0.5) * treo); p.dy = (base - 910) / s; p.bong = kep((900 - base) / 240); p.dx = 1.6 * S(ta * 47) * rung1; p.q += -0.035 * (1 - u) * treo + 0.12 * xung(ta, 7.2, 7.55)
        p.q += -0.04 * khoang(ta, 7.55, 9.1, 0.15) * (0.5 + 0.5 * S(ta * 9)); p.gy = tron(p.gy, -0.7, khoang(ta, 2.9, 5.6, 0.2)); p.gx = tron(p.gx, 0.9, khoang(ta, 2.9, 5.6, 0.2))
      },
      dung(x) {
        const nen = phongHoc(x, { san: 870 }), xa = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, n = this.nac(ta)
          const cot = (X) => hop(X - 17, XA - 30, X + 17, 912, 8, '#5b6472', VIEN) + hop(X - 48, 896, X + 48, 920, 8, '#3f4652')
          viet(xa, quanh(XM, 920, h, cot(XM - 318) + cot(XM + 318) + hop(XM - 356, XA - 14, XM + 356, XA + 14, 14, '#c4ccd1', VIEN)))
          // Hai tua: phồng to dần như bắp tay, đầu vẫn trơn.
          const buong = muot((ta - 7.0) / 0.45), gong = muot((ta - 7.05) / 0.6), phong = n * 8.4 * (1 - 0.7 * S(gong * PI)), A = muot(ta / 0.5)
          let o = ''
          for (const s of [-1, 1]) {
            const vai1 = m.raSan(p, [s * 27, -34]), ben = [XM + s * 212, XA - 4], nghi = m.raSan(p, [s * 46, -16]), cao = m.raSan(p, [s * 55, -88])
            let E = lat(nghi, ben, A); E = lat(E, cao, gong)
            const B = lat([E[0] + s * 66, E[1] + 40], [vai1[0] + s * 130, vai1[1] + 22], gong), C2 = lat([E[0] + s * 66, E[1] + 40], [E[0] + s * 46, E[1] + 150], gong)
            const w = (u) => (tron(27, 16, u) + phong * S(kep(u / 0.82) * PI) ** 2 * (0.55 + 0.45 * A)) * kep(k * 1.4)
            if (k > 0.05) { o += tayVien(ong(vai1, lat(vai1, B, k), lat(vai1, C2, k), lat(vai1, E, k), w)) }
            const om = A * (1 - buong); if (om > 0.9 && k > 0.95) o += vat1(E[0], E[1] - 6, s > 0 ? -118 : -62, 1.1)
            for (const t0 of NAC) o += toe(lat(vai1, E, 0.42)[0] + s * 36, lat(vai1, E, 0.42)[1], (ta - t0) / 0.28, { n: 3, r: 44 + phong, d: 34, w: 9, mau: '#d0703a', g0: s > 0 ? -40 : 140, g1: s > 0 ? 40 : 220 })
          }
          const do1 = khoang(ta, 3.2, 8.9, 0.9)
          if (do1 > 0.05) o += `<g opacity="${f(do1 * 0.9)}">${[-1, 1].map((s) => { const [X, Y] = m.raSan(p, [s * 19, -39]); return E(X, Y, 30, 18, M.son) }).join('')}</g>`
          // Bảng đếm ở góc phải.
          let dem = 0; for (const [t, v] of DEM) if (ta >= t) dem = v
          const nay1 = DEM.reduce((a, [t]) => a + xung(ta, t, t + 0.2), 0), tram = dem === 100, co = 1 + 0.14 * nay1 + (tram ? 0.16 * nay((ta - 6.6) / 0.3) : 0)
          o += quanh(862, 130, h, dat(hop(-120, -84, 120, 84, 24, tram ? '#ffd65a' : M.trang, `stroke="${KHUNG}" stroke-width="13"`) + so(0, 2, String(dem), tram ? 118 : 124, tram ? M.son : M.muc), 862, 130, 0, co))
          o += toe(862, 130, (ta - 6.6) / 0.5, { n: 14, r: 170, d: 46, w: 16, mau: '#f2b632' })
          if (gong > 0.5) for (const [i, [X, Y]] of [[138, 530], [706, 500], [220, 346], [640, 372]].entries()) o += DO_CANH.sao(X, Y, 32 * xung((ta * 1.4 + i * 0.27) % 1, 0, 0.75) * h, '#f2b632')
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 测: bác sĩ đo trán từng bạn, "bíp", 36.5 ================= */
  const TR = 706, DAUSUNG = 452, MAY = 1.1
  /** Máy đo trán: đầu súng ở (0, 0), chĩa sang phải, tay cầm ở (-96, 70). */
  const mayDo = (do1) => hop(-112, -6, -72, 86, 14, M.lam, VIEN) + hop(-140, -46, -14, 30, 24, M.trang, VIEN) + hop(-22, -24, 6, 16, 8, M.lam, VIEN) + hop(-122, -30, -42, 12, 9, do1 ? '#cfeccf' : '#b9d3e0', `stroke="${M.lam}" stroke-width="6"`) + (do1 ? vach('M-96-9l12 12 26-24', '#3f8f4a', 9) : vach('M-108-9h50', '#5a7480', 7, 'stroke-dasharray="10 12"')) + hop(-72, 36, -56, 56, 6, M.son)
  const NHAY = [[560, 950], [390, 170], [-190, 430]]
  /** Lượt đo: [giây tia đỏ, giây hiện số, giây nhảy ra]. */
  const DO = [[0.95, 1.2, 2.1], [2.9, 3.1, 4.0], [5.75, 6.3, 99]]
  Object.assign(CANH, {
    测: {
      lon: 4.4, dat: 950, D: 9.4,
      vai: {
        bacsi: { x: 184, y: 944, lon: 1.14, the: { T: 'ep' }, them: ['mieng -45:1 0.4 ngang 1.6 cuoi 9.3 0'] },
        p3: { ai: 'muctinh', x: 918, lon: 0.8, the: { P: 'ep' }, them: ['aomau nghe', 'mieng -38:1.15 0.4 ngang 3.9 meo 6.5 hau 7.1 cuoito 9.3 0', 'mohoi 4.1 6.5'] },
        p2: { ai: 'muctinh', x: 740, lon: 0.8, rieng: 1, them: ['aomau cam', 'mieng -38:1.15 0.4 ngang 3.4 cuoito 9.3 0'] },
        p1: { ai: 'muctinh', x: 560, lon: 0.8, rieng: 1, them: ['aomau luc', 'mieng -38:1.15 0.4 ngang 1.5 cuoito 9.3 0'] },
      },
      dien: ['1.55 p1 mat vui 1.3', '3.45 p2 mat vui 1.3', '5.05 p3 mat chat 1.35', '7.1 p3 mat vui 2.3', '7.2 bacsi mat vui 2.1'],
      sua(the, ta, vai) {
        const D = this.D, bs = the.bacsi; nin(vai.bacsi.m, bs, ta, D, 0); giauTay(bs, 'P'); bs.gx = tron(bs.gx, 0.7, khoang(ta, 0.4, 6.9, 0.25)); bs.gy = tron(bs.gy, 0.25, khoang(ta, 0.4, 6.9, 0.25)); bs.rot += 1.2 * khoang(ta, 0.6, 6.8, 0.3)
        for (const [k, ten] of ['p1', 'p2', 'p3'].entries()) {
          const q = the[ten], m = vai[ten].m; if (ten !== 'p3') q.hien = nay((ta - 0.05 - k * 0.12) / 0.4) * (ta < DO[k][2] + 0.95 ? 1 : 0)
          nin(m, q, ta, D, 0)
          const K = [[[0.3, 560]], [[2.25, 740], [2.85, 560]], [[2.3, 920], [2.95, 740], [4.3, 740], [4.95, 560]]][k]
          if (K.length > 1) buoc(vai, the, ten, ta, K.map(([t, X]) => [t, X, 950]), { dai: 22, nhin: 0 })
          q.gx = tron(q.gx, -0.5, khoang(ta, 0.4, DO[k][1] + 0.3, 0.2) * (ta < 4.0 || k === 2 ? 1 : 0))
          const t0 = DO[k][2], u = kep((ta - t0) / 0.9)
          // Nhảy vọt qua đầu bác sĩ ra ngoài.
          if (u > 0 && t0 < 90) { const v = 1 - u, X = v * v * NHAY[0][0] + 2 * u * v * NHAY[1][0] + u * u * NHAY[2][0], Y = v * v * NHAY[0][1] + 2 * u * v * NHAY[1][1] + u * u * NHAY[2][1]; q.dx += (X - m.x) / m.s; q.dy += (Y - m.y) / m.s; q.rot += -24 * u; q.dat = 1 - kep(u * 5) }
          q.q += 0.05 * xung(ta, t0 - 0.2, t0)
          // Nhảy đi thì khép tua vào người, khỏi quệt qua mắt bạn đứng sau.
          if (t0 < 90) q.tay.P = phaTay(q.tay.P, { c: [24, -16], k: 0.2, dai: 20, nghi: false }, khoang(ta, t0 - 0.3, t0 + 0.6, 0.2))
          if (k === 2) { const so1 = khoang(ta, 4.0, 6.45, 0.25); q.dx += 0.9 * S(ta * 38) * so1; q.q += 0.04 * so1 - 0.05 * xung(ta, 6.5, 7.0); for (const a of [7.45, 8.3]) { const w = kep((ta - a) / 0.55); q.dy -= 30 * S(w * PI); q.q += -0.07 * S(w * PI) + 0.1 * xung(ta, a + 0.52, a + 0.72) } q.gx = tron(q.gx, 0, khoang(ta, 6.6, 9.4, 0.2)) }
        }
      },
      dung(x) {
        const nen = phongHoc(x, { san: 850 }), tr = x.el(x.truoc, 'g'), t = tayMem(x, 'bacsi'), D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D)
          const n = ta < DO[0][2] + 0.3 ? 0 : ta < DO[1][2] + 0.3 ? 1 : 2, [tia, so1] = DO[n]
          // Máy đưa tới gần trán, giữa hai lượt thì rút về.
          const gan = khoa(ta, [[0.4, 0], [0.9, 1], [2.05, 1], [2.35, 0], [2.6, 0], [2.95, 1], [3.95, 1], [4.3, 0], [4.9, 0], [5.3, 1], [6.95, 1], [7.4, 0]])
          const X = DAUSUNG - 8 * (1 - gan), Y = TR + 72 * (1 - gan) + (n === 2 ? 3 * S(ta * 30) * khoang(ta, 5.2, 5.75, 0.1) : 0)
          t(the, [25, -44], [X - 100 * MAY, Y + 62 * MAY], { g0: 26, g1: -30, w: [24, 16], la: 5, cong: 0.55, k })
          const xong = [0, 1, 2].some((i) => ta >= DO[i][1] && ta < (i < 2 ? DO[i][1] + 0.85 : 7.2))
          let o = quanh(X - 80, Y, h, dat(mayDo(xong), X, Y, 0, MAY)) + (k > 0.95 ? vat1(X - 92 * MAY, Y + 62 * MAY, -20, 1.1) : '')
          // Tia đỏ và hai vạch "bíp".
          const chieu = n < 2 ? ta >= tia && ta < tia + 0.45 : ta >= tia && ta < so1
          if (chieu) o += vach(`M${X + 12} ${Y - 7}H${X + 36}M${X + 12} ${Y + 11}H${X + 34}`, GIAY, 17) + vach(`M${X + 12} ${Y - 7}H${X + 36}M${X + 12} ${Y + 11}H${X + 34}`, M.son, 10)
          const bip = (ta - so1) / 0.4; if (bip > 0 && bip < 1) o += `<g opacity="${f(1 - bip * bip)}">${vach([0, 1].map((i) => `M${f(X - 50 - i * 34)} ${f(Y - 84 - 6 * bip - i * 9)}q${f(22 + i * 8)} ${f(-24 - i * 6)} ${f(48 + i * 16)} -4`).join(''), '#d0703a', 11)}</g>`
          // Bong bóng 36.5 và dấu tích xanh.
          for (const [i, [, a]] of DO.entries()) { const z = nay((ta - a) / 0.3) * (1 - muot((ta - (i < 2 ? a + 0.7 : 7.2)) / 0.2)); if (z <= 0.02) continue
            o += bongThoai(430, 344, DAUSUNG - 76, TR - 74, z * h, so(0, 0, '36.5', 128, M.son), { rong: 340, cao: 204 }) + quanh(650, 420, nay((ta - a - 0.3) / 0.25) * z, cham(650, 420, 50, '#3f8f4a', VIEN) + vach('M624 420l18 18 34-36', M.trang, 15)) }
          o += toe(560, 520, (ta - 7.45) / 0.45, { n: 9, r: 90, d: 54, w: 13, mau: '#f2b632', g0: -200, g1: 20 })
          if (ta > 7.4) for (const [i, [a, b]] of [[410, 560], [742, 540], [750, 720], [430, 440]].entries()) o += DO_CANH.sao(a, b, 30 * xung((ta * 1.4 + i * 0.27) % 1, 0, 0.75) * h * khoang(ta, 7.4, 9.3, 0.2), '#f2b632')
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 比: quay lưng so chiều cao, thước đặt ngang, bạn thấp nhón chân ================= */
  const CAOX = 392, THAPX = 646, DAY2 = 930, COC = 2.1
  Object.assign(CANH, {
    比: {
      lon: 5.05, dat: DAY2, D: 8.6,
      vai: { cao: { ai: 'muctinh', x: CAOX, lon: 1, them: ['aomau son', 'mieng -38:1.1 0.4 ngang 4.3 hau 4.9 ngang 5.5 cuoito 8.5 0'] }, thap: { ai: 'muctinh', x: THAPX, lon: 0.75, them: ['aomau lam', 'mieng -38:1.15 0.4 ngang 2.7 meo 3.35 bi 5.15 hau 5.7 cuoi 8.5 0'] } },
      dien: ['3.4 thap mat chat 1.7', '4.3 cao mat tron 0.8', '5.9 cao mat vui 2.6', '6.1 thap mat vui 2.4'],
      /** Độ nhón của bạn thấp 0…1 và độ nghiêng thước (độ). */
      nhon: (t) => nay((t - 3.4) / 0.7) * (1 - muot((t - 5.15) / 0.25)),
      nghieng: (t) => -4.5 * khoang(t, 3.95, 5.25, 0.15) - 1.2 * S(t * 24) * khoang(t, 4.0, 5.2, 0.1) + 3 * Math.exp(-Math.max(0, t - COC) * 7) * S((t - COC) * 30) * (t > COC ? 1 : 0),
      sua(the, ta, vai) {
        const D = this.D
        for (const [ten, ben, X0, XD] of [['cao', -1, 188, CAOX], ['thap', 1, 852, THAPX]]) {
          const q = the[ten], m = vai[ten].m; nin(m, q, ta, D, 0); giauTay(q)
          buoc(vai, the, ten, ta, [[0.3, X0, DAY2], [1.25, XD, DAY2]], { dai: 24, nhin: 0 })
          // Lúc đi vào còn nhìn nhau, áp lưng rồi thì quay mặt ra ngoài.
          const quay = nay((ta - 1.25) / 0.35); q.gx = tron(-ben * 1, ben * 1.35, quay); q.rot += ben * 2.5 * kep(quay); q.q += 0.1 * xung(ta, 1.22, 1.55); q.dx += -ben * 1.5 * xung(ta, 1.3, 1.6)
        }
        const c = the.cao, t = the.thap, n = this.nhon(ta)
        c.q += 0.1 * xung(ta, COC, COC + 0.35); c.gy = tron(c.gy, -0.9, khoang(ta, 2.2, 3.2, 0.2))
        t.gy = tron(t.gy, -1, khoang(ta, 2.6, 3.4, 0.15)); t.gx = tron(t.gx, -0.2, khoang(ta, 2.6, 3.4, 0.15))
        t.q += -0.245 * n + 0.14 * xung(ta, 3.2, 3.45) + 0.12 * xung(ta, 5.3, 5.65); t.dy -= 9 * kep(n); t.dx += 0.5 * S(ta * 34) * khoang(ta, 4.0, 5.1, 0.15)
        const ngo1 = khoang(ta, 4.3, 5.4, 0.15); c.gx = tron(c.gx, 0.9, ngo1); c.gy = tron(c.gy, 1.1, ngo1); c.rot += 4 * ngo1
        const vui = khoang(ta, 6.0, 8.5, 0.2); c.dy -= 9 * Math.abs(S((ta - 6) * 6)) * vui; t.dy -= 6 * Math.abs(S((ta - 6) * 6 + 1.3)) * vui
      },
      dung(x) {
        const nen = phongHoc(x, { san: 880 }), tr = x.el(x.truoc, 'g'), D = this.D, mc = x.vai.cao.m, mt = x.vai.thap.m
        const tc = tayMem(x, 'cao'), tt = tayMem(x, 'thap')
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), c = the.cao, t = the.thap
          const TOP = DAY2 - 124 * 5.05 * 0.9, roi = muot((ta - 1.6) / (COC - 1.6)), Y = tron(-140, TOP - 40, roi * roi), g = this.nghieng(ta)
          // Tua ngoài của mỗi bạn: chống nạnh, đắc ý.
          const vui = khoang(ta, 6.0, 8.5, 0.25)
          tc(the, [-27, -34], lat(mc.raSan(c, [-44, -18]), mc.raSan(c, [-50, -68]), vui), { g0: tron(190, 168, vui), g1: tron(50, 270, vui), w: [27, 17], la: 7, cong: 0.55, k })
          tt(the, [27, -34], lat(mt.raSan(t, [44, -18]), mt.raSan(t, [50, -66]), vui), { g0: tron(-10, 12, vui), g1: tron(130, -90, vui), w: [22, 14], la: 6, cong: 0.55, k })
          // Thước ngang có mắt: tì trên đầu bạn cao, quay quanh chỗ tì.
          const gx1 = ta > 4.0 && ta < 5.2 ? [0.6, 0.9] : ta > 2.2 ? [0.9, 0.8] : [0, 1]
          let thuoc = hop(-190, -40, 450, 40, 14, '#e9b949', VIEN) + vach(Array.from({ length: 25 }, (_, i) => `M${-172 + i * 25} 40v${i % 4 ? -14 : -26}`).join(''), '#8a6420', 7) + [-1, 1].map((s) => cham(90 + s * 36, -12, 15, M.muc) + cham(f(85 + s * 36 + 4 * gx1[0]), f(-17 + 2 * gx1[1]), 5, M.trang)).join('') + (ta > 3.95 && ta < 5.2 ? cham(90, 16, 10, M.muc) : vach('M72 12Q90 26 108 12', M.muc, 8))
          let o = quanh(CAOX, Y, h, dat(thuoc, CAOX, Y, g))
          if (ta > COC) o += toe(CAOX, Y - 16, (ta - COC) / 0.35, { n: 7, r: 92, d: 46, w: 12, mau: '#f2b632', g0: -170, g1: -10 })
          // Mũi tên đỏ đo khoảng hở trên đầu bạn thấp.
          const hoa = nay((ta - 2.3) / 0.3), y0 = Y + 40 + (THAPX - CAOX) * Math.tan((g * PI) / 180) + 8, y1 = mt.raSan(t, [0, -126])[1] - 6, L = y1 - y0
          if (hoa > 0.02 && L > 22) o += `<g opacity="${f(kep(hoa) * h)}">${vach(`M${THAPX} ${f(y0 + 6)}V${f(y1 - 6)}M${THAPX - 24} ${f(y0 + 26)}L${THAPX} ${f(y0 + 4)}l24 22M${THAPX - 24} ${f(y1 - 26)}L${THAPX} ${f(y1 - 4)}l24 -22`, GIAY, 27) + vach(`M${THAPX} ${f(y0 + 6)}V${f(y1 - 6)}M${THAPX - 24} ${f(y0 + 26)}L${THAPX} ${f(y0 + 4)}l24 22M${THAPX - 24} ${f(y1 - 26)}L${THAPX} ${f(y1 - 4)}l24 -22`, M.son, 14)}</g>`
          // Dấu ">" to: bên cao lớn hơn bên thấp.
          const lon1 = nay((ta - 5.55) / 0.35)
          o += quanh(520, 170, lon1 * h * (1 + 0.05 * S(ta * 8)), vach('M462 92L588 170L462 248', GIAY, 70) + vach('M462 92L588 170L462 248', M.son, 48)) + toe(520, 170, (ta - 5.6) / 0.45, { n: 10, r: 128, d: 48, w: 13, mau: '#f2b632' })
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 动: bốn bạn làm tượng, một tua ngứa ngáy nhúc nhích ================= */
  const BON = [['a', 154, 'lam', 796], ['b', 394, 'luc', 904], ['c', 634, 'nghe', 796], ['d', 872, 'son', 904]]
  /** Giờ: đứng im từ IM[0] tới IM[1], ngứa, ba bạn liếc, ngã, cười. */
  const IM = [1.2, 3.3], LIEC = 4.45, NGA = 5.8, CUOI = 6.75
  /** Dáng tượng của mỗi bạn: hai tua [T, P], mỗi tua { E (toạ độ riêng), g0, g1, cong }. */
  const TUONG2 = {
    a: [{ E: [-31, -140], g0: 188, g1: 262, cong: 0.34 }, { E: [31, -140], g0: -8, g1: 278, cong: 0.34 }],
    b: [{ E: [-23, -18], g0: 196, g1: 10, cong: 0.66 }, { E: [8, -142], g0: -14, g1: 202, cong: 0.38 }],
    c: [{ E: [-30, -2], g0: 170, g1: 96, cong: 0.36 }, { E: [38, -122], g0: -2, g1: -68, cong: 0.34 }],
    d: [{ E: [-3, -138], g0: 194, g1: -8, cong: 0.23 }, { E: [3, -138], g0: -14, g1: 188, cong: 0.23 }],
  }
  Object.assign(CANH, {
    动: {
      lon: 4.2, dat: 904, D: 9.4,
      vai: Object.fromEntries(BON.map(([ten, X, mau, Y]) => [ten, { ai: 'muctinh', x: X, y: Y, lon: 0.89, them: [`aomau ${mau}`, ten === 'c' ? 'mieng -38:1.2 0.4 ngang 3.5 bi 4.6 rang 5.75 hato 6.75 cuoito 9.3 0' : `mieng -38:1.2 0.4 ngang ${CUOI - 0.3} cuoito 9.3 0`, ...(ten === 'c' ? ['mohoi 3.9 5.8'] : [])] }])),
      dien: ['3.6 c mat chat 2.2', '5.8 c mat xoay 0.95', `${CUOI} a mat vui 2.6`, `${CUOI} b mat vui 2.6`, `${CUOI} d mat vui 2.6`, `${CUOI + 0.05} c mat vui 2.5`],
      nga: (t) => muot((t - NGA - 0.25) / 0.45),
      sua(the, ta, vai) {
        const D = this.D
        for (const [k, [ten]] of BON.entries()) {
          const q = the[ten], m = vai[ten].m; giauTay(q)
          // Đứng im tuyệt đối: trả lại đúng phần thở, đung đưa chân mà bộ vẽ tự thêm, không chớp mắt.
          const tho = muot(ta / 0.7) * muot((D - ta) / 0.7)
          if (ta >= IM[0] && ta < (ten === 'c' ? IM[1] : NGA)) { q.q += S(ta * 1.9 + m.ph) * 0.011 * tho; q.nham = 0; q.chan = (i, c) => [c[0] - S(ta * 1.3 + i + m.ph) * 0.8 * tho, c[1]] } else nin(m, q, ta, D, 0)
          if (ten !== 'c') { const liec = khoang(ta, LIEC, CUOI - 0.1, 0.12), huong = k < 2 ? 1 : -1; q.gx = tron(q.gx, huong * 0.95, liec); q.gy = tron(q.gy, 0.1, liec) }
          const vui = khoang(ta, CUOI, 9.1, 0.2); q.dy -= 13 * Math.abs(S((ta - CUOI) * 6.5 + k * 1.1)) * vui; q.rot += 5 * S((ta - CUOI) * 6.5 + k * 1.7) * vui
        }
        const c = the.c, m = vai.c.m, ngua = khoang(ta, IM[1], NGA, 0.01), manh = kep((ta - IM[1]) / 2.2), n = this.nga(ta)
        c.gx = tron(c.gx, 0.85, khoang(ta, 3.35, 3.9, 0.1)); c.q += 0.02 * S(ta * 30) * ngua * manh; c.rot += 1.5 * S(ta * 19) * ngua * manh
        // Mất đà, lắc lư rồi rơi khỏi bệ.
        const lac = khoang(ta, NGA - 0.05, NGA + 0.4, 0.1); c.rot += 8 * S((ta - NGA) * 17) * lac
        const dung1 = muot((ta - 7.6) / 0.4); c.dy += 154 / m.s * n - 30 * S(kep((ta - NGA - 0.25) / 0.45) * PI); c.q += 0.24 * xung(ta, NGA + 0.66, NGA + 0.95); c.rot += 8 * khoang(ta, NGA + 0.6, CUOI, 0.15) * (1 - dung1)
      },
      dung(x) {
        const nen = phongHoc(x, { san: 930 }), be = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), D = this.D
        const tay = BON.map(([ten]) => [tayMem(x, ten), tayMem(x, ten)])
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D)
          viet(be, BON.map(([, X, , Y]) => quanh(X, 966, h, hop(X - 88, Y + 14, X + 88, 960, 6, '#a9a49a', VIEN) + hop(X - 104, Y - 6, X + 104, Y + 24, 8, '#c4bfb5', VIEN) + hop(X - 104, 950, X + 104, 968, 6, '#8f8a80'))).join(''))
          const manh = kep((ta - IM[1]) / 2.2), ngua = ta > IM[1] && ta < NGA, do1 = ngua ? (0.35 + 0.65 * manh) * (0.5 - 0.5 * C((ta - IM[1]) * (8 + 7 * manh))) : 0
          let o = ''
          for (const [i, [ten, X]] of BON.entries()) {
            const m = x.vai[ten].m, q = { ...the[ten], q: the[ten].q - S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }, dang = { [ten]: q }, loan = ten === 'c' ? khoang(ta, NGA - 0.05, NGA + 0.75, 0.1) : 0, vui = khoang(ta, CUOI, 9.1, 0.25)
            for (const [j, T] of TUONG2[ten].entries()) {
              const s = j ? 1 : -1; let E = m.raSan(q, T.E), g0 = T.g0, g1 = T.g1
              if (ten === 'c' && j === 1 && ngua) { const a = 6 + 30 * manh; E = [E[0] + a * 0.4 * S(ta * (19 + 9 * manh)), E[1] + a * S(ta * (23 + 8 * manh) + 1) * (S(ta * 4.5) > -0.5 ? 1 : 0.2)]; g1 += 34 * manh * S(ta * 27) }
              if (loan > 0) { E = lat(E, m.raSan(q, [s * (35 + 4 * S(ta * 21 + j * 2)), -112 + 26 * S(ta * 17 + j * PI)]), loan) }
              if (vui > 0) E = lat(E, m.raSan(q, [s * 30, -130 + 10 * S((ta - CUOI) * 13 + i + j * PI)]), vui)
              if (vui > 0) { g0 = tron(g0, s > 0 ? -62 : 242, vui); g1 = tron(g1, s > 0 ? -88 : 268, vui) }
              tay[i][j](dang, [s * 25, -40], lat(m.raSan(q, [s * 40, -22]), E, muot((ta - 0.3) / 0.6)), { g0, g1, w: [21, 13], la: 5, cong: tron(T.cong, 0.28, vui), k, mau: ten === 'c' && j === 1 ? doMau(do1) : 'var(--muc)' })
              if (ten === 'c' && j === 1 && do1 > 0.08) o += `<g opacity="${f(do1)}">${vach(`M${f(E[0] + 26)} ${f(E[1] - 26)}l20 -20M${f(E[0] + 34)} ${f(E[1] + 4)}l28 -2M${f(E[0] - 4)} ${f(E[1] - 34)}l-2 -28`, M.son, 12)}</g>`
            }
          }
          for (const [g0, g1] of [[165, 200], [-20, 15]]) o += toe(634, 926, (ta - NGA - 0.68) / 0.35, { n: 3, r: 104, d: 36, w: 14, mau: M.trang, g0, g1 })
          if (ta > CUOI) for (const [i, [a, b]] of [[274, 330], [514, 260], [752, 330], [70, 220], [950, 260]].entries()) o += DO_CANH.sao(a, b, 34 * xung((ta * 1.4 + i * 0.23) % 1, 0, 0.75) * h * khoang(ta, CUOI, 9.2, 0.2), '#f2b632')
          viet(tr, o)
        }
      },
    },
  })

  /* ================= MẺ 2 (giao-viec-16.md): 会 绍 ================= */
  {
    const tua = () => DO_CANH.tuaNuoc
    const VM = `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`

    /* ---------- 会: họp quanh bàn dài, người thuyết trình chỉ biểu đồ ---------- */
    const NGOI = [['a', 134, 'luc'], ['b', 284, 'nghe'], ['c', 434, 'lam'], ['d', 584, 'son']]
    const COT = [[330, 70, 120, M.lam, 0.75], [430, 110, 160, M.luc, 1.1], [530, 90, 140, M.nghe, 1.45], [630, 120, 180, M.son, 1.8]]
    const DAY = 400, BAN_Y = 806
    const caoCot = (i, t) => { const [, h0, h1, , t0] = COT[i]; let h = tron(h0, h1, nay((t - t0) / 0.35) * (t > t0 ? 1 : 0)); if (i === 3 && t > 4.75) h = tron(h1, 272, nay((t - 4.75) / 0.45)); return h }
    const HOP_MIENG = (s) => `mieng -40:1.15 ${s}`
    Object.assign(CANH, {
      会: {
        lon: 5, dat: 930, D: 9.2,
        vai: {
          muc: { ai: 'muctinh', x: 872, y: 940, lon: 0.7, them: ['aomau cam', HOP_MIENG('0.5 ha 0.8 ngang 1 ha 1.3 ngang 1.5 ha 1.9 cuoi 3.8 ha 4.1 cuoi 5 hato 5.5 cuoito 9.1 0'), 'maHong 6.2 9'] },
          ...Object.fromEntries(NGOI.map(([k, X, mau]) => [k, { ai: 'muctinh', x: X, y: 850, lon: 0.52, them: [`aomau ${mau}`, HOP_MIENG({ a: '0.5 ngang 4.75 tron 5.2 cuoito 9.1 0', b: '0.5 cuoi 4.4 meo 4.9 cuoi 5.1 cuoito 9.1 0', c: '0.5 ngang 4.4 cuoi 5.1 cuoito 9.1 0', d: '0.5 cuoi 2.9 ha 3.2 ngang 3.4 ha 3.7 cuoi 5.1 cuoito 9.1 0' }[k])] }])),
        },
        dien: ['4.7 a mat tron 0.5', '5.6 a mat vui 3.4', '5.5 b mat vui 3.5', '5.5 c mat vui 3.5', '4.0 d mat vui 0.9', '5.5 d mat vui 3.5', '5.7 muc mat vui 3.2'],
        /** Đầu thước chỉ lúc t: lần lượt đỉnh từng cột, rồi theo cột cuối vọt lên. */
        dauThuoc(t) { const P = (i) => [COT[i][0] + 16, DAY - caoCot(i, t) - 8]; if (t < 4) { let i = 0; while (i < 3 && t >= COT[i + 1][4] - 0.14) i++; const truoc = i ? P(i - 1) : [560, 430], u = muot((t - (i ? COT[i][4] - 0.14 : 0.55)) / 0.22); return lat(truoc, P(i), u) } return P(3) },
        sua(the, ta, vai) {
          const D = this.D, p = the.muc, m = vai.muc.m; nin(m, p, ta, D, 0); giauTay(p)
          const chiBang = khoang(ta, 0.45, 2.15, 0.2) + khoang(ta, 4.45, 5.3, 0.2)
          p.gx = tron(-0.5, -0.9, chiBang); p.gy = tron(0.05, -0.6, chiBang); p.rot += -3 * chiBang
          const noi = khoang(ta, 3.8, 4.2, 0.1); p.q -= 0.03 * noi; p.dy -= 4 * xung(ta, 3.8, 4.2)
          p.dy -= 10 * Math.abs(S((ta - 5.7) * 6)) * khoang(ta, 5.7, 7.4, 0.2)
          // Sau phần biểu đồ, hai tua của người trình bày đưa lên mừng.
          const mung = khoang(ta, 5.45, 9.4, 0.25); if (mung > 0.02) for (const [k, s] of [['T', -1], ['P', 1]]) p.tay[k] = phaTay(p.tay[k], { c: [s * 39, -82 + 7 * S(ta * 10 + s)], k: 0.8, dai: 52 }, mung)
          NGOI.forEach(([k, X], i) => {
            const q = the[k], mm = vai[k].m; nin(mm, q, ta, D, 0); giauTay(q); q.dat = 0
            // Mắt: lúc đầu nhìn bảng, sau nhìn người trình bày, cuối nhìn lại cột vọt lên.
            const bang = khoang(ta, 0.4, 2.1, 0.25) + khoang(ta, 4.7, 5.6, 0.2), benPhai = khoang(ta, 2.3, 4.6, 0.25)
            q.gx = tron(tron(q.gx, kep((480 - X) / 260, -0.9, 0.9), Math.min(1, bang)), 0.9, benPhai); q.gy = tron(tron(q.gy, -0.8, Math.min(1, bang)), -0.15, benPhai)
            const gat = { a: [2.15], b: [2.4, 3.95], c: [4.05], d: [4.0, 4.3] }[k].reduce((s, t0) => s + xung(ta, t0, t0 + 0.32), 0); q.q += 0.085 * gat; q.dy += 5 * gat
            if (k === 'a') { // ngủ gật rồi bị huých tỉnh
              const ngu = len(ta, 2.7, 0.7) * (1 - len(ta, 4.68, 0.12)); q.rot += -7 * ngu - 2 * S(ta * 3.1) * ngu; q.q += 0.05 * ngu + 0.015 * S(ta * 3.1) * ngu; q.gy = tron(q.gy, 0.3, ngu); q.gx *= 1 - ngu
              if (ta > 2.85 && ta < 4.7) q.mat = 'ngu'; q.dy -= 16 * xung(ta, 4.68, 5.05); q.dx += -5 * xung(ta, 4.66, 4.9)
            }
            if (k === 'b') { const huych = khoang(ta, 4.5, 4.85, 0.14); q.gx = tron(q.gx, -0.95, khoang(ta, 4.3, 5.0, 0.15)); q.rot += -8 * huych; if (huych > 0.02) q.tay.T = phaTay(q.tay.T, { c: [-60, -23], k: 0.3, dai: 58, tr: 1 }, huych) }
            if (k === 'c') { const ghi = khoang(ta, 2.55, 3.9, 0.2); q.gx = tron(q.gx, 0.3, ghi); q.gy = tron(q.gy, 0.9, ghi); q.rot += 5 * ghi }
            if (k === 'd') { const hoi = khoang(ta, 2.85, 3.95, 0.2); if (hoi > 0.02) q.tay.P = phaTay(q.tay.P, { c: [47, -88 + 4 * S(ta * 9)], k: 0.7, dai: 60 }, hoi); q.gx = tron(q.gx, 0.9, hoi); q.dy -= 6 * xung(ta, 2.85, 3.2) }
            // Vỗ tua trước ngực.
            const vo = khoang(ta, k === 'a' ? 5.35 : 5.2 + i * 0.05, 7.6, 0.18)
            if (vo > 0.02) { const h = Math.abs(S((ta - 5.2) * 9.5 + i * 0.5)); for (const [t, s] of [['T', -1], ['P', 1]]) q.tay[t] = phaTay(q.tay[t], { c: [s * (4 + 14 * h), -23], k: 1.15, dai: 42, tr: 1 }, vo); q.dy -= 3 * (1 - h) * vo }
          })
        },
        dung(x) {
          const nen = phongHoc(x, { san: 870 }), bang = x.el(x.sau, 'g'), ban = x.el(x.truoc, 'g'), but = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m
          const T = tua().tuaVai(x, 'muc'), Tc = tua().tuaVai(x, 'c'), mm = Object.fromEntries(NGOI.map(([k]) => [k, x.vai[k].m]))
          return (ta, the, { hien }) => {
            nen(hien); const h = kep(hien), p = the.muc
            // Bảng trắng và biểu đồ cột.
            let s = hop(150, 70, 770, 490, 16, '#8f9592') + hop(168, 88, 752, 472, 8, M.trang) + hop(230, 486, 690, 506, 7, '#6f7674') + vach(`M262 ${DAY}H716M262 ${DAY}V130`, '#8d7f63', 8) + vach('M192 130H236M192 160H224M192 190H244', '#c9c2b4', 10)
            COT.forEach(([X, , , mau], i) => { const c = caoCot(i, ta) * muot((ta - 0.15 - i * 0.07) / 0.35); if (c > 4) s += hop(X - 32, DAY - c, X + 32, DAY, 8, mau) })
            const mui = kep((ta - 4.85) / 0.55); if (mui > 0.02) { const d = 'M300 262L420 214L520 240L690 112', L = 120 + 108 + 214; s += `<path d="${d}" fill="none" stroke="${M.muc}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(L * mui * 1.02)} 999"/>`; if (mui > 0.96) s += vach('M646 112H694V158', M.muc, 14) }
            viet(bang, h < 0.02 ? '' : `<g transform="translate(460 280) scale(${so3(h)}) translate(-460 -280)">${s}</g>`)
            // Bàn dài che phía dưới bốn người ngồi.
            let b = hop(34, BAN_Y + 30, 670, 956, 10, GO_DAM) + vach(`M236 ${BAN_Y + 60}V936M448 ${BAN_Y + 60}V936`, KHUNG, 8) + hop(18, BAN_Y, 686, BAN_Y + 38, 12, GO, VM)
            const giayTo = (X) => hop(X - 34, BAN_Y + 4, X + 34, BAN_Y + 22, 4, M.trang) + vach(`M${X - 22} ${BAN_Y + 10}h40M${X - 22} ${BAN_Y + 17}h28`, '#b7b0a2', 4)
            b += giayTo(134) + giayTo(284) + giayTo(584) + giayTo(468)
            viet(ban, h < 0.02 ? '' : `<g transform="translate(0 ${f(260 * (1 - h))})">${b}</g>`)
            // Bút ghi trong tua của c.
            const ghi = khoang(ta, 2.45, 4.1, 0.22), mc = mm.c, gx = 503 + 7 * S(ta * 17) * khoang(ta, 2.75, 3.85, 0.15), gy = 778 + 2 * S(ta * 11)
            const on = Tc(the, ghi > 0.02 ? tua().TUA.ap(mc.raSan(the.c, [20, -32]), 5, [gx + 4, gy + 1], 35, { c: 0.5 }) : null, { w: [17, 11], k: h * ghi })
            viet(but, ghi > 0.6 && h > 0.02 ? vach(`M${f(gx + 9)} ${f(gy - 26)}L${f(gx - 11)} ${f(BAN_Y + 8)}`, GIAY, 26) + vach(`M${f(gx + 9)} ${f(gy - 26)}L${f(gx - 7)} ${f(BAN_Y - 1)}`, '#e6a83a', 15) + vach(`M${f(gx - 8)} ${f(BAN_Y + 2)}l-3 6`, M.muc, 10) + tua().deLen(on, 0.72) : '')
            // Thước chỉ trong tua của người trình bày.
            const th = khoang(ta, 0.45, 2.2, 0.2) + khoang(ta, 4.4, 5.35, 0.2), tay = [752, 612 + 6 * S(ta * 3)], A = m.raSan(p, [-27, -52])
            const o = T(the, th > 0.02 ? tua().TUA.quan(A, -125, tay, { r: 17, tu: 20, c: 0.5 }) : null, { w: [22, 10], k: h * Math.min(1, th) })
            let q = ''
            if (th > 0.55 && h > 0.02) { const [X, Y] = this.dauThuoc(ta), dx = X - tay[0], dy = Y - tay[1], L = Math.hypot(dx, dy) || 1, u = muot((th - 0.55) / 0.35), E1 = [tay[0] + dx * u, tay[1] + dy * u], g0 = [tay[0] - (dx / L) * 34, tay[1] - (dy / L) * 34], d = `M${f(g0[0])} ${f(g0[1])}L${f(E1[0])} ${f(E1[1])}`; q += vach(d, GIAY, 21) + vach(d, KHUNG, 11) + cham(f(E1[0]), f(E1[1]), 11, M.son, `stroke="${GIAY}" stroke-width="5"`) + tua().deLen(o, 0.74) }
            for (const [i, [X, , , , t0]] of COT.entries()) q += toe(X, DAY - caoCot(i, ta) - 14, (ta - t0 - 0.05) / 0.3, { n: 5, r: 14, d: 28, w: 7, g0: -170, g1: -10, mau: '#c98a1e' })
            q += toe(630, 130, (ta - 4.95) / 0.45, { n: 9, r: 40, d: 62, w: 12, mau: '#f2b632' })
            // Ngủ gật: ba chữ z. Huých tỉnh: tia nhỏ.
            for (let i = 0; i < 3; i++) { const u = (ta - 3.0 - i * 0.4) / 1.0; if (u > 0 && u < 1 && ta < 4.7) { const X = 100 + 46 * u + 8 * S(u * 7), Y = 600 - 120 * u, a = 11 + 11 * u; q += `<g opacity="${so3(Math.min(1, (1 - u) * 2.5))}">${vach(`M${f(X - a)} ${f(Y - a)}H${f(X + a)}L${f(X - a)} ${f(Y + a)}H${f(X + a)}`, '#5f6f6a', 9)}</g>` } }
            q += toe(196, 760, (ta - 4.66) / 0.3, { n: 6, r: 14, d: 34, w: 8, mau: '#d0703a' })
            // Câu hỏi của d, câu trả lời của người trình bày.
            q += bongThoai(652, 506, 618, 582, khoang(ta, 3.0, 4.15, 0.18) * h, vach('M-17-17C-17-38 19-39 19-17C19-3 1-3 1 13', M.muc, 13) + cham(1, 34, 8, M.muc), { rong: 122, cao: 112, t: ta })
            q += bongThoai(872, 462, 866, 556, khoang(ta, 3.8, 4.75, 0.18) * h, vach('M-28 0L-8 22L30-24', '#3f9050', 17), { rong: 132, cao: 112, t: ta })
            // Cả bàn vỗ tua: vạch bật ra mỗi nhịp.
            if (ta > 5.35 && ta < 7.55) for (const [i, [, X]] of NGOI.entries()) { const u = (((ta - 5.2) * 9.5 + i * 0.5) / PI) % 1; if (u < 0.5) q += toe(X, BAN_Y - 14, u * 2, { n: 2, r: 48, d: 20, w: 7, g0: -183, g1: 3, mau: '#d0703a' }) }
            viet(tr, h < 0.02 ? '' : q)
          }
        },
      },
    })

    /* ---------- 绍: mực mới đeo thẻ tên, đứng trước lớp tự giới thiệu ---------- */
    /** Mặt mực tí hon, tâm (0, 0), cao khoảng 26. */
    const matMuc = mien('M0-13C5-10 9-5 11-3L7-2C9 2 9 7 8 10L-8 10C-9 7-9 2-7-2L-11-3C-9-5-5-10 0-13Z', M.muc) + cham(-3.6, 1, 2, M.trang) + cham(3.6, 1, 2, M.trang) + vach('M-3 5.5Q0 8 3 5.5', M.trang, 1.5)
    DO_THEM.theten = () => [{ lop: 'truoc', thu: 0, goc: [0, -16], ve: vach('M-24-38L-9-27M24-38L9-27', '#8f2219', 1.8) + mien(DO_CANH.goc([[-16, -28, 3], [16, -28, 3], [16, -3, 3], [-16, -3, 3]]), M.trang, `stroke="${GIAY}" stroke-width="2"`) + vach('M-12-24.6H12', '#c96a2c', 3.2) + `<g transform="translate(0 -12) scale(.82)">${matMuc}</g>` }]
    const NGHE = [['a', 150, 'luc'], ['b', 650, 'nghe'], ['c', 884, 'lam']]
    const HINH = {
      mat: `<g transform="scale(6.2)">${matMuc}</g>`,
      bong: cham(0, 0, 70, M.son, VM) + vach('M-70 0Q0 26 70 0M0-70Q-30 0 0 70', M.trang, 11) + cham(-30, -34, 11, '#f7b9a8'),
      sach: mien('M0-42Q-40-70-92-54V50Q-44 36 0 62Q44 36 92 50V-54Q40-70 0-42Z', M.lam) + mien('M0-34Q-36-58-78-46V36Q-40 26 0 48Z', '#fffdf6', `stroke="#c9b99a" stroke-width="3"`) + mien('M0-34Q36-58 78-46V36Q40 26 0 48Z', '#fffdf6', `stroke="#c9b99a" stroke-width="3"`) + vach('M-60-24Q-40-30-18-20M-60-2Q-40-8-18 2M18-20Q40-30 60-24M18 2Q40-8 60-2', '#b7b0a2', 7),
    }
    const VAO = 0.45, TOI = 1.6
    Object.assign(CANH, {
      绍: {
        lon: 4.6, dat: 880, D: 8.8,
        vai: {
          muc: { ai: 'muctinh', x: 400, y: 880, them: ['aomau cam', 'theten', 'mieng -41:1.05 0.3 ngang 1.3 meo 1.9 ha 2.15 hato 2.4 ngang 2.6 cuoi 2.9 ha 3.15 hato 3.4 ngang 3.6 cuoi 3.9 ha 4.15 hato 4.4 cuoi 5.3 cuoito 8.7 0', 'maHong 1.1 8.7'] },
          ...Object.fromEntries(NGHE.map(([k, X, mau]) => [k, { ai: 'muctinh', x: X, y: 1048, lon: 0.5, rieng: 1, them: [`aomau ${mau}`] }])),
        },
        dien: ['6.0 muc mat vui 2.8', '5.5 a mat vui 3.2', '5.6 b mat vui 3.1', '5.7 c mat vui 3'],
        sua(the, ta, vai) {
          const D = this.D, p = the.muc, m = vai.muc.m; nin(m, p, ta, D, 0); giauTay(p)
          // Đi vào từ bên trái, từng bước nhún.
          const u = kep((ta - VAO) / (TOI - VAO)), di = khoang(ta, VAO, TOI, 0.12); m.x = tron(258, 400, muot(u))
          p.dy -= 7 * Math.abs(S((ta - VAO) * 11)) * di; p.rot += 4 * S((ta - VAO) * 11) * di
          if (di > 0.01) p.chan = (i, [x, y]) => [x + 5 * S(ta * 13 + i * 2.1) * di, y - 5 * Math.max(0, S(ta * 13 + i * 2.1)) * di]
          // Ngượng: nhìn xuống, co người một chút.
          const nguong = khoang(ta, 1.3, 1.95, 0.2); p.gy = tron(p.gy, 0.8, nguong); p.gx = tron(p.gx, -0.5, nguong); p.q += 0.05 * nguong; p.rot += -5 * nguong
          // Tua áp lên ngực.
          const ap = khoang(ta, 1.75, 4.75, 0.22), nhip = [1.95, 2.85, 3.85].reduce((a, t0) => a + xung(ta, t0, t0 + 0.3), 0)
          if (ap > 0.02) p.tay.P = phaTay(p.tay.P, { c: [15 - 3 * nhip, -20], k: 1.45, dai: 56, tr: 1 }, ap)
          p.tay.T = phaTay(p.tay.T, { c: [-36, -15], k: 0.8, dai: 44 }, 1 - khoang(ta, 5.5, 9.4, 0.25))
          p.q -= 0.02 * nhip
          // Cúi chào.
          const cui = khoang(ta, 4.85, 5.55, 0.25); p.q += 0.17 * cui; p.dy += 2 * cui; if (ta > 4.95 && ta < 5.55) p.mat = 'ngu'
          // Cười tươi, vẫy hai tua.
          const mung = khoang(ta, 5.65, 9.4, 0.25); if (mung > 0.02) { for (const [k, s] of [['T', -1], ['P', 1]]) p.tay[k] = phaTay(p.tay[k], { c: [s * 49, -72 + 6 * S(ta * 9 + s)], k: 0.8, dai: 52 }, mung); p.dy -= 6 * Math.abs(S((ta - 5.65) * 6)) * khoang(ta, 5.7, 7.3, 0.2) }
          NGHE.forEach(([k, X], i) => {
            const q = the[k]; q.hien = nay((ta - 0.12 - i * 0.12) / 0.4) * muot((D - 0.05 - ta) / 0.3); nin(vai[k].m, q, ta, D, 0); q.dat = 0; giauTay(q)
            const huong = kep((m.x - X) / 320, -1, 1); q.gx = huong * 0.9; q.gy = -0.85; q.rot = huong * 5
            const gat = xung(ta, 3.2 + i * 0.6, 3.5 + i * 0.6); q.dy += 4 * gat
            const vo = khoang(ta, 5.4 + i * 0.07, 8.4, 0.18); if (vo > 0.02) { const h = Math.abs(S((ta - 5.4) * 9.5 + i * 0.8)); for (const [t, s] of [['T', -1], ['P', 1]]) q.tay[t] = phaTay(q.tay[t], { c: [s * (4 + 16 * h), -27], k: 1.3, dai: 50, tr: 1 }, vo); q.dy -= 5 * (1 - h) * vo }
          })
        },
        dung(x) {
          const nen = phongHoc(x, { san: 840, bang: [56, 92, 610, 430] }), tr = x.el(x.truoc, 'g'), bong = x.el(x.truoc, 'g'), m = x.vai.muc.m
          return (ta, the, { hien }) => {
            nen(hien); const h = kep(hien), p = the.muc
            // Bong bóng: mặt mình, quả bóng, quyển sách, mỗi hình nảy ra một lần.
            let o = ''
            const k = khoang(ta, 1.9, 4.85, 0.22), mieng = m.raSan(p, [0, -44])
            if (k > 0.02) { const [ten, t0] = ta < 2.85 ? ['mat', 1.95] : ta < 3.85 ? ['bong', 2.85] : ['sach', 3.85]; o += bongThoai(792, 300, mieng[0] + 200, mieng[1] - 56, k * h, `<g transform="scale(${so3(0.45 + 0.55 * nay((ta - t0) / 0.3))})">${HINH[ten]}</g>`, { rong: 290, cao: 250, t: ta }) }
            viet(bong, o)
            // Cả lớp vỗ tua, giấy màu bay.
            let s = ''
            if (ta > 5.45) { const mau = [M.son, M.nghe, M.lam, M.luc, '#e2739c']; for (let i = 0; i < 30; i++) { const u = (ta - 5.45 - (i % 10) * 0.07) / (1.7 + (i % 4) * 0.25); if (u <= 0 || u >= 1) continue; const mo = kep((1 - u) * 4); const X = 40 + ((i * 137) % 944) + 30 * S(u * 9 + i), Y = -30 + u * (560 + (i % 5) * 14), g = (ta * 260 + i * 47) % 360; s += `<g opacity="${so3(mo)}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(1 ${so3(0.35 + 0.65 * Math.abs(S(ta * 7 + i)))})"><rect x="-11" y="-7" width="22" height="14" rx="3" fill="${mau[i % 5]}"/></g>` } }
            s += toe(400, 420, (ta - 5.7) / 0.45, { n: 9, r: 30, d: 60, w: 11, g0: -175, g1: -5, mau: '#f2b632' })
            viet(tr, h < 0.02 ? '' : `<g opacity="${so3(h)}">${s}</g>`)
          }
        },
      },
    })
  }
}
