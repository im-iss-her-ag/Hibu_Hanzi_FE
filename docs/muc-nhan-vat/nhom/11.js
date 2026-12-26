/* 11. DỤNG CỤ, MÁY MÓC, ĐỒ CHƠI: nhân vật, đồ vật và cảnh của nhóm.
   Cho nhóm khác:
     DO_THEM.caikeo        them: ['caikeo P 1.6 4.2 60']: kéo trong tay phải, cắt lách tách từ giây 1.6 tới 4.2, mũi chếch ra ngoài 60 độ (0 là chĩa lên trời, 90 là chĩa ngang).
                           Số thứ năm là cỡ, bỏ trống là 0.56.
     DO_CANH.vaido({…})    chuỗi SVG mảnh vải, tâm ở 0,0. cat 0…1: nhát cắt chạy từ mép dưới lên mép trên theo đường x = 0. tach 0…1: hai mảnh rời nhau.
                           mau, dam: màu vải và màu nếp gấp. rong, cao: cỡ. t: giờ, cho mép vải bay nhẹ. rieng: 1 thì trả về [mảnh trái, mảnh phải].
     DO_CANH.moKeo(t, tu, den)   độ mở của kéo (0…1) theo giờ.     DO_CANH.hinhKeo(mở, { mau })   chuỗi SVG cái kéo: chốt ở 0,0, mũi ở 0,-72, chuôi ở 0,62. */
{
  const { goc, theo, sao, tho } = DO_CANH, THEP = '#b4bfc1', THEP_DAM = '#8d999c', THEP_SANG = '#d5dcdc', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#d3a468', DO_DAM = '#a93327', NUOC = '#6fa8c9', NUOC_NHAT = '#a9cfe0', NGHE_DAM = '#c98a22'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r)
  /** Rung tắt dần từ giây a. */
  const rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  /** Đặt vật sao cho điểm q (toạ độ riêng) nằm đúng [X, Y] trên sân, cả vật nghiêng g độ. */
  const neo = (m, p, q, [X, Y], g) => { if (g !== undefined) { p.rot = g; p.nhinRot = 0 } const [a, b] = m.raSan(p, q); p.dx += (X - a) / m.s; p.dy += (Y - b) / m.s }
  /** Đưa bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Giữ chân trên đất khi thân nhô lên h đơn vị (kiễng). */
  const kieng = (p, h) => { p.dy -= h; p.chan = (i, c) => [c[0] * (1 - h * 0.012), c[1] + h] }
  /** Dời cặp mắt của một vật: [[x, y], [x, y]]. */
  const doiMat = (m, [A, B], to = m.m.to) => m.mat.forEach((e, i) => { const [x, y] = i ? B : A; e.parentNode.setAttribute('transform', `translate(${f(x)} ${f(y)}) scale(${to})`) })
  /** Thân đổi hình theo giờ: chỉ ghi khi khác. */
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  const quay = ([x, y], g, [p, q] = [0, 0]) => { const a = (g * PI) / 180, c = C(a), s = S(a), u = x - p, v = y - q; return [p + u * c - v * s, q + u * s + v * c] }

  /** Cánh tay vẽ ở lớp trên cùng, đè lên vật mà mực đang ôm. Trong sua() thì giấu tay thật bằng giauTay. Gọi hàm trả về mỗi khung hình: ve(the, [X, Y], u, độ võng), u là mức đưa tay ra từ 0 tới 1. */
  const giauTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -36], k: 0.1, dai: 1, nghi: false } }
  const tayTren = (x, ten, t) => {
    const g = x.el(x.truoc, 'g'), v = x.el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = x.el(g, 'path', { fill: 'var(--muc)' }), m = x.vai[ten].m, s = phia(t), w = rongTay(5, 3.6, 2.4)
    return (the, P, u, [cx, cy] = [s * 8, 10]) => { const p = the[ten], q = m.vaoRieng(p, P), a = [s * 20, -39], c = [tron(s * 40, q[0], u), tron(-14, q[1], u)], b = [(a[0] + c[0]) / 2 + cx, (a[1] + c[1]) / 2 + cy]; d.setAttribute('d', khucTua(a, b, c, w)); v.setAttribute('d', khucTua(a, b, c, w, 0.3, 1)); g.setAttribute('transform', `matrix(${m.maTran(p).map((k) => k.toFixed(3)).join(' ')})`) }
  }

  /* ================= Kéo và mảnh vải ================= */
  /** Một nửa cái kéo, chốt ở 0,0: lưỡi chếch bên phải, khuyên tay bên trái. */
  const nuaKeo = (mau, thep) => mien('M-5.500 6C-6-20-5-50-1.500-73Q0-75 1.500-72C6-54 9-26 8 4Z', thep)
    + `<path fill-rule="evenodd" fill="${mau}" d="M-6.500-5C-3-9 6-8 7.500-1C6 8 0 16-1.500 24C2 30 3 37 1.500 45C-1 56-9 63.500-18 63C-29 62-36 53-35 41C-34 30-26 22.500-16 22.500C-13 14-10 4-6.500-5ZM-17 32C-24 32-27.500 37-27 43.500C-26.500 50-22 54.500-17 54.500C-11 54.500-7 49-7 43C-7 37-11 32-17 32Z"/>`
  const GOC_KEO = 21, hinhKeo = (mo = 0, { mau = M.cham } = {}) => `<g transform="scale(-1 1) rotate(${f(mo * GOC_KEO)})">${nuaKeo(mau, THEP_DAM)}</g><g transform="rotate(${f(mo * GOC_KEO)})">${nuaKeo(mau, THEP)}</g>` + cham(0, 0, 3, M.trang)
  /** Lách tách đều: mở ra từ từ, khép lại gọn. */
  const NHIP_KEO = 0.5, moKeo = (t, tu, den) => { const u = (t - tu) / NHIP_KEO; if (u < 0 || t > den) return 0.12; const k = u % 1; return 0.12 + 0.88 * (k < 0.55 ? muot(k / 0.55) : 1 - muot((k - 0.55) / 0.35)) }
  const vaido = ({ rong = 76, cao = 84, cat = 0, tach = 0, t = 0, mau = M.son, dam = DO_DAM, rieng } = {}) => {
    const W = rong / 2, H = cao / 2, y = tron(H, -H, kep(cat)), g = 9 * kep(cat) * (1 - kep(tach)), l = (i) => S(t * 2 + i) * 1.1
    const manh = [-1, 1].map((s) => {
      const d = `M${f(s * W)} ${-H}L0 ${-H}L0 ${f(y)}Q${f(s * g * 0.25)} ${f(tron(y, H, 0.6))} ${f(s * g)} ${f(H + l(s))}Q${f(s * W * 0.3)} ${f(H + 2.5 + l(1))} ${f(s * W * 0.6)} ${f(H + l(2))}T${f(s * (W + 1 + l(3)))} ${f(H - 1 + l(4))}Q${f(s * (W - 1.5))} 0 ${f(s * W)} ${-H}Z`
      return `<g transform="translate(${f(s * 15 * tach)} ${f(4 * tach)}) rotate(${f(s * 7 * tach)} ${f(s * W * 0.6)} ${-H})">` + mien(d, mau, `stroke="${mau}" stroke-width="1.200" stroke-linejoin="round"`) + vach(`M${f(s * W * 0.72)} ${f(-H + 6)}Q${f(s * W * 0.66)} 0 ${f(s * W * 0.74)} ${f(H - 12)}M${f(s * W * 0.36)} ${f(-H + 5)}Q${f(s * W * 0.42)} ${f(-H * 0.4)} ${f(s * W * 0.37)} ${f(H * 0.1)}`, dam, 2.4) + '</g>'
    })
    return rieng ? manh : manh.join('')
  }
  Object.assign(DO_CANH, { hinhKeo, moKeo, vaido })
  Object.assign(DO_THEM, {
    caikeo: (k, tay = 'P', tu = 1.6, den = 4.2, g = 55, co = 0.56) => [{ lop: 'cam', thu: 3, tay, vien: 1, ve: '<g></g>', song: (e, t) => { const m = moKeo(t, +tu, +den), s = tay === 'P' ? 1 : -1; e.innerHTML = `<g transform="rotate(${f(s * g)}) translate(0 ${f(-44 * co)}) scale(${co})">${hinhKeo(m)}</g>` } }],
  })
  Object.assign(NHAN_VAT, {
    keocat: vat('Cái kéo', 74, 138, outline([[0, -138, 0.3], [8, -105], [9, -66], [8, -50], [17, -41], [31, -34], [36, -18], [28, -3], [14, -1], [3, -12], [0, -18, 0.4], [-3, -12], [-14, -1], [-28, -3], [-36, -18], [-31, -34], [-17, -41], [-8, -50], [-9, -66], [-8, -105]]), { x: 17, y: -20, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -63], vien: 1, ve: `<g transform="translate(0 -63)">${hinhKeo(0.12)}</g>`, song: (e, t) => { e.innerHTML = `<g transform="translate(0 -63)">${hinhKeo(DO_CANH.keoMo(t))}</g>` } },
    ], { mau: { mau: M.cham }, mauMat: M.muc }),
  })
  /** Độ mở của nhân vật kéo trong cảnh 剪: hai cái chào, bốn nhát cắt, rồi hai cái mừng. */
  const CAT0 = 1.95, CAT_N = 4, CAT_D = 0.52
  DO_CANH.keoMo = (t) => { let m = 0.12; for (const [a, d, n] of [[0.95, 0.34, 2], [CAT0, CAT_D, CAT_N], [5.75, 0.3, 3]]) { const u = (t - a) / d; if (u > 0 && u < n) { const k = u % 1; m = 0.12 + 0.88 * (k < 0.45 ? muot(k / 0.45) : 1 - muot((k - 0.45) / 0.4)) } } return m }
  Object.assign(CANH, {
    剪: {
      lon: 4.4, dat: 890, D: 8.4, vai: { muc: { x: 268 }, keo: { ai: 'keocat', x: 612, y: 884, lon: 0.72 } }, net: { muc: [0, 1, 2, 3, 4, 5, 6], keo: [7, 8, 9, 10] },
      dien: ['1 muc nhin keo', '1.2 keo nhin ta', '1.9 keo nhin len', '1.95 muc nhin len', '4.35 muc mat tron 0.8', '4.5 muc nhin len', '5.05 keo nhin muc', '5.2 muc chop', '5.6 muc nhin len', '5.75 keo mat vui 1.2', '6.1 muc nhin ta', '6.2 muc mat vui 1.2', '7.2 keo nhin ta'],
      // Nhát cắt đã chạy tới đâu (0…1): kéo khép tới đâu thì nhích lên tới đó.
      cat: (t) => { let c = 0; for (let i = 0; i < CAT_N; i++) c += muot((t - CAT0 - i * CAT_D - CAT_D * 0.45) / (CAT_D * 0.4)); return c / CAT_N },
      sua(the, ta, vai) {
        const k = the.keo, p = the.muc, c = this.cat(ta), vao = len(ta, 1.65, 0.3), xuong = muot((ta - 4.35) / 0.5), y = tron(0, -20, vao) + tron(0, -318, c); k.dy += (y * (1 - xuong)) / vai.keo.m.s; k.dat = 1 - kep(-y / 200) * (1 - xuong)
        k.q += 0.1 * rung(ta, 4.85, 18, 7); kieng(p, 9 * c * (1 - xuong))
        const Q = vai.keo.m.raSan(k, quay([-27, -26], DO_CANH.keoMo(ta) * GOC_KEO, [0, -63])); tayToi(vai, the, 'muc', 'P', Q, nay((ta - 1.05) / 0.35) * (1 - muot((ta - 4.9) / 0.35)), { k: 0.5 })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), day = x.el(g, 'g'), vai = x.el(g, 'g'), dau = x.el(x.truoc, 'g'), L = 4.4, kx = 612, ky = 112, W = 88, H = 74, kep2 = [-1, 1]
        day.innerHTML = vach('M-20 96Q612 118 1044 92', M.nau, 8)
        const ghim = kep2.map((s) => { const e = x.el(x.sau, 'g'); e.innerHTML = hop(-13, -34, 13, 34, 6, M.nghe) + vach('M0 0V30', NGHE_DAM, 5); return e })
        // Mảnh trái rơi trùm lên đầu mực thành khăn: 10 điểm, từ hình chữ nhật tới hình khăn (toạ độ riêng của mực).
        const N0 = [[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.75, 1], [0.5, 1], [0.25, 1], [0, 1], [0, 0.5]], KHAN = [[-24, -110], [0, -131], [24, -110], [40, -86], [44, -58], [26, -73], [0, -79], [-26, -73], [-46, -56], [-40, -86]]
        return (ta, the, { hien }) => {
          const m = x.vai.muc.m, c = this.cat(ta), h = kep(hien), roi = kep((ta - 4.3) / 0.62), mX = x.vai.keo.m, thu = 1 - muot((ta - 7.7) / 0.4)
          day.style.opacity = h; ghim.forEach((e, i) => e.setAttribute('transform', `translate(${612 + kep2[i] * (W / 2 - 7) * L} ${104 + 5}) rotate(${kep2[i] * 4}) scale(${f(h * 100) / 100})`))
          doiThan(mX, ta > 0.62 && ta < 7.8 ? '' : mX.D); doiMat(mX, [quay([-17, -20], DO_CANH.keoMo(ta) * GOC_KEO, [0, -63]), quay([17, -20], -DO_CANH.keoMo(ta) * GOC_KEO, [0, -63])])
          const [T, P] = vaido({ rong: W, cao: H, cat: c, t: ta, rieng: 1 }), O = `translate(${kx} ${ky + (H / 2) * L}) scale(${L}) translate(0 ${-H / 2}) scale(1 ${f(h * 1000) / 1000}) translate(0 ${H / 2})`
          // Mảnh phải chao một cái rồi nằm xuống đất
          const r = kep((ta - 4.3) / 0.8), y = r * r, nam = muot((r - 0.8) / 0.2) * 0.62, X = 118 * muot(r) + 40 * S(r * PI)
          vai.innerHTML = roi <= 0 ? `<g transform="${O}">${T}${P}</g>` : `<g opacity="${f(thu * 10) / 10}" transform="translate(${f(X)} ${f(y * 470 + nam * 30)}) rotate(${f(S(r * PI * 2) * 9 + nam * 6)} 720 300) translate(${kx} ${ky + H * L}) scale(1 ${f((1 - nam) * 100) / 100}) translate(${-kx} ${-ky - H * L})"><g transform="${O}">${P}</g></g>`
          dau.style.display = roi > 0 ? '' : 'none'; if (roi <= 0) return
          const u = muot((roi - 0.35) / 0.65), z = roi * roi * (3 - 2 * roi), q = tho(m, the.muc, ta, 8.4), nayK = 1 + 0.05 * rung(ta, 4.92, 20, 6)
          const D = outline(KHAN.map(([a, b], i) => { const [A, B] = m.raSan(q, [a, b * nayK]), [i0, j0] = N0[i], X0 = kx - (W / 2) * L * (1 - i0) - 150 * z, Y0 = ky + H * L * j0 + 190 * z; return [tron(X0, A, u), tron(Y0, B, u), tron(0.12, 1, u)] }))
          const net = [[-30, -96, -36, -72], [30, -97, 35, -74], [-6, -122, 6, -121]].map(([a, b, c, d]) => { const A = m.raSan(q, [a, b]), B = m.raSan(q, [c, d]); return `M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}` }).join('')
          dau.style.opacity = f(thu * 10) / 10; dau.innerHTML = mien(D, M.son, vienGiay(9)) + (u > 0.9 ? vach(net, DO_DAM, 8) : '')
        }
      },
    },
  })

  /* ================= 机, 器: bốn cái máy cùng chạy ================= */
  const CHAY = { giat: [1.15, 5.9], tinh: [1.45, 6.3], xay: [1.75, 5.2], in: [2.1, 5.4] }
  /** Góc quay của lồng giặt: tăng tốc, quay đều, chậm dần rồi dừng. */
  const gocGiat = (t) => { const [a, b] = CHAY.giat, u = kep((t - a) / (b - a)); return 1440 * (u < 0.15 ? (u * u) / 0.3 : u > 0.8 ? 0.725 + (u - 0.8) - ((u - 0.8) ** 2) / 0.4 : u - 0.075) / 0.825 }
  Object.assign(NHAN_VAT, {
    maygiat: vat('Máy giặt', 104, 120, goc([[-52, -120, 9], [52, -120, 9], [52, 0, 6], [-52, 0, 6]]), { giua: 8, x: 13, y: -104, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -90], ve: vach('M-51-89H51', '#ddd3bd', 3) + hop(-45, -112, -20, -97, 3, M.lam) + cham(40, -104.5, 6.5, M.nghe) },
      { lop: 'than', thu: 1, goc: [0, -45], ve: cham(0, -45, 37, M.bac) + cham(0, -45, 29, '#4f7fa3') },
      { lop: 'than', thu: 2, goc: [0, -45], dong: (t) => `rotate(${f(gocGiat(t))} 0 -45)`, ve: mien(outline([[-4, -67], [12, -68], [22, -56], [18, -45], [6, -49], [-3, -55]]), M.nghe) + mien(outline([[8, -36], [19, -34], [15, -22], [2, -20], [-5, -28]]), M.trang) + mien(outline([[-24, -52], [-14, -55], [-9, -44], [-13, -30], [-23, -36]]), M.hong) },
      { lop: 'than', thu: 2, goc: [0, -45], ve: vach('M-20-55A24 24 0 0 1-7-67', '#dcebf0', 4) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
    maytinh: vat('Máy tính', 134, 118, goc([[-67, -118, 8], [67, -118, 8], [67, -28, 8], [12, -28, 1], [14, -8, 1], [36, -7, 4], [36, 0, 3], [-36, 0, 3], [-36, -7, 4], [-14, -8, 1], [-12, -28, 1], [-67, -28, 8]]), { x: 16, y: -85, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -73], ve: hop(-60, -111, 60, -36, 4, '#26343f') },
      { lop: 'than', thu: 1, goc: [0, -73], sang: (t) => { const [a, b] = CHAY.tinh; return t < a ? 0 : t < a + 0.12 ? 0.6 : t < a + 0.2 ? 0.2 : len(b + 0.4 - t, 0, 0.25) }, ve: hop(-60, -111, 60, -36, 4, '#4f86ad') },
      { lop: 'than', thu: 1, goc: [0, -50], ve: vach('M0 0', M.trang, 4.2), song: (g, t) => { const u = khoang(t, CHAY.tinh[0], CHAY.tinh[1] + 0.3, 0.1) ? kep((t - CHAY.tinh[0] - 0.35) / 3.4) * 3 : 0; let d = ''; for (const [i, y, w] of [[0, -65, 74], [1, -55, 92], [2, -45, 52]]) { const k = kep(u - i); if (k > 0.02) d += `M-46 ${y}h${f(w * k)}` } g.style.display = d ? '' : 'none'; g.firstChild.setAttribute('d', d) } },
      { lop: 'than', thu: 2, goc: [0, -4], ve: vach('M-28-3.500H28', '#57524a', 2.4) },
    ], { mau: { mau: '#3d3a36' } }),
    mayin: vat('Máy in', 124, 84, goc([[-46, -84, 6], [46, -84, 6], [50, -68, 3], [62, -62, 7], [62, 0, 6], [-62, 0, 6], [-62, -62, 7], [-50, -68, 3]]), { x: 15, y: -47, to: 1.55 }, () => [
      { lop: 'sau', thu: 1, goc: [0, -80], ve: mien('M-33-70L-35-112L33-113L33-70Z', M.trang) + mien('M-35-112L33-113L33-107L-35-106Z', '#ece2cc') },
      { lop: 'than', thu: 0, goc: [0, -66], ve: vach('M-49-67H49', '#2d655e', 3) + cham(50, -52, 3.6, M.nghe) },
      { lop: 'than', thu: 1, goc: [0, -22], ve: hop(-42, -27, 42, -16, 5, '#1f4a45') },
      // Tờ giấy chui dần ra từ khe theo từng nấc, trên giấy là hình con mực.
      { lop: 'than', thu: 2, goc: [0, -20], ve: '', song: (g, t) => { const [a, b] = CHAY.in, nac = 7, u = kep((t - a) / (b - a - 1)) * nac, l = 7 + (39 * (Math.floor(u) + muot((u % 1) * 1.8))) / nac; g.innerHTML = `<clipPath id="cpGiayIn"><path d="M-60-21H60V80H-60Z"/></clipPath><g clip-path="url(#cpGiayIn)"><g transform="translate(0 ${f(-21 + l)})">${mien('M-34-58H34L33.500 0L-34 0.600Z', M.trang, `stroke="${GIAY}" stroke-width="2.400" paint-order="stroke"`)}<g transform="translate(0 -5) scale(.37)" fill="${M.son}"><path d="${mantle({ seed: 7 })}"/>${[-14, -5, 5, 14].map((x) => vach(`M${x}-28L${x * 1.2}-5`, M.son, 9)).join('')}</g>${cham(-4.300, -24.500, 1.7, M.trang)}${cham(4.300, -24.500, 1.7, M.trang)}</g></g>` } },
    ], { mau: { mau: M.ngoc } }),
    mayxay: vat('Máy xay sinh tố', 84, 126, goc([[-14, -126, 4], [14, -126, 4], [15, -119, 1], [31, -118, 4], [31, -110, 2], [25, -44, 2], [36, -40, 7], [42, 0, 6], [-42, 0, 6], [-36, -40, 7], [-25, -44, 2], [-31, -110, 2], [-31, -118, 4], [-15, -119, 1]]), { x: 13, y: -23, to: 1.5 }, () => [
      { lop: 'sau', thu: 1, goc: [28, -80], ve: vach('M27-101H41Q47-101 46-94L43-68Q42-62 36-62H26', NUOC_NHAT, 6.5) },
      { lop: 'than', thu: 0, goc: [0, -44], ve: mien('M-31-111H31L25-43H-25Z', '#c4dde4') },
      { lop: 'than', thu: 1, goc: [0, -44], ve: '', song: (g, t) => {
        // Trái cây còn nguyên miếng, rồi xoáy tít thành sinh tố.
        const [a, b] = CHAY.xay, k = khoang(t, a, b, 0.45), tan = len(t, a + 0.1, 0.7), h = -88 - 3 * k * S(t * 17), hut = 11 * k, xe = (y) => 25 + ((-43 - y) / 68) * 6, w = xe(h), CAM = '#e8924a', q = t * 9
        const mat = `M${f(-w)} ${f(h - 5 * k)}Q${f(-w * 0.4)} ${f(h + hut * 0.5)} ${f(2 + 2 * k * S(t * 11))} ${f(h + hut)}Q${f(w * 0.45)} ${f(h + hut * 0.5)} ${f(w)} ${f(h - 5 * k)}L25-43H-25Z`
        const mieng = tan < 1 ? [[-13, -54, M.son], [9, -52, '#f3c969'], [-2, -66, '#f3c969'], [14, -68, M.son], [-15, -72, '#f8edd6'], [4, -80, M.son]].map(([x, y, m], i) => `<g opacity="${f((1 - tan) * 10) / 10}">` + cham(f(x * C(tan * 3) + S(q + i) * 5 * k), f(y + S(q * 1.2 + i) * 5 * k), 7.6, m) + '</g>').join('') : ''
        const xoay = k > 0.05 ? [-78, -67, -56].map((y, i) => { const v = xe(y) - 6, o = S(q + i * 1.4) * v * 0.3; return vach(`M${f(-v * 0.8 + o)} ${y}Q${f(o)} ${y + 8} ${f(v * 0.8 + o)} ${y - 1}`, '#f7c58d', 3.4, `opacity="${f(k * 10) / 10}"`) }).join('') : ''
        g.innerHTML = `<g opacity="${f((0.25 + 0.75 * tan) * 100) / 100}">${mien(mat, CAM)}</g>` + xoay + mieng } },
      { lop: 'than', thu: 2, goc: [0, -110], ve: vach('M-21-98L-18.500-66', '#eaf4f6', 4.2) + mien(goc([[-14, -126, 4], [14, -126, 4], [15, -119, 1], [33, -118.500, 3], [32.500, -108, 3], [-32.500, -108, 3], [-33, -118.500, 3], [-15, -119, 1]]), '#3d3a36') },
      { lop: 'than', thu: 2, goc: [0, -8], ve: vach('M-22-7H22', DO_DAM, 3.6) },
    ], { mau: { mau: M.son } }),
  })
  Object.assign(CANH, {
    机: {
      lon: 3.05, dat: 912, vai: { maytinh: { x: 296, y: 474 }, mayin: { x: 738, y: 474 }, maygiat: { x: 296 }, mayxay: { x: 738 } },
      dien: ['1.1 maygiat nhin ta', '1.45 maytinh nhun 0.8', '1.75 mayxay mat tron 0.7', '2.1 mayin nhun 0.8', '2.9 maytinh nhin xuong', '3 mayin nhin xuong', '3.2 maygiat nhin phai', '3.3 mayxay nhin trai', '4.4 maygiat nhin ta', '4.5 mayxay nhin ta', '4.7 maytinh nhin ta', '5.5 mayin nhin ta', '5.6 mayin mat vui 1.3', '5.95 maygiat mat vui 1.1', '5.5 mayxay mat vui 1.1', '5.8 maytinh mat vui 1.1', '6 maygiat nhun 0.8', '5.5 mayin nhay 1 9'],
      sua(the, ta) { const g = khoang(ta, ...CHAY.giat, 0.5), x = khoang(ta, ...CHAY.xay, 0.25); the.maygiat.rot += S(ta * 25) * 0.55 * g; the.maygiat.q += S(ta * 12.5) * 0.007 * g; the.mayxay.dx += S(ta * 41) * 0.55 * x },
      dung(x) { const g = x.el(x.sau, 'g'); g.innerHTML = hop(82, 60, 104, 914, 5, GO_DAM) + hop(920, 60, 942, 914, 5, GO_DAM) + hop(60, 472, 964, 502, 7, GO) + hop(60, 912, 964, 942, 7, GO); return (ta, the, { hien }) => { g.style.opacity = kep(hien) } },
    },
  })
  CHUNG['器'] = '机'

  /* ================= 针, 线: kim và chỉ ================= */
  /** Cây kim: mũi ở 0,0, đầu tròn phía trên. c: dài, w: bề rộng, lo: độ cao lỗ kim, ry: nửa chiều cao lỗ. */
  const vienKim = (c, w) => outline([[0, 0, 0.2], [2.6, -14], [w * 0.42, -c * 0.45], [w * 0.5, -c * 0.62], [w * 0.52, -c + 10], [w * 0.3, -c + 1.5], [0, -c], [-w * 0.3, -c + 1.5], [-w * 0.52, -c + 10], [-w * 0.5, -c * 0.62], [-w * 0.42, -c * 0.45], [-2.6, -14]])
  const kim = (ten, c, w, lo, ry, mat) => vat(ten, w, c, vienKim(c, w), mat, () => [
    { lop: 'than', thu: 0, goc: [0, -c / 2], ve: vach(`M${f(w * 0.17)} ${f(-c * 0.5)}L1.500-22`, THEP_SANG, 2.6) },
    { lop: 'than', thu: 1, goc: [0, -lo], ve: E(0, -lo, w * 0.21, ry, GIAY) },
  ], { mau: { mau: '#9aa7aa' }, mauMat: M.muc })
  Object.assign(NHAN_VAT, {
    kimkhau: kim('Cây kim khâu', 100, 19, 84, 8, { x: 5, y: -61, to: 1.05 }),
    kimto: kim('Cây kim lỗ to', 104, 26, 85, 10.5, { x: 6.6, y: -60, to: 1.4 }),
    cuonchi: vat('Cuộn chỉ', 80, 92, outline([[-39, -92, 0.4], [39, -92, 0.4], [40, -79, 0.4], [32, -74, 0.4], [34, -46], [32, -18, 0.4], [40, -13, 0.4], [39, 0, 0.4], [-39, 0, 0.4], [-40, -13, 0.4], [-32, -18, 0.4], [-34, -46], [-32, -74, 0.4], [-40, -79, 0.4]]), { x: 13.5, y: -48, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -46], ve: vach('M0 0', DO_DAM, 2.8), song: (g, t) => { const u = ((DO_CANH.keoChi(t) * 3) % 1 + 1) % 1; let d = ''; for (let i = 0; i < 7; i++) { const y = -72 + (i + u) * 8; if (y < -19) d += `M-32 ${f(y)}Q0 ${f(y + 5)} 32 ${f(y - 2.5)}` } g.firstChild.setAttribute('d', d) } },
      { lop: 'than', thu: 1, goc: [0, -84], ve: mien(goc([[-39, -93, 5], [39, -92, 5], [40, -78, 5], [-40, -78, 5]]), GO_NHAT) + E(0, -86, 9, 2.6, GO) }, { lop: 'than', thu: 1, goc: [0, -7], ve: mien(goc([[-40, -14, 5], [40, -14, 5], [39, 0, 5], [-39, 0, 5]]), GO_NHAT) },
    ], { mau: { mau: M.son } }),
  })
  /** Số vòng cuộn chỉ đã quay. */
  DO_CANH.keoChi = (t) => 1.6 * muot((t - 1.1) / 0.55) + 1.6 * muot((t - 1.75) / 0.55) + 0.7 * muot((t - 4.05) / 0.4)
  Object.assign(CANH, {
    针: {
      lon: 5.5, dat: 622, D: 7.8, vai: { kim: { ai: 'kimkhau', x: 200 } }, X0: 200, BUOC: 146, N: 5, T0: 1, NHIP: 0.84,
      dien: ['0.9 kim nhin xuong', '5.35 kim nhin trai', '6 kim nhin ta', '6.1 kim mat vui 1.2'],
      // u: mũi khâu thứ mấy. Kim đâm xuống, rút lên, dịch sang một bước.
      sua(the, ta) {
        const p = the.kim, u = kep((ta - this.T0) / this.NHIP, 0, this.N), xong = u >= this.N, i = Math.min(Math.floor(u), this.N - 1), k = u - i; p.dat = 0; p.nhinRot *= 0.6; p.gx *= 0.35; p.dx += ((512 - this.X0) / 5.5) * (1 - muot((ta - 0.2) / 0.65)) // từ giữa khung lướt về đầu hàng chỉ
        if (xong) { p.dx += tron((this.N - 0.45) * this.BUOC, 512 - this.X0, muot((ta - 7.2) / 0.5)) / 5.5; p.dy -= 3 * muot((ta - 5.32) / 0.4); return }
        const xuong = k < 0.36 ? muot(k / 0.36) : 1 - muot((k - 0.36) / 0.34), h = S(muot((k - 0.55) / 0.45) * PI), buoc = i < this.N - 1 ? 1 : 0.55
        p.dx += ((i + buoc * muot((k - 0.62) / 0.38)) * this.BUOC) / 5.5; p.dy += 42 * xuong - 3 * h; p.rot += h * 5; p.q -= 0.03 * xung(k, 0.4, 0.75)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), Y = 690, SO = '#f0b645'
        const vien = (y0, y1, song) => { let d = `M66 ${y0}`; for (let i = 1; i <= 9; i++) d += `L${66 + i * 99} ${f(y0 + (song === 0 ? S(i * 1.1) * 7 : 0))}`; for (let i = 9; i >= 0; i--) d += `L${66 + i * 99} ${f(y1 + (song === 1 ? S(i * 1.3) * 8 : 0))}`; return d + 'Z' }
        s.innerHTML = `<g>${mien(vien(566, Y + 3, 0), M.son, `stroke="${M.son}" stroke-width="16" stroke-linejoin="round"`)}${vach('M170 590Q230 640 214 688M640 588Q600 634 622 688', DO_DAM, 9)}</g><path fill="none" stroke="${SO}" stroke-width="9" stroke-linecap="round"/>`
        tr.innerHTML = `<g>${mien(vien(Y, 868, 1), M.son, `stroke="${M.son}" stroke-width="16" stroke-linejoin="round"`)}${vach('M214 700Q200 790 260 850M622 700Q650 780 610 856M846 740Q820 800 850 850', DO_DAM, 9)}</g><g></g>`
        const chi = s.lastChild, mui = tr.lastChild, vai = [s.firstChild, tr.firstChild]
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.kim.m, u = kep((ta - this.T0) / this.NHIP, 0, this.N); vai.forEach((e) => { e.setAttribute('transform', `translate(512 ${Y}) scale(${f(h * 1000) / 1000} 1) translate(-512 ${-Y})`); e.style.opacity = h > 0.02 ? 1 : 0 })
          let d = ''; for (let i = 0; i < this.N; i++) { if (u < i + 0.36) break; const xa = this.X0 + i * this.BUOC, nhay = 13 * xung(ta, 5.5 + i * 0.09, 5.8 + i * 0.09); d += i ? hop(xa - this.BUOC + 24, Y - 8 - nhay, xa - 20, Y + 9 - nhay, 8, SO) : vach(`M${xa - 8} ${Y}Q${xa - 62} ${Y + 6} ${xa - 78} ${Y + 34}`, SO, 9) } mui.innerHTML = h > 0.5 ? d : ''
          const [A, B] = m.raSan(tho(m, the.kim, ta, 7.8), [0, -84]), j = Math.floor(u + 0.64) - 1, X = this.X0 + Math.max(0, j) * this.BUOC; chi.style.opacity = kep((ta - 0.6) / 0.3) * h
          chi.setAttribute('d', j < 0 ? `M${f(A)} ${f(B)}Q${f(A - 74)} ${f(B + 30)} ${f(A - 66)} ${f(B + 230)}` : `M${f(A)} ${f(B)}Q${f(tron(A, X, 0.5) - 90)} ${f(B + 60)} ${X} ${Y}`)
        }
      },
    },
    线: {
      lon: 4.4, dat: 850, D: 8.6, vai: { cuon: { ai: 'cuonchi', x: 204, lon: 0.84 }, kim: { ai: 'kimto', x: 862, y: 762, lon: 0.92 }, muc: { x: 560, lon: 1.02 } },
      dien: ['1 muc nhin cuon', '1.15 cuon nhin muc', '1.15 cuon nhay 2 10', '2.3 muc nhin kim', '2.4 kim nhin muc', '2.55 muc mat ngu 0.6', '3.15 kim mat ngu 0.5', '3.2 muc mat tron 0.55', '3.3 cuon mat tron 0.5', '3.75 muc chop', '4 muc mat ngu 0.75', '4.95 kim mat tron 0.45', '4.85 muc mat vui 1.3', '5 muc nhun 1.2', '5.4 kim mat vui 1.2', '5.2 cuon mat vui 1.2', '5.3 cuon nhay 2 12', '6.4 muc nhin ta', '7 cuon nhin ta', '7 kim nhin ta'],
      // Hai lần luồn: lần đầu trượt xuống dưới lỗ kim, lần sau trúng.
      tay(ta) { const N = [[0, 660, 700], [1.05, 660, 700], [1.6, 734, 640], [2.1, 724, 590], [2.55, 726, 516], [2.95, 772, 514], [3.15, 776, 518], [3.55, 716, 540], [3.95, 718, 436], [4.25, 724, 427], [4.7, 806, 422], [5.05, 806, 422], [5.6, 690, 640]]; let P = N[0].slice(1); for (let i = 1; i < N.length; i++) { const u = muot((ta - N[i - 1][0]) / (N[i][0] - N[i - 1][0])); P = [tron(P[0], N[i][1], u), tron(P[1], N[i][2], u)] } return P },
      sua(the, ta, vai) {
        const p = the.muc, z = muot((ta - 0.7) / 0.4) * (1 - muot((ta - 7.7) / 0.5)), keo = S(DO_CANH.keoChi(ta) * PI * 1.25); kieng(p, 6 * khoang(ta, 3.6, 5.4, 0.4)); p.rot += 5 * khoang(ta, 2.4, 5.3, 0.4) - 5 * khoang(ta, 1.05, 2.3, 0.3)
        tayToi(vai, the, 'muc', 'P', this.tay(ta), z, { k: 0.5 }); tayToi(vai, the, 'muc', 'T', [448 + 26 * keo, 680 - 34 * Math.abs(keo)], z * (1 - muot((ta - 5.2) / 0.5)), { k: 0.8 }); the.kim.dat = 0; the.kim.gx *= 0.4; the.kim.rot += 5 * rung(ta, 2.97, 22, 4)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), goi = x.el(x.truoc, 'g'); goi.innerHTML = '<ellipse class="dat" cx="0" cy="66" rx="104" ry="11"/>' + mien(outline([[-92, 30], [-70, -22], [-30, -44], [0, -40], [32, -45], [72, -22], [93, 28], [70, 64], [0, 70], [-70, 64]]), M.tia) + vach('M0-38Q-8 10 0 66M-32-42Q-62 10-44 64M34-42Q62 8 46 64', '#6b3660', 6)
        return (ta, the, { hien }) => {
          const h = kep(hien), mc = x.vai.cuon.m, m = x.vai.muc.m, mk = x.vai.kim.m, z = kep((ta - 0.75) / 0.3) * (1 - muot((ta - 7.6) / 0.4)); goi.setAttribute('transform', `translate(862 776) scale(${f(h * 100) / 100})`)
          const A = mc.raSan(the.cuon, [31, -62]), T = m.raSan(the.muc, the.muc.tay.T.c), H = m.raSan(the.muc, the.muc.tay.P.c), L = mk.raSan(the.kim, [0, -85]), roi = muot((ta - 5) / 0.5)
          s.innerHTML = tr.innerHTML = ''; if (z <= 0) return
          const W = `stroke="${M.son}" fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${f(z * 10) / 10}"`
          let d, e
          if (ta < 4.62) { // Đầu chỉ ló ra khỏi tay, chạm thân kim thì quăn lại
            const cham1 = khoang(ta, 2.9, 3.35, 0.12), l = 62 * (1 - 0.35 * cham1), n = S(ta * 5) * 5, chung = 14 + 56 * Math.abs(C(DO_CANH.keoChi(ta) * PI * 1.25))
            e = `M${f(H[0])} ${f(H[1])}Q${f(H[0] + l * 0.55)} ${f(H[1] - 12 + 34 * cham1)} ${f(H[0] + l)} ${f(H[1] - 3 + n * (1 - cham1) - 30 * cham1)}`
            d = `M${f(A[0])} ${f(A[1])}Q${f((A[0] + T[0]) / 2)} ${f(Math.max(A[1], T[1]) + chung)} ${f(T[0])} ${f(T[1])}Q${f((T[0] + H[0]) / 2)} ${f((T[1] + H[1]) / 2 + 60)} ${f(H[0])} ${f(H[1])}`
          } else { // Đã qua lỗ kim: đuôi chỉ buông xuống bên kia
            const q = muot((ta - 4.62) / 0.6), l = S(ta * 2.4) * 7; e = `M${f(L[0])} ${f(L[1])}Q${f(L[0] + 50 * q + 4)} ${f(L[1] + 8)} ${f(L[0] + 56 * q + l)} ${f(L[1] + 20 + 150 * q)}`
            const G = [tron(H[0], 660, roi), tron(H[1], 590, roi)], T2 = [tron(T[0], 420, roi), tron(T[1], 780, roi)]
            d = `M${f(A[0])} ${f(A[1])}Q${f((A[0] + T2[0]) / 2)} ${f(T2[1] + 30)} ${f(T2[0])} ${f(T2[1])}Q${f((T2[0] + G[0]) / 2)} ${f((T2[1] + G[1]) / 2 + 50 + 40 * roi)} ${f(G[0])} ${f(G[1])}Q${f(tron(G[0], L[0], 0.5))} ${f(L[1] + 20 + 50 * roi)} ${f(L[0])} ${f(L[1])}`
          }
          s.innerHTML = `<path d="${d}" ${W}/>`; tr.innerHTML = `<path d="${e}" ${W}/>`
        }
      },
    },
  })

  /* ================= 胶: keo dán ================= */
  Object.assign(NHAN_VAT, {
    lokeo: vat('Lọ keo', 62, 122, outline([[-31, -72], [-16, -86, 0.5], [-12, -91, 0.3], [-5, -118, 0.6], [5, -118, 0.6], [12, -91, 0.3], [16, -86, 0.5], [31, -72], [31.5, -40], [31, -6, 0.6], [25, 0, 0.5], [-25, 0, 0.5], [-31, -6, 0.6], [-31.5, -40]]), { x: 13, y: -55, to: 1.65 }, () => [
      { lop: 'than', thu: 1, goc: [0, -90], ve: mien(goc([[-14, -93, 3], [14, -93, 3], [16, -82, 3], [-16, -82, 3]]), '#b85a2c') + mien(outline([[-5, -119, 0.6], [5, -119, 0.6], [12, -92, 0.2], [-12, -92, 0.2]]), M.cam) },
      { lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-40-34Q0-30 40-34V-11Q0-7-40-11Z', M.lam) + E(0, -21.5, 6, 7.5, M.trang) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    胶: {
      lon: 4.4, dat: 884, D: 9, vai: { keo: { ai: 'lokeo', x: 142, lon: 0.76 }, muc: { x: 536, lon: 0.98 } },
      dien: ['0.9 muc nhin keo', '1 keo nhin phai', '1.75 keo mat ngu 0.35', '2.1 muc nhin trai', '2.55 muc nhin phai', '2.5 keo nhin muc', '4.35 muc nhin ta', '4.4 muc mat vui 0.6', '5.1 muc mat tron 0.4', '5.1 muc nhin phai', '5.5 muc mat ngu 1', '5.4 keo mat tron 0.9', '6.5 muc mat tron 0.5', '6.75 keo mat vui 1.4', '7.3 muc nhin ta', '7.5 muc mat vui 0.9'],
      GIAY0: [300, 668], TUONG: [820, 500],
      bay: (ta) => kep((ta - 2.35) / 0.75),
      vitri(ta) { const a = muot(this.bay(ta)); return [tron(this.GIAY0[0], this.TUONG[0], a), tron(this.GIAY0[1], this.TUONG[1], a) - S(a * PI) * 250] },
      // Vuốt xong thì tay dính luôn vào giấy: kéo ra tới đâu (0…1).
      dinh: (ta) => muot((ta - 5.2) / 0.45) * 0.55 + 0.45 * muot((ta - 5.7) / 0.5),
      // Tay phải: đỡ giấy sang tường, vuốt hai đường, đứng lại, bị dính, giật ra.
      tayP(ta) { const N = [[2.6, 700, 420], [3.1, 760, 440], [3.45, 890, 452], [3.75, 750, 520], [4.1, 890, 556], [4.35, 770, 540]]; let Q = [700, 420]; for (let i = 1; i < N.length; i++) { const v = muot((ta - N[i - 1][0]) / (N[i][0] - N[i - 1][0])); Q = [tron(Q[0], N[i][1], v), tron(Q[1], N[i][2], v)] } const d = this.dinh(ta); return [Q[0] - 118 * d + S(ta * 40) * 3 * khoang(ta, 5.7, 6.45, 0.2), Q[1] + 34 * d] },
      sua(the, ta, vai) {
        const k = the.keo, p = the.muc, G = this.vitri(ta), nang = khoang(ta, 1.1, 2.35, 0.38), d = this.dinh(ta), bung = ta > 6.45
        neo(vai.keo.m, k, [0, 0], [tron(142, 112, nang), tron(884, 206, nang)], 150 * nang); k.dat = 1 - nang; k.dau = -135 * nang; k.q += 0.12 * xung(ta, 1.55, 1.85) - 0.05 * xung(ta, 1.85, 2.05)
        p.rot += 5 * khoang(ta, 2.9, 5.1, 0.35) - 13 * khoang(ta, 5.25, 6.4, 0.25) * d - 9 * rung(ta, 6.45, 13, 4.5); kieng(p, 6 * khoang(ta, 2.9, 4.4, 0.3)); if (bung) p.dx -= 6 * nay((ta - 6.45) / 0.35) * (1 - muot((ta - 7.6) / 0.6))
        tayToi(vai, the, 'muc', 'T', [G[0] + 84, G[1] + 40], muot((ta - 0.75) / 0.35) * (1 - muot((ta - 2.65) / 0.3)), { k: 0.6 })
        tayToi(vai, the, 'muc', 'P', this.tayP(ta), muot((ta - 2.5) / 0.3) * (bung ? 1 - nay((ta - 6.45) / 0.35) : 1), { k: 0.35 })
      },
      dung(x) {
        const tuong = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'); tuong.innerHTML = mien('M648-10H1040V884H648Z', '#cfbd98') + mien('M640 846H1040V884H640Z', GO)
        return (ta, the, { hien }) => {
          const h = kep(hien), u = this.bay(ta), [X, Y] = this.vitri(ta), lat = Math.abs(C(muot(u) * PI)), nghieng = tron(-7, 0, muot(u)) + 5 * (u >= 1 ? 1 - len(ta, 3.2, 0.6) : muot(u)), giot = (ta - 1.78) / 0.2, dom = nay((ta - 1.95) / 0.3), cong = u >= 1 ? 1 - len(ta, 3.75, 0.45) : 1, W = 104
          tuong.setAttribute('transform', `translate(${f(400 * (1 - h))} 0)`)
          g.innerHTML = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(nghieng)}) scale(${f(Math.max(0.04, lat) * h * 100) / 100} ${f(h * 100) / 100})">` + mien(`M${-W} ${-W}L${W} ${-W}L${W} ${f(W - 44 * cong)}L${f(W - 44 * cong)} ${W}L${-W} ${W}Z`, M.son, vienGiay(5)) + (cong > 0.02 ? mien(`M${W} ${f(W - 44 * cong)}L${f(W - 38 * cong)} ${f(W - 38 * cong)}L${f(W - 44 * cong)} ${W}Z`, '#e2695c') : '') + (dom > 0 && u < 0.5 ? mien(outline([[-28, -4], [-8, -22], [20, -18], [30, 4], [12, 22], [-14, 20]].map(([a, b]) => [a * dom, b * dom])), M.trang) : '') + '</g>'
          const P0 = [784, 540], d = this.dinh(ta), co = ta > 6.45 ? 1 - kep((ta - 6.45) / 0.2) : 1
          let s = giot > 0 && giot < 1 ? `<g transform="translate(${f(X - 6)} ${f(tron(Y - 96, Y - 8, giot * giot))})">${mien('M0-22C9-6 12 4 0 12C-12 4-9-6 0-22Z', M.trang)}</g>` : ''
          if (d > 0.03 && co > 0) { // Sợi keo dai giữa tay và tờ giấy
            const H = this.tayP(ta), Q = [tron(P0[0], H[0] + 6, co), tron(P0[1], H[1], co)], w = tron(20, 9, d), dx = Q[0] - P0[0], dy = Q[1] - P0[1], v = 20 * d
            s += mien(`M${P0[0]} ${P0[1] - 26}Q${f(P0[0] + dx * 0.3)} ${f(P0[1] + dy * 0.4 + v - w * 0.5)} ${f(Q[0])} ${f(Q[1] - 13)}L${f(Q[0])} ${f(Q[1] + 13)}Q${f(P0[0] + dx * 0.3)} ${f(P0[1] + dy * 0.4 + v + w * 0.5)} ${P0[0]} ${P0[1] + 26}Q${P0[0] + 26} ${P0[1]} ${P0[0]} ${P0[1] - 26}Z`, M.trang) }
          tr.innerHTML = s
        }
      },
    },
  })

  /* ================= 球: bóng đá ================= */
  const nguGiac = (r, a, k = 1) => 'M' + Array.from({ length: 5 }, (_, i) => { const g = a + (i * 2 * PI) / 5; return `${f(S(g) * r)} ${f(-C(g) * r * k)}` }).join('L') + 'Z'
  Object.assign(NHAN_VAT, {
    quabong: vat('Quả bóng đá', 72, 72, outline(Array.from({ length: 10 }, (_, i) => [S((i * PI) / 5) * 36, -36 - C((i * PI) / 5) * 36])), { x: 9.5, y: -36, to: 1.6 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -36], ve: [0, 1, 2, 3, 4].map((i) => { const a = (i * 2 * PI) / 5 + PI, P = (g, r) => `${f(S(g) * r)} ${f(-36 - C(g) * r)}`; return `<g transform="translate(${P(a, 36)}) rotate(${f((a * 180) / PI)})">${mien(nguGiac(13.5, PI, 0.62), M.muc)}</g>` + vach(`M${P(a, 28)}L${P(a, 25)}M${P(a + 0.32, 30)}Q${P(a + PI / 5, 28)} ${P(a + PI / 5 + 0.31, 30)}`, '#cfc4ae', 2) }).join('') },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    球: {
      lon: 4.3, dat: 886, D: 7.8, vai: { muc: { x: 246 }, bong: { ai: 'quabong', x: 462, lon: 0.62 } }, SUT: 1.95, LUOI: 2.42,
      dien: ['1 muc nhin bong', '1.1 bong nhin muc', '1.75 bong mat ngu 0.25', '2 bong mat tron 1.3', '2.2 muc nhin bong', '2.7 muc mat vui 2', '2.75 muc tay T gio 0.25', '2.75 muc tay P gio 0.25', '2.8 muc nhay 3 20', '3.7 bong nhin muc', '4 bong mat vui 1.2', '4.8 muc tay T nghi 0.35', '4.8 muc tay P nghi 0.35', '5.2 bong nhay 1 14', '6 muc nhin ta', '6.2 bong nhin ta'],
      sua(the, ta) {
        const p = the.muc, b = the.bong, s = 4.3 * 0.62, da = khoang(ta, 1.35, this.SUT + 0.06, 0.32), vung = kep((ta - this.SUT + 0.09) / 0.1) * (1 - muot((ta - this.SUT - 0.3) / 0.35)); p.rot += 9 * da * (1 - vung) - 13 * vung; p.dx += -5 * da * (1 - vung) + 3 * vung
        if (ta < 2.75) p.chan = (i, c) => (i === 4 ? [c[0] - 22 * da * (1 - vung) + 26 * vung, c[1] - 8 * da * (1 - vung) - 17 * vung] : c)
        if (ta < 2.7) for (const [t, d] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], t === 'P' ? { c: [tron(-30, 46, 1 - da + 0.3 * vung) + 6, tron(-30, -66, vung)], k: 0.9 } : THE_TAY.xoe(d), Math.max(da, vung))
        // Bay vòng vào lưới, bị lưới giữ lại, rơi xuống, nảy một cái, lăn về một đoạn.
        const u = kep((ta - this.SUT) / (this.LUOI - this.SUT)), sau = kep((ta - this.LUOI) / 0.12), roi = kep((ta - this.LUOI - 0.25) / 0.38), nayB = kep((ta - this.LUOI - 0.63) / 0.34), lan = muot((ta - 3.05) / 0.8)
        const X = u < 1 ? 360 * u : 360 + 20 * sau - 20 * roi - 60 * lan, Y = u < 1 ? -S(u * PI * 0.62) * 300 : tron(-279 - 6 * sau, 0, roi * roi) - S(nayB * PI) * 34
        b.dx += X / s; b.dy += Y / s; b.xoay = 540 * muot(u) + 180 * roi; b.dat = 1 - kep(-Y / 160); b.q += -0.12 * S(u * PI) + 0.16 * xung(ta, this.LUOI, this.LUOI + 0.3) + 0.12 * rung(ta, 3.05, 18, 7)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.sau, 'g'); g.innerHTML = `<path fill="none" stroke="#fffdf6" stroke-width="5" stroke-linecap="round"/>` + vach('M590 884V338H972V884', M.trang, 24); const luoi = g.firstChild
        return (ta, the, { hien }) => {
          const h = kep(hien), a = 62 * kep((ta - this.LUOI) / 0.1) * (1 - muot((ta - this.LUOI - 0.2) / 0.45)) + 16 * rung(ta, this.LUOI + 0.4, 17, 4), bx = 828, by = 545
          const q = (X, Y) => { const dx = X - bx, dy = Y - by, d = Math.hypot(dx, dy) || 1, mep = S(kep((X - 590) / 382) * PI) * kep((Y - 338) / 80), k = a * Math.exp(-((d / 120) ** 2)) * (d / 55) * mep; return `${f(X + (dx / d) * k)} ${f(Y + (dy / d) * k + a * 0.14 * mep)}` }
          let d = ''; for (let i = 0; i <= 9; i++) for (let j = 0; j <= 13; j++) d += `${j ? 'L' : 'M'}${q(590 + i * 42.4, 338 + j * 42)}`
          for (let j = 1; j <= 12; j++) for (let i = 0; i <= 9; i++) d += `${i ? 'L' : 'M'}${q(590 + i * 42.4, 338 + j * 42)}`
          luoi.setAttribute('d', d); g.setAttribute('transform', `translate(781 884) scale(${f(tron(0.7, 1, h) * 100) / 100} ${f(h * 100) / 100}) translate(-781 -884)`); g.style.opacity = h > 0.02 ? 1 : 0
          const v = kep((ta - this.SUT) / 0.14) * (1 - kep((ta - this.LUOI) / 0.15)), [X, Y] = x.vai.bong.m.raSan(the.bong, [0, -36]); tr.innerHTML = v > 0.05 && ta > this.SUT + 0.08 ? [-38, 0, 38].map((o) => vach(`M${f(X - 95 - 0.3 * o)} ${f(Y + 34 + o)}L${f(X - 95 - (110 - Math.abs(o)) * v)} ${f(Y + 72 + o)}`, M.trang, 9)).join('') : ''
        }
      },
    },
  })

  /* ================= 矛, 盾: một cặp ================= */
  /** Lưỡi giáo hình lá liễu: gốc ở y = -146, mũi ở y = -200. cong: mũi quăn lại tới đâu (0…1). */
  const luoiGiao = (cong = 0) => [[3.4, -146, 0.4], [12.5, -160], [11.5, -174], [0, -200, 0.2], [-11.5, -174], [-12.5, -160], [-3.4, -146, 0.4]].map(([x, y, k]) => { if (!cong || y > -170) return [x, y, k]; const l = -170 - y, g = cong * 2.6 * (l / 30), r = l / (g || 1); return [x * C(g) + r * (1 - C(g)), -170 - r * S(g) + x * S(g), k] })
  const vienGiao = (c) => outline([[3.1, 0, 0.3], [2.9, -144, 0.3], ...luoiGiao(c), [-2.9, -144, 0.3], [-3.1, 0, 0.3]])
  DO_CANH.congGiao = () => 0
  Object.assign(NHAN_VAT, {
    giao: vat('Cây giáo', 26, 200, vienGiao(0), { x: 7, y: -162, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -146], ve: `<path fill="${THEP}"/>`, song: (g, t) => { g.firstChild.setAttribute('d', outline(luoiGiao(DO_CANH.congGiao(t)))) } },
      { lop: 'than', thu: 1, goc: [0, -147], lac: 1, ve: mien(outline([[-4, -147, 0.5], [4, -147, 0.5], [10, -135], [6, -127], [0, -131], [-6, -126], [-10, -135]]), M.son) + vach('M-5-146.500H5', M.nghe, 4.4) },
    ], { mau: { mau: M.nau }, mauMat: M.muc }),
    khien: vat('Cái khiên', 88, 106, outline([[0, -106, 0.6], [24, -99], [43, -97, 0.5], [44, -62], [33, -27], [0, 0, 0.5], [-33, -27], [-44, -62], [-43, -97, 0.5], [-24, -99]]), { x: 15, y: -62, to: 1.8 }, () => [
      { lop: 'than', thu: 0, goc: [0, -55], ve: mien(outline([[0, -96, 0.6], [22, -90], [35, -88.5, 0.5], [35.5, -62], [27, -32], [0, -10.5, 0.5], [-27, -32], [-35.5, -62], [-35, -88.5, 0.5], [-22, -90]]), M.cham) },
      { lop: 'than', thu: 1, goc: [0, -55], ve: [[0, -100.5], [38, -92.5], [-38, -92.5], [31.5, -30], [-31.5, -30]].map(([x, y]) => cham(x, y, 2.6, NGHE_DAM)).join('') + mien('M0-46L8-36L0-20L-8-36Z', M.nghe) },
    ], { mau: { mau: M.nghe }, mauMat: M.trang }),
  })
  /** Người cầm giáo đâm tới. tien: đẩy về phía trước bao nhiêu (đơn vị sân), g: góc giáo. Cán giáo nằm trước thân, hai bàn tay nắm vẽ đè lên cán. */
  const damGiao = (vai, the, tien, g = 91.5, X = 620, Y = 728) => {
    const m = vai.giao.m, p = the.giao, a = the.danh; a.rot += tien * 0.05; a.dx += tien * 0.12; neo(m, p, [0, -200], [X + tien, Y], g); p.dat = 0; p.dau = -g
    for (const [t, y] of [['T', -42], ['P', -106]]) tayToi(vai, the, 'danh', t, m.raSan(p, [0, y]), 1, { k: t === 'T' ? 0.5 : 0.8 })
  }
  const namGiao = (x) => { const e = [0, 1].map(() => x.el(x.truoc, 'ellipse', { rx: 15, ry: 20, fill: 'var(--muc)' })); return (the, hien) => e.forEach((q, i) => { const [X, Y] = x.vai.giao.m.raSan(the.giao, [0, i ? -106 : -42]); q.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(kep(hien) * 100) / 100})`) }) }
  const HET = 2.18 // giây mũi giáo tới đích
  const daGiao = (ta) => -16 * khoang(ta, 1.25, HET - 0.02, 0.36) * (1 - kep((ta - HET + 0.13) / 0.13))
  /** Uốn viền thân mực: fn(x, y) đổi chỗ từng điểm. Bỏ trống thì trả về dáng gốc. */
  const uonThan = (m, fn) => doiThan(m, fn ? m.D.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => fn(+x, +y).map(f).join(' ')) : m.D)
  const CAP = { lon: 3.95, dat: 838, D: 7.6 }
  Object.assign(CANH, {
    矛: {
      ...CAP, vai: { danh: { ai: 'muc', x: 214 }, ne: { ai: 'muc', x: 804 }, giao: { x: 620, lon: 0.715 } },
      dien: ['1 danh nhin ne', '1 ne nhin danh', '1.05 giao nhin ta', '1.5 giao mat ngu 0.6', '1.7 ne mat tron 1.75', '2.2 ne nhin xuong', '2.3 giao mat tron 0.9', '2.3 danh mat ngu 0.9', '3.25 danh mat tron 0.9', '3.3 giao mat ngu 0.9', '3.5 ne nhin danh', '3.6 ne mat vui 1.3', '4.4 giao nhin ne', '4.5 danh nhin ne', '5 danh chop', '5.4 ne nhun 1.4', '5.5 giao nhin ta', '6 danh nhin ta', '6.2 ne nhin ta', '6.2 giao mat vui 0.9'],
      // Bụng hóp lại tới đâu. Âm là bụng bật ra trước.
      hop: (ta) => { const r = ta - 3.2; return r < 0 ? kep((ta - HET + 0.1) / 0.14) * (1 + 0.04 * S(ta * 30) * kep((ta - 2.5) / 0.3)) : Math.exp(-r * 4.2) * C(r * 15) },
      sua(the, ta, vai) {
        const k = this.hop(ta), p = the.ne, m = vai.ne.m, L = 21, tay = Math.max(0, k), fn = (x, y) => [x - L * k * muot((-y - 34) / 44) + (x < 0 ? 17 : -3) * Math.max(-0.7, k) * Math.exp(-(((y + 34) / 17) ** 2)), y]
        p.dx += L * k; p.chan = (i, c) => [c[0] - L * k, c[1]]; uonThan(m, Math.abs(k) > 0.004 ? fn : null); const lech = fn(1, -56)[0] - 1; doiMat(m, [[-12.2 + lech, -52], [12.8 + lech, -52.6]])
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 40 - 16 * tay, -70], k: 0.8 }, tay)
        const bat = ta > 3.2 ? 1 - Math.exp(-(ta - 3.2) * 9) : 0, ve = muot((ta - 4.5) / 0.7); damGiao(vai, the, daGiao(ta) + 164 * kep((ta - HET + 0.13) / 0.13) * (1 - bat) - 14 * bat * (1 - ve), 91.5 + 14 * rung(ta, 3.2, 14, 3.5)); the.danh.rot -= 6 * bat * (1 - ve); the.danh.dy -= 9 * xung(ta, 3.2, 3.5)
      },
      dung(x) { const tay = namGiao(x); return (ta, the, { hien }) => { DO_CANH.congGiao = () => 0; tay(the, hien) } },
    },
    盾: {
      ...CAP, vai: { danh: { ai: 'muc', x: 214 }, ne: { ai: 'muc', x: 836 }, khien: { x: 754, y: 834, lon: 0.86 }, giao: { x: 620, lon: 0.715 } },
      cong: (ta) => { const u = ta - HET; return u < 0 ? 0 : (nay(u / 0.12) + 0.22 * rung(ta, HET + 0.1, 24, 4)) * (1 - muot((ta - 6.9) / 0.4)) },
      dien: ['1 danh nhin ne', '1 ne nhin danh', '1 khien nhin danh', '1.5 giao mat ngu 0.62', '1.8 ne mat ngu 1', '1.95 khien mat ngu 0.45', '2.2 giao mat tron 1.6', '2.3 danh mat tron 1.2', '2.5 khien nhin danh', '2.9 khien nhin ta', '3 khien mat vui 1.3', '3.1 ne nhin danh', '3.4 ne mat vui 1.2', '3.9 giao nhin ta', '4 danh nhin phai', '4.7 danh chop', '5 khien nhun 1.2', '5.6 danh nhin ta', '6 ne nhin ta', '6 khien nhin ta', '6.2 khien mat vui 0.8'],
      sua(the, ta, vai) {
        const ve = 1 - muot((ta - 6.8) / 0.4), lui = 26 * muot((ta - HET - 0.35) / 0.5) * ve, r = rung(ta, HET, 42, 3.4), ru = rung(ta, HET, 16, 6); damGiao(vai, the, daGiao(ta) - 12 + 48 * kep((ta - HET + 0.13) / 0.13) * ve - lui * 1.4 + r * 9, 90 + 5 * r); the.danh.dx += r * 1.6
        const k = the.khien; k.dat = 0; k.dx += 7 * ru; k.rot += 4 * ru; k.dy -= 5; the.ne.dx += 4 * ru; tayToi(vai, the, 'ne', 'T', vai.khien.m.raSan(k, [36, -30]), 1, { k: 0.5 }); doiThan(vai.giao.m, vienGiao(this.cong(ta)))
      },
      dung(x) { const g = x.el(x.truoc, 'g'), tay = namGiao(x); return (ta, the, { hien }) => { DO_CANH.congGiao = this.cong; tay(the, hien); const u = (ta - HET) / 0.42; g.innerHTML = u > 0 && u < 1 ? [-62, -28, 28, 62].map((a) => { const r0 = 60 + 70 * u, r1 = 60 + 120 * Math.min(1, u * 1.7), c = -C((a * PI) / 180), s = S((a * PI) / 180); return vach(`M${f(650 + c * r0)} ${f(728 + s * r0 * 1.5)}L${f(650 + c * r1)} ${f(728 + s * r1 * 1.5)}`, M.trang, 15 * (1 - u)) }).join('') : '' } },
    },
  })


  /* ================= 具: bốn món đồ nghề trên một thanh gỗ ================= */
  /** Giờ làm việc của từng món. */
  const NGHE = { dong: [1.62, 2.12], van: [2.55, 3.65], cua: [3.65, 4.95], nho: [5.05, 5.75] }, RANG = Array.from({ length: 11 }, (_, i) => { const y = -7 - i * 6.2, x = -11 - ((-y) / 78) * 11; return [[x - 4.5, y - 3, 0], [x - 0.5, y - 6, 0]] }).flat()
  const nuaKim = (m, c) => mien('M1-46C-7-44-12-36-12-24L-10-3Q-9 0-5 0L0-1L0-22C1-28 6-32 8-37Z', c) + mien('M-8-41C-2-50 8-50 12-60C17-74 13-96 15-112Q18-119 24-115C27-112 25-98 25.500-82C26-62 20-46 8-37C2-33-6-35-8-41Z', m)
  const moKim = (t) => 0.15 + 0.85 * khoang(t, NGHE.nho[0] - 0.45, NGHE.nho[0] + 0.02, 0.22)
  const hinhKim = (o) => `<g transform="rotate(${f(-15 * o)} 0 -41) scale(-1 1)">${nuaKim('#1f4a6f', THEP_DAM)}</g><g transform="rotate(${f(15 * o)} 0 -41)">${nuaKim(M.cham, THEP)}</g>`
  Object.assign(NHAN_VAT, {
    cuabua: vat('Cái búa', 66, 112, goc([[-6, 0, 4], [6, 0, 4], [5, -76, 1], [16, -77, 3], [36, -92, 2], [33, -99, 3], [14, -104, 5], [-20, -104, 2], [-22, -108, 3], [-33, -108, 3], [-33, -72, 3], [-22, -72, 3], [-20, -76, 2], [-5, -76, 1]]), { giua: -4, x: 10, y: -90, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -40], ve: mien(goc([[-5, -76, 0], [5, -76, 0], [6.500, 0, 4], [-6.500, 0, 4]]), M.de) + vach('M0-68V-34', GO_NHAT, 2.6) + mien(goc([[-6.200, -24, 1], [6.200, -24, 1], [7, 0, 4], [-7, 0, 4]]), M.son) },
      { lop: 'than', thu: 1, goc: [-28, -90], ve: mien(goc([[-22, -108, 1], [-33, -108, 3], [-33, -72, 3], [-22, -72, 1]]), THEP) },
    ], { mau: { mau: '#5c676b' } }),
    tuavit: vat('Tua vít', 34, 116, goc([[-4, 0, 1], [4, 0, 1], [3, -46, 1], [9, -49, 3], [16, -62, 5], [16, -104, 9], [8, -116, 6], [-8, -116, 6], [-16, -104, 9], [-16, -62, 5], [-9, -49, 3], [-3, -46, 1]]), { x: 7.5, y: -88, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -24], ve: mien(goc([[-4, 0, 1], [4, 0, 1], [3, -10, 1], [3, -48, 0], [-3, -48, 0], [-3, -10, 1]]), THEP_DAM) },
      { lop: 'than', thu: 1, goc: [0, -66], ve: vach('M0 0', NGHE_DAM, 2.6), song: (g, t) => { const q = vanVit(t) / 45; let d = ''; for (let i = 0; i < 4; i++) { const u = (((q + i) % 4) + 4) % 4 / 4, x = -C(u * PI) * 13.500; d += `M${f(x)}-57L${f(x * 1.05)}-73` } g.firstChild.setAttribute('d', d) } },
    ], { mau: { mau: M.nghe }, mauMat: M.muc }),
    luoicua: vat('Cái cưa', 58, 122, goc([[-10, 0, 1], ...RANG, [-24, -78, 1], [-22, -84, 4], [-26, -112, 7], [-14, -122, 7], [16, -121, 8], [25, -108, 7], [22, -84, 4], [20, -78, 1], [8, 0, 1]], 0), { x: 9.5, y: -62, to: 1.45, giua: 0 }, () => [
      { lop: 'than', thu: 0, goc: [0, -100], ve: `<path fill-rule="evenodd" fill="${M.de}" d="${goc([[-24, -76, 3], [-22, -84, 4], [-26, -112, 7], [-14, -122, 7], [16, -121, 8], [25, -108, 7], [22, -84, 4], [21, -76, 3]])}M-11-92Q-15-108-7-111H9Q15-108 12-92Q0-87-11-92Z"/>` },
    ], { mau: { mau: THEP }, mauMat: M.muc }),
    cuakim: vat('Cái kìm', 52, 118, outline([[-5, 0, 0.4], [5, 0, 0.4], [11, -4, 0.6], [12, -26], [12, -42], [24, -62], [25, -88], [24, -115, 0.6], [15, -114, 0.6], [12, -88], [0, -52, 0.4], [-12, -88], [-15, -114, 0.6], [-24, -115, 0.6], [-25, -88], [-24, -62], [-12, -42], [-12, -26], [-11, -4, 0.6]]), { x: 7.5, y: -40, to: 1.35 }, () => [
      { lop: 'than', thu: 0, goc: [0, -41], vien: 1, ve: `<g>${hinhKim(0.15)}</g>`, song: (g, t) => { g.innerHTML = hinhKim(moKim(t)) + cham(0, -41, 13.5, THEP_SANG) } },
    ], { mau: { mau: M.cham }, mauMat: M.muc }),
  })
  /** Tua vít đã vặn bao nhiêu độ: ba vòng nửa. */
  const vanVit = (t) => { let a = 0; for (let i = 0; i < 3; i++) a += 180 * muot((t - NGHE.van[0] - i * 0.36) / 0.3); return a }
  Object.assign(CANH, {
    具: {
      lon: 3.75, dat: 748, vai: { bua: { ai: 'cuabua', x: 330, lon: 0.92 }, vit: { ai: 'tuavit', x: 505 }, cua: { ai: 'luoicua', x: 680 }, kim: { ai: 'cuakim', x: 870 } },
      dien: ['1 bua nhin trai', '1.6 bua mat ngu 0.75', '2.3 vit nhin xuong', '2.4 bua nhin ta', '2.6 vit mat ngu 1', '3.5 cua nhin xuong', '3.8 vit nhin phai', '4.7 kim nhin xuong', '5.1 cua nhin ta', '5.05 kim mat ngu 0.6', '5.66 kim mat tron 0.7', '5.9 bua nhin phai', '6 vit nhin phai', '6 cua nhin phai', '6.4 kim nhin ta', '6.5 bua nhin ta', '6.5 vit nhin ta', '6.5 cua nhin ta', '6.5 bua mat vui 1', '6.6 vit mat vui 1', '6.7 cua mat vui 0.9', '6.8 kim mat vui 0.8', '6.5 bua nhay 1 9', '6.62 vit nhay 1 9', '6.74 cua nhay 1 9', '6.86 kim nhay 1 9'],
      sua(the, ta, vai) {
        // Búa nhổm lên, vung hai nhát rồi đứng lại chỗ cũ. Mặt búa chạm đinh khi thân ngả 80 độ sang trái.
        const n = khoang(ta, 1.05, 2.62, 0.36), [a, b] = NGHE.dong, vung = 1 - kep((ta - a + 0.13) / 0.13) + khoang(ta, a + 0.04, b, 0.2) * (ta < b ? 1 : 0), g = -80 + 46 * kep(vung), B = the.bua
        if (n > 0) { neo(vai.bua.m, B, [0, 0], [tron(330, 420, n), tron(748, 640 + 8 * this.dinh(ta), n)], g * n); B.dat = 1 - n; B.dau = -g * n * 0.8 }
        const v = khoang(ta, NGHE.van[0] - 0.1, NGHE.van[1] + 0.05, 0.15); the.vit.dy += 7 * (vanVit(ta) / 540) * (1 - muot((ta - 3.85) / 0.4)); the.vit.rot += S(ta * 17) * 1.6 * v; the.vit.nhinRot *= 0.4; the.vit.gx *= 0.4
        the.cua.dy += this.xe(ta) * 25 + 11 * C((ta - NGHE.cua[0]) * 14.500) * khoang(ta, NGHE.cua[0], NGHE.cua[1], 0.2); the.cua.dat = 0; the.cua.nhinRot *= 0.3; the.cua.gx *= 0.6
        const nh = kep((ta - NGHE.nho[1] + 0.14) / 0.14), K = the.kim; K.dy += -15 * nay((ta - 4.6) / 0.35) * (1 - len(ta, 5, 0.15)) + (nh > 0 && ta < 6.3 ? -30 * S(kep((ta - 5.61) / 0.55) * PI) : 0) - 11 * khoang(ta, 5, 5.7, 0.1) * (1 - nh); K.rot += 3 * S(ta * 30) * khoang(ta, 5.15, 5.62, 0.1) + 9 * xung(ta, 5.61, 6.2); K.gx *= 0.4
      },
      dinh: (ta) => 0.5 * kep((ta - NGHE.dong[0]) / 0.05) + 0.5 * kep((ta - NGHE.dong[1]) / 0.05), // đinh lún tới đâu
      xe: (ta) => muot((ta - NGHE.cua[0] - 0.1) / (NGHE.cua[1] - NGHE.cua[0] - 0.2)) * (1 - muot((ta - 7) / 0.4)), // mạch cưa sâu tới đâu
      dung(x) {
        const s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), Y = 748, dinh = (X, cao, g, them = '') => `<g transform="translate(${X} ${f(Y - cao)}) rotate(${g} 0 ${f(cao)})">${mien('M-5 0H5V120H-5Z', '#7c888b')}${hop(-18, -9, 18, 3, 3, '#7c888b')}${them}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), n = 1 - this.dinh(ta), m = vanVit(ta) / 540, c = this.xe(ta), nho = ta > 5.61; tr.setAttribute('transform', `translate(512 0) scale(${f(h * 1000) / 1000} 1) translate(-512 0)`); s.style.opacity = tr.style.opacity = h > 0.02 ? 1 : 0
          const Q = x.vai.kim.m.raSan(the.kim, [0, -2])
          s.innerHTML = h < 0.9 ? '' : dinh(128, 10 + 74 * n, 0) + dinh(505, 5 + 20 * (1 - m) - 5, 0) + (nho ? `<g transform="translate(${f(Q[0])} ${f(Q[1] - 10)}) rotate(${f(12 + 9 * xung(ta, 5.61, 6.2))})">${mien('M-5 0H5V46L0 60L-5 46Z', '#7c888b')}${hop(-18, -9, 18, 3, 3, '#7c888b')}</g>` : dinh(870, 30, 10))
          let bui = ''; if (c > 0 && ta < 5.3) for (let i = 0; i < 6; i++) { const u = (((ta * 1.7 + i / 6) % 1) + 1) % 1, o = khoang(ta, NGHE.cua[0] + 0.1, 5.2, 0.15) * (1 - u); bui += `<g opacity="${f(o * 10) / 10}">${cham(f(640 - (26 + i * 9) * u), f(Y - 8 - 60 * u * (1 - u) * 1.6 + 30 * u * u), 6, GO_NHAT)}</g>` }
          tr.innerHTML = '<ellipse class="dat" cx="512" cy="884" rx="470" ry="12"/>' + hop(52, Y, 972, 880, 10, '#c08a52') + vach(`M84 ${Y + 44}Q300 ${Y + 30} 470 ${Y + 48}T930 ${Y + 40}M150 ${Y + 90}Q420 ${Y + 104} 610 ${Y + 88}`, GO, 6) + (c > 0.02 ? mien(`M${676 - 14} ${Y - 1}H${676 + 14}L${676 + 5} ${f(Y + 96 * c)}H${676 - 5}Z`, '#6b4422') : '') + bui
        }
      },
    },
  })

  /* ================= 键: bàn phím cơ ================= */
  /** Phím: [x, y, rộng, màu]. Ba hàng phím và một hàng phím dài. */
  const PHIM = [...[0, 1, 2].flatMap((h) => Array.from({ length: 8 }, (_, i) => [-63 + i * 18, -51 + h * 17, 15.5, h === 0 && i === 0 ? M.nghe : h === 1 && i === 7 ? M.son : i === 7 || i === 0 ? '#d9c8a4' : M.trang])).filter((_, i) => i !== 23), [-54, 0, 33.5, '#d9c8a4'], [0, 0, 69.5, M.trang], [54, 0, 33.5, '#d9c8a4']]
  /** Lịch gõ: [giây, phím, tay]. Cuối cùng là phím Enter đỏ. */
  const GO_PHIM = [[1.3, 10, 'T'], [1.52, 14, 'P'], [1.74, 2, 'T'], [1.96, 21, 'P'], [2.18, 17, 'T'], [2.4, 5, 'P'], [2.62, 9, 'T'], [2.84, 13, 'P'], [3.06, 24, 'T'], [3.5, 11, 'T'], [3.66, 6, 'P'], [3.82, 18, 'T'], [3.98, 20, 'P'], [4.14, 3, 'T'], [4.3, 14, 'P'], [4.46, 1, 'T'], [5.15, 15, 'P']]
  const lunPhim = (i, t) => { let k = 0; for (const [a, p] of GO_PHIM) if (p === i) k = Math.max(k, kep((t - a + 0.05) / 0.05) * (1 - muot((t - a - 0.07) / 0.16))); const [x, y] = PHIM[i], d = Math.hypot(x - 63, y + 34) / 150, s = xung(t, 5.25 + d * 0.8, 5.5 + d * 0.8); return k - 0.9 * s }
  Object.assign(NHAN_VAT, {
    banphim: vat('Bàn phím cơ', 156, 98, goc([[-76, -98, 9], [76, -98, 9], [79, 0, 9], [-79, 0, 9]]), { x: 16, y: -85, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -30], ve: hop(-73, -63, 73, -5, 4, '#2f3c44') }, { lop: 'than', thu: 0, goc: [60, -74], ve: [48, 56, 64].map((x) => cham(x, -86, 2.4, '#8fd0a8')).join('') },
      { lop: 'than', thu: 1, goc: [0, -30], ve: '<g></g>', song: (g, t) => { g.innerHTML = PHIM.map(([x, y, w, m], i) => { const l = 4 * lunPhim(i, t), Y = y - 14; return hop(x - w / 2, Y - 6, x + w / 2, Y + 8, 2.6, '#a99a7c') + hop(x - w / 2 + 0.8, Y - 7.500 + l, x + w / 2 - 0.8, Y + 4 + l, 2.6, m) }).join('') } },
    ], { mau: { mau: '#4b5f6b' } }),
    mucnet: { ...NHAN_VAT.muc, ten: 'Mực nét đứt', mau: { mau: 'var(--giay)' }, mauMat: M.muc },
  })
  Object.assign(CANH, {
    键: {
      lon: 5.5, dat: 912, vai: { mucnet: { x: 512, y: 534, lon: 0.8 }, phim: { ai: 'banphim', x: 512 } }, net: null,
      dien: ['1 mucnet nhin xuong', '1.1 phim nhin len', '1.9 phim nhin ta', '3.4 phim mat vui 1.2', '4.7 mucnet nhin ta', '5 mucnet nhin xuong', '4.8 phim nhin len', '5.15 phim mat tron 0.5', '5.7 phim nhin ta', '5.8 phim mat vui 1.2', '5.8 mucnet nhin ta', '5.9 mucnet mat vui 1.1'],
      /** Đầu ngón tay đang ở đâu: bay từ phím này sang phím kia theo một vòng cung. */
      tay(ta, t, m, p) { const l = GO_PHIM.filter((q) => q[2] === t), P = (i) => m.raSan(p, [PHIM[i][0], PHIM[i][1] - 15]), i = l.findIndex((q) => ta < q[0]), nghi = t === 'T' ? [226, 590] : [798, 590]; let A, B, u, cao = 46; if (i === 0) { A = nghi; B = P(l[0][1]); u = muot((ta - l[0][0] + 0.45) / 0.45) } else if (i < 0) { A = P(l.at(-1)[1]); B = nghi; u = muot((ta - l.at(-1)[0] - 0.3) / 0.5) } else { A = P(l[i - 1][1]); B = P(l[i][1]); const d = Math.min(l[i][0] - l[i - 1][0] - 0.08, 0.42); u = kep((ta - l[i][0] + d) / d); if (l[i][0] - l[i - 1][0] > 0.8) cao = 110 } u = kep(u); return [tron(A[0], B[0], muot(u)), tron(A[1], B[1], muot(u)) - S(u * PI) * cao] },
      sua(the, ta) { const p = the.mucnet; p.dat = 0; p.tay.T = { c: [-14, -34], k: 0.1, dai: 1 }; p.tay.P = { c: [14, -34], k: 0.1, dai: 1 }; let g = 0; for (const [a, , t] of GO_PHIM) g += xung(ta, a - 0.08, a + 0.14) * (t === 'T' ? -1 : 1); p.rot += g * 1.3; p.dy += Math.abs(g) * 0.9; the.phim.q += 0.05 * rung(ta, 5.17, 20, 6) },
      dung(x) {
        const m = x.vai.mucnet.m, DUT = { stroke: M.muc, 'stroke-width': 2.7, 'stroke-dasharray': '6.5 5', 'stroke-linecap': 'round' }; for (const e of [m.than, ...m.chan]) for (const k in DUT) e.setAttribute(k, DUT[k])
        const g = x.el(x.truoc, 'g'), t2 = ['T', 'P'].map((t) => [t, x.el(g, 'path', { fill: GIAY, stroke: M.muc, 'stroke-width': 9, 'stroke-dasharray': '22 17', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })])
        return (ta, the, { hien }) => { const h = Math.min(nay((ta - 0.45) / 0.4), muot((7.55 - ta) / 0.35)); g.style.display = h > 0.02 ? '' : 'none'; if (h <= 0.02) return; for (const [t, e] of t2) { const s = phia(t), a = m.raSan(the.mucnet, [s * 31, -41]), c0 = this.tay(ta, t, x.vai.phim.m, the.phim), c = [tron(a[0], c0[0], kep(h, 0, 1)), tron(a[1], c0[1], kep(h, 0, 1))], b = [(a[0] + c[0]) / 2 + s * 170, (a[1] + c[1]) / 2 - 20]; e.setAttribute('d', khucTua(a, b, c, rongTay(21, 15, 9))) } }
      },
    },
  })

  /* ================= 索: dây thừng ================= */
  const THUNG = '#c79a5b', THUNG_DAM = '#8f6430'
  /** Hai mép của sợi dây dày r theo đường giữa P(u), u từ 0 tới 1. */
  const ongDay = (P, r, n = 22) => { const A = [], B = []; for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = P(u), [a, b] = P(u + 0.004), [c, d] = P(u - 0.004), l = Math.hypot(a - c, b - d) || 1, nx = -(b - d) / l, ny = (a - c) / l; A.push([x + nx * r, y + ny * r]); B.unshift([x - nx * r, y - ny * r]) } return [A, B] }
  const daGiac = (q) => 'M' + q.map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', VONG = (s) => (u) => [tron(-62, 62, u), -64 - 6 * u + s * 4 * u * (1 - u)]
  Object.assign(NHAN_VAT, {
    daythung: vat('Dây thừng', 124, 90, daGiac(ongDay(VONG(44), 9).flat()), { x: 11, y: -24, to: 1.6 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: vach('M0 0', THUNG_DAM, 2.8), song: (g, t) => { const P = DO_CANH.duongDay(t); let d = ''; for (let i = 1; i < 23; i++) { const u = i / 23; if (Math.abs(u - 0.5) < 0.12) continue; const [x, y] = P(u - 0.012), [a, b] = P(u + 0.012), l = Math.hypot(a - x, b - y) || 1, nx = (-(b - y) / l) * 8, ny = ((a - x) / l) * 8; d += `M${f(x + nx)} ${f(y + ny)}Q${f((x + a) / 2 + nx * 0.2)} ${f((y + b) / 2 + ny * 0.2 - 1)} ${f(a - nx)} ${f(b - ny)}` } g.firstChild.setAttribute('d', d) } }], { mau: { mau: THUNG }, mauMat: M.muc }),
  })
  DO_CANH.duongDay = () => VONG(44)
  Object.assign(CANH, {
    索: {
      lon: 4.6, dat: 880, vai: { day: { ai: 'daythung', x: 632 }, muc: { x: 276, lon: 0.96 } },
      dien: ['1 muc nhin day', '1.1 day nhin muc', '1.35 muc mat ngu 0.9', '1.95 day mat tron 1.1', '2.6 muc nhin day', '3.6 day nhin ta', '3.7 muc nhin ta', '3.75 muc chop', '4.3 muc nhin day', '4.4 day nhin muc', '4.55 muc mat ngu 1.1', '5.1 day mat tron 0.9', '6.2 day mat vui 1.1', '6.2 muc nhin ta', '6.3 muc mat vui 1', '6.5 day nhin ta'],
      cang: (ta) => muot((ta - 1.35) / 0.55) * (1 - muot((ta - 3.1) / 0.55)) + muot((ta - 4.55) / 0.4) * (1 - muot((ta - 6.95) / 0.5)), // căng tới đâu
      bat: (ta) => 17 * rung(ta, 1.88, 33, 2.6) + 23 * rung(ta, 4.93, 36, 2.1), // bật rung
      tayX(ta) { return 430 - 52 * this.cang(ta) },
      duong(ta, m, p) { const c = this.cang(ta), A = m.vaoRieng(p, [this.tayX(ta) - 34, 738 - 10 * c]), B = m.vaoRieng(p, [884, 622]), s = 44 * (1 - c), b = this.bat(ta); return (u) => [tron(A[0], B[0], u), tron(A[1], B[1], u) + s * 4 * u * (1 - u) + b * S(u * PI) * 0.72 + b * 0.35 * S(u * 3 * PI)] },
      sua(the, ta, vai) { const p = the.muc, c = this.cang(ta), r = rung(ta, 1.88, 33, 3) + rung(ta, 4.93, 36, 2.6); the.day.nhinRot = 0; the.day.dat = 0; p.rot -= 12 * c; p.dx -= 3 * c + r * 0.8; const g = (12 * c * PI) / 180; p.chan = (i, [x, y]) => [x + 9 * c, y + x * S(g) * 0.85]
        for (const [t, X, k] of [['T', 4, 0.8], ['P', 50, 0.7]]) tayToi(vai, the, 'muc', t, [this.tayX(ta) + X, 738 - 10 * c + (t === 'P' ? 14 * (1 - c) - 6 : 2)], len(ta, 0.7, 0.35) * (1 - muot((ta - 7.5) / 0.3)), { k, tr: t === 'T' ? 1 : 0 }) },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'); g.innerHTML = '<ellipse class="dat" cx="916" cy="884" rx="70" ry="11"/>' + mien(goc([[876, 526, 14], [954, 526, 14], [960, 886, 6], [870, 886, 6]]), GO) + E(915, 530, 36, 11, GO_NHAT) + vach('M902 700V790M932 730V850', GO_DAM, 6)
        tr.innerHTML = [0, 1].map((i) => hop(862, 584 + i * 44, 968, 630 + i * 44, 20, THUNG) + vach(`M884 ${590 + i * 44}l-8 34M912 ${590 + i * 44}l-8 34M940 ${590 + i * 44}l-8 34`, THUNG_DAM, 10)).join('')
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.day.m, P = this.duong(ta, m, the.day); for (const e of [g, tr]) { e.setAttribute('transform', `translate(915 884) scale(${f(h * 100) / 100}) translate(-915 -884)`); e.style.opacity = h > 0.02 ? 1 : 0 }
          DO_CANH.duongDay = () => P; doiThan(m, daGiac(ongDay(P, 9).flat())); const [a, b] = P(0.5); doiMat(m, [[a - 11, b + 0.5], [a + 11.5, b + 0.2]])
        }
      },
    },
  })

  /* ================= 网: kéo lưới ================= */
  const conCaNho = (x, y, g, k, m, mat = M.muc) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${k})">${mien(outline([[-20, 0], [-10, -9], [4, -9], [16, -2, 0.6], [27, -10, 0.4], [25, 0, 0.6], [27, 10, 0.4], [16, 2, 0.6], [4, 9], [-10, 9]]), m)}${cham(-11, -2, 2.1, mat)}</g>`
  Object.assign(NHAN_VAT, {
    luoica: vat('Cái lưới', 128, 134, outline([[-7, -133, 0.5], [7, -133, 0.5], [9, -122, 0.6], [30, -106], [54, -78], [63, -44], [46, -13], [0, 0], [-46, -13], [-63, -44], [-54, -78], [-30, -106], [-9, -122, 0.6]]), { x: 15, y: -91, to: 1.65 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -30], ve: '<g></g>', song: (g, t) => { const L = [[-34, -52, 20, 1, M.cam], [32, -56, 160, 1, M.nghe], [0, -62, -12, 0.95, M.lam], [-40, -30, -24, 1, M.lam], [36, -30, 204, 1, M.cam], [-2, -38, 172, 1.05, M.hong], [-16, -14, 14, 1, M.nghe], [22, -12, 190, 0.95, M.lam]]; g.innerHTML = L.map(([x, y, a, k, m], i) => conCaNho(x, y + 1.5 * S(t * 2 + i), a + 9 * S(t * 11 + i * 2) * Math.max(0, S(t * 1.7 + i * 1.3)), k, m)).join('') } },
      { lop: 'ao', thu: 1, goc: [0, -60], ve: vach(Array.from({ length: 9 }, (_, i) => { const k = i - 4; return `M${k * 2}-126Q${k * 17 + 14}-70 ${k * 13 + 26} 4M${k * 2}-126Q${k * 17 - 14}-70 ${k * 13 - 26} 4` }).join(''), '#37696b', 1.9) },
      { lop: 'than', thu: 2, goc: [0, -124], ve: hop(-10, -128, 10, -118, 4, M.cam) },
    ], { mau: { mau: '#bcd2cd' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    网: {
      lon: 3.35, dat: 640, D: 8.4, vai: { muc: { x: 196, y: 470, lon: 0.98 }, luoi: { ai: 'luoica', x: 700 } }, BIEN: 742,
      dien: ['1 muc nhin luoi', '1.05 luoi nhin len', '1.3 muc mat ngu 0.4', '2 muc mat ngu 0.4', '2.7 muc mat ngu 0.4', '3.4 luoi nhin ta', '3.45 luoi mat vui 1', '3.5 muc mat vui 1', '4.75 luoi mat tron 0.9', '4.75 luoi nhin len', '4.8 muc nhin len', '5.2 luoi nhin trai', '5.4 muc nhin xuong', '5.7 luoi nhin xuong', '6.2 luoi nhin ta', '6.3 luoi mat vui 1.1', '6.3 muc nhin ta', '6.5 muc mat vui 1'],
      keo: (ta) => (muot((ta - 1.25) / 0.5) + muot((ta - 1.95) / 0.5) + muot((ta - 2.65) / 0.55)) / 3,
      sua(the, ta, vai) {
        const k = this.keo(ta), L = the.luoi, p = the.muc, co = [1.25, 1.95, 2.65].reduce((a, b) => a + xung(ta, b, b + 0.6), 0); L.dy += (250 * (1 - k)) / 3.35; L.dat = 0; L.nhinRot *= 0.4; L.rot += 3.2 * S((ta - 1.2) * 2.6) * kep((ta - 1.2) / 0.5) * (1 - 0.6 * muot((ta - 4) / 2)); L.q -= 0.05 * co
        p.rot -= 9 * co + 4 * len(ta, 1, 0.4) * (1 - len(ta, 7, 0.6)); p.dx -= 2 * co; const z = len(ta, 0.7, 0.35) * (1 - muot((ta - 7.9) / 0.3)); tayToi(vai, the, 'muc', 'T', [306 - 36 * co, 330 + 32 * co], z, { k: 0.5, tr: 1 }); tayToi(vai, the, 'muc', 'P', [348 - 40 * co, 300 + 36 * co], z, { k: 0.7 }); this.H = [348 - 40 * co, 300 + 36 * co]; this.T = [306 - 36 * co, 330 + 32 * co]
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), day = x.el(x.sau, 'path', { fill: 'none', stroke: GO_DAM, 'stroke-width': 8, 'stroke-linecap': 'round' }), tr = x.el(x.truoc, 'g'), B = this.BIEN
        s.innerHTML = mien('M94 490H136V1030H94Z', GO_DAM) + mien('M330 490H372V1030H330Z', GO_DAM) + vach('M396 480L690 74', GO, 24) + mien(goc([[-20, 468, 0], [430, 468, 8], [430, 508, 8], [-20, 508, 0]]), GO)
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.luoi.m, K = m.raSan(the.luoi, [0, -130]), w = (X, a, v, i) => S(X * 0.0135 + ta * v + i) * a, k = this.keo(ta); s.style.opacity = day.style.opacity = h
          day.setAttribute('d', `M${f(this.T[0])} ${f(this.T[1])}L${f(this.H[0])} ${f(this.H[1])}L700 66L${f(K[0])} ${f(K[1])}`)
          const song = (y, a, v, i) => { let d = `M-10 1034L-10 ${f(y + w(-10, a, v, i))}`; for (let X = 24; X <= 1044; X += 34) d += `L${X} ${f(y + w(X, a, v, i))}`; return d + 'L1044 1034Z' }
          let giot = ''; if (ta > 1.5 && ta < 6) for (let i = 0; i < 6; i++) { const u = (((ta * 1.5 + i * 0.37) % 1) + 1) % 1, X = 610 + ((i * 61) % 180), y0 = m.raSan(the.luoi, [0, -8])[1], o = kep((ta - 1.5) / 0.3) * kep((6 - ta) / 1); if (y0 < B - 20) giot += `<g opacity="${f(o * 10) / 10}">${cham(X, f(tron(y0 - 14, B, u * u)), f(7 * (1 - u * 0.3)), '#6fa8c9')}</g>` }
          // Một con cá nhỏ nhảy tót ra khỏi lưới, lộn một vòng về biển.
          const u = (ta - 4.75) / 0.95, ca = u > 0 && u < 1 ? conCaNho(tron(690, 500, u), tron(330, B + 30, u * u) - S(u * PI) * 170, 30 - 250 * u, 4, M.son) : '', toe = (ta - 5.62) / 0.45, nuoc = toe > 0 && toe < 1 ? [-1.3, -0.6, 0.6, 1.3].map((q) => cham(f(506 + q * 52 * toe), f(B - S(toe * PI) * (80 - Math.abs(q) * 26)), f(11 * (1 - toe * 0.6)), '#a9cfe0')).join('') : ''
          tr.innerHTML = `<g opacity="${h}" transform="translate(0 ${f(300 * (1 - h))})">` + ca + giot + nuoc + mien(song(B, 9, 1.7, 0), '#7fb3d0') + mien(song(B + 44, 11, -1.3, 2), M.lam) + mien(song(B + 130, 11, 1.1, 4), '#477ba3') + '</g>'
        }
      },
    },
  })

  /* ================= 棒: gậy bóng chày ================= */
  Object.assign(NHAN_VAT, {
    gaybong: vat('Gậy bóng chày', 30, 134, outline([[-7, 0, 0.6], [7, 0, 0.6], [8, -5, 0.5], [4.500, -9, 0.4], [5, -40], [12, -78], [15, -108], [12.500, -128], [0, -134], [-12.500, -128], [-15, -108], [-12, -78], [-5, -40], [-4.500, -9, 0.4], [-8, -5, 0.5]]), { x: 7, y: -102, to: 1.4 }, () => [
      { lop: 'than', thu: 0, goc: [0, -20], ve: mien('M-4.800-8H4.800L5.200-40Q0-42-5.200-40Z', M.cham) + vach('M-4.600-14L4.600-18M-4.700-23L4.700-27M-4.900-32L4.900-36', '#6f94bb', 1.8) }, { lop: 'ao', thu: 1, goc: [0, -80], ve: vach('M-20-74Q0-70 20-74', GO, 3) + vach('M6-122Q9-112 8.500-98', '#ecd0a0', 2.6) },
    ], { mau: { mau: '#d9a75f' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    棒: {
      lon: 4.5, dat: 890, vai: { gay: { ai: 'gaybong', x: 452, y: 660 }, muc: { x: 296 } }, DANH: 2.12,
      dien: ['1 muc nhin phai', '1.1 gay nhin phai', '1.75 muc mat ngu 0.4', '2.1 gay mat tron 1.2', '2.3 muc nhin phai', '2.5 muc nhin len', '2.9 muc mat tron 0.7', '3.7 muc mat vui 1.2', '3.75 muc nhay 2 18', '3.8 gay mat vui 1.3', '5.3 muc nhin ta', '5.4 gay nhin ta', '6.4 gay mat vui 0.8'],
      goc(ta) { const da = khoang(ta, 1.35, 2.1, 0.45), v = kep((ta - 1.98) / 0.14), q = nay((ta - 2.1) / 0.3), ve = muot((ta - 2.95) / 0.6), n = S(ta * 6) * 3 * khoang(ta, 0.8, 1.6, 0.25); return tron(16 + n - 30 * da * (1 - v), 92, v) + 8 * q * (1 - ve) - 76 * ve },
      sua(the, ta, vai) {
        const g = this.goc(ta), v = kep((ta - 1.98) / 0.14) * (1 - muot((ta - 2.95) / 0.6)), da = khoang(ta, 1.35, 2.1, 0.45) * (1 - v), p = the.muc, G = the.gay; p.rot += -6 * da + 11 * v; p.dx += -3 * da + 5 * v; const X = 452 + 26 * v - 10 * da, Y = 752; neo(vai.gay.m, G, [0, -16], [X, Y], g); G.dat = 0; G.dau = -g * 0.75
        for (const [t, y] of [['T', -11], ['P', -26]]) tayToi(vai, the, 'muc', t, vai.gay.m.raSan(G, [0, y]), len(ta, 0.55, 0.35) * (1 - muot((ta - 7.5) / 0.3)), { k: t === 'T' ? 0.35 : 0.6, tr: t === 'T' ? 1 : 0 })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), bong = (X, Y, r, a) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(a)})">${cham(0, 0, f(r), M.trang)}${vach(`M${f(-r * 0.62)} ${f(-r * 0.72)}Q${f(-r * 0.12)} 0 ${f(-r * 0.62)} ${f(r * 0.72)}M${f(r * 0.62)} ${f(-r * 0.72)}Q${f(r * 0.12)} 0 ${f(r * 0.62)} ${f(r * 0.72)}`, M.son, f(r * 0.1))}</g>`
        return (ta, the) => {
          const T = this.DANH, a = (ta - 1.55) / (T - 1.55), b = (ta - T) / 0.75; let s = '', t = ''
          if (a > 0 && a < 1) { const X = tron(1110, 872, a), Y = tron(560, 752, a) - S(a * PI) * 26; s += [-22, 6, 34].map((o) => vach(`M${f(X + 62)} ${f(Y - 14 + o)}h${f(70 + o)}`, M.trang, 8)).join(''); t += bong(X, Y, 44, -ta * 300) }
          if (b > 0 && b < 1) { const X = tron(872, 900, b), Y = tron(752, 128, 1 - (1 - b) ** 1.5); s += vach(`M${f(tron(868, X, 0.55))} ${f(tron(758, Y, 0.55))}L${f(X)} ${f(Y)}`, M.trang, f(16 * (1 - b))); t += bong(X, Y, 44 * (1 - 0.86 * b), ta * 700) }
          const w = kep((ta - 1.99) / 0.13) * (1 - kep((ta - 2.16) / 0.25)); if (w > 0.02) { const m = x.vai.gay.m, [cx, cy] = m.raSan(the.gay, [0, -16]), g1 = this.goc(ta) - 4, g0 = Math.max(-10, g1 - 78 * w), P = (r, d) => { const q = (d * PI) / 180; return `${f(cx + S(q) * r)} ${f(cy - C(q) * r)}` }; let d = `M${P(515, g1)}`; for (let i = 1; i <= 10; i++) d += `L${P(515, tron(g1, g0, i / 10))}`; for (let i = 10; i >= 0; i--) d += `L${P(tron(300, 515, (i / 10) ** 0.7), tron(g1, g0, i / 10))}`; s += mien(d + 'Z', M.trang, `opacity="${f(0.85 * w * 10) / 10}"`) }
          const cu = (ta - T) / 0.3; if (cu > 0 && cu < 1) t += [0, 60, 120, 180, 240, 300].map((q) => { const c = C((q * PI) / 180), e = S((q * PI) / 180); return vach(`M${f(860 + c * (54 + 40 * cu))} ${f(748 + e * (54 + 40 * cu))}L${f(860 + c * (62 + 74 * cu))} ${f(748 + e * (62 + 74 * cu))}`, M.nghe, f(13 * (1 - cu))) }).join('')
          const l = xung(ta, 2.82, 3.5); t += sao(900, 122, 58 * l, M.trang); g.innerHTML = s; tr.innerHTML = t
        }
      },
    },
  })

  /* ================= 尺: thước đo ================= */
  Object.assign(NHAN_VAT, {
    thuoc: vat('Cái thước', 44, 172, goc([[-22, -172, 5], [22, -172, 5], [22, 0, 4], [-22, 0, 4]]), { x: 9.5, y: -149, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [-20, -60], ve: vach(Array.from({ length: 23 }, (_, i) => `M-22 ${-6 - i * 5.4}h${i % 5 ? 7 : 15}`).join(''), '#6b4a16', 1.9) }, { lop: 'than', thu: 1, goc: [6, -60], ve: [1, 2, 3, 4].map((n) => `<text x="7" y="${f(-6 - n * 27 + 5)}" text-anchor="middle" font-size="15" fill="#6b4a16">${n}0</text>`).join('') },
    ], { mau: { mau: '#e9b949' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    尺: {
      lon: 4.5, dat: 888, D: 8.4, vai: { thuoc: { x: 548 }, muc: { x: 806, lon: 0.98 }, em: { ai: 'emtrai', x: 296, lon: 1.2 } },
      dien: ['1 muc nhin em', '1.1 em nhin muc', '1.2 thuoc nhin em', '2.4 muc nhin thuoc', '2.7 em nhin len', '3.4 em mat vui 1.5', '3.75 thuoc mat tron 1', '3.6 muc mat tron 0.9', '3.7 muc nhin thuoc', '4.6 muc nhin em', '4.9 muc nhin xuong', '5.35 em nhin ta', '5.4 em mat tron 0.6', '5.6 muc mat vui 1.2', '5.7 thuoc nhin ta', '5.8 thuoc mat vui 1.2', '6.1 em mat vui 1.2', '6.9 muc nhin ta', '7 em nhin ta'],
      kieng: (ta) => 14 * nay((ta - 3.2) / 0.5) * (1 - muot((ta - 5.25) / 0.22)), // em kiễng tới đâu
      sua(the, ta, vai) { const h = this.kieng(ta), e = the.em; kieng(e, h); e.rot += S(ta * 13) * 1.8 * khoang(ta, 3.6, 5.2, 0.3); e.q += 0.1 * rung(ta, 5.42, 18, 7); the.thuoc.nhinRot *= 0.3; the.thuoc.gx *= 0.55; const y = this.thanh(ta, vai, the); tayToi(vai, the, 'muc', 'T', [640, y + 4], len(ta, 0.7, 0.4) * (1 - muot((ta - 7.8) / 0.35)), { k: 0.5 }) },
      thanh(ta, vai, the) { const m = vai.em.m, y = m.raSan(the.em, [2, -114])[1] - 13, tha = muot((ta - 1.35) / 0.6); return tron(316, y, tha) },
      dung(x) { const g = x.el(x.truoc, 'g'); g.innerHTML = hop(-352, -13, 92, 13, 8, M.cham) + hop(-66, -26, 66, 26, 9, M.cham) + vach('M-54 0H40', '#6f94bb', 6); const ng = x.el(x.truoc, 'path', { fill: 'var(--muc)' }), m = x.vai.muc.m; return (ta, the, { hien }) => { const h = kep(hien), y = this.thanh(ta, x.vai, the); g.setAttribute('transform', `translate(548 ${f(y)}) scale(${f(h * 100) / 100})`); g.style.opacity = h > 0.02 ? 1 : 0; const q = the.muc.tay.T, k = len(ta, 1, 0.1) * (1 - len(ta, 7.7, 0.1)); ng.style.display = k > 0.5 ? '' : 'none'; const P = m.raSan(the.muc, q.c); ng.setAttribute('d', outline([[P[0] - 34, P[1] - 3], [P[0] - 12, P[1] - 19], [P[0] + 14, P[1] - 14], [P[0] + 14, P[1] + 14], [P[0] - 12, P[1] + 17]])) } },
    },
  })

  /* ================= 轮: bánh xe ================= */
  const lan = (t) => 420 * Math.max(0, t - 1.35) // độ
  const banhXe = (m, d, n) => cham(0, 0, 25, m) + cham(0, 0, 15.5, d) + [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${vach('M0 0V-12.500', n, 4.6)}</g>`).join('') + cham(0, 0, 4.6, n)
  Object.assign(NHAN_VAT, {
    xeoto: vat('Xe ô tô', 156, 92, outline([[-74, -26, 0.5], [-77, -44], [-70, -56, 0.6], [-46, -61, 0.4], [-28, -86, 0.6], [-10, -92], [18, -91], [32, -84, 0.6], [48, -60, 0.4], [70, -54, 0.7], [78, -40], [76, -20, 0.6], [68, -16, 0.4], [-68, -16, 0.4]]), { giua: 2, x: 13, y: -43, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -70], ve: mien(outline([[-35, -62, 0.3], [-23, -80, 0.6], [-8, -85], [-2, -85, 0.4], [-2, -62, 0.3]]), '#cfe4ea') + mien(outline([[5, -62, 0.3], [5, -85, 0.4], [16, -84], [27, -78, 0.6], [38, -62, 0.3]]), '#cfe4ea') },
      { lop: 'than', thu: 1, goc: [0, -20], ve: mien(goc([[-79, -26, 4], [79, -26, 4], [77, -15, 4], [-77, -15, 4]]), '#3d6d92') + E(73, -43, 4, 6, '#f6d488') + E(-73.5, -45, 3, 5.5, M.cam) },
      ...[-45, 45].flatMap((x, i) => [{ lop: 'than', thu: 2, goc: [x, -25], ve: cham(x, -25, 30, '#33597a') + `<g transform="translate(${x} -25)"><g>${banhXe(M.muc, M.bac, '#6f6a62')}</g></g>`, song: (g, t) => g.lastChild.firstChild.setAttribute('transform', `rotate(${f(lan(t))})`) },
        { lop: 'than', thu: 3, goc: [x, -25], sang: nhapDo(2.5, 6.9), ve: `<g transform="translate(${x} -25)"><g>${banhXe(M.son, '#f0c0b4', M.son)}</g></g>`, song: (g, t) => g.firstChild.firstChild.setAttribute('transform', `rotate(${f(lan(t))})`) }]),
    ], { mau: { mau: M.lam } }),
  })
  Object.assign(CANH, {
    轮: {
      lon: 4.05, dat: 812, vai: { xe: { ai: 'xeoto', x: 664 }, muc: { x: 206, lon: 1.02 } },
      dien: ['1 muc nhin xe', '1.1 xe nhin muc', '1.5 xe nhin ta', '1.6 xe mat vui 0.8', '2.1 muc nhin ta', '2.35 muc tay P chixuong 0.35', '2.4 xe nhin xuong', '3.4 muc nhin xe', '4.2 xe nhin ta', '4.4 muc nhin ta', '4.6 muc mat vui 1', '5.6 xe mat vui 1.1', '7 muc tay P nghi 0.35', '7 xe nhin ta'],
      sua(the, ta) { const k = khoang(ta, 1.35, 7.4, 0.4), p = the.xe; p.dy -= Math.abs(S(ta * 9)) * 0.9 * k; p.rot += (S(ta * 9) * 0.35 - 1.2 * xung(ta, 1.35, 1.9)) * k; const c = kep((ta - 2.75) / 0.3) * kep((6.9 - ta) / 0.2); the.muc.rot += 4 * c; const q = the.muc.tay.P, n = Math.max(0, S((ta - 2.9) * 4.2)) ** 3; q.c = [q.c[0] + 5 * n * c, q.c[1] + 3 * n * c] },
      dung(x) { const g = x.el(x.sau, 'g'); return (ta, the, { hien }) => { const k = khoang(ta, 1.4, 7.3, 0.3) * kep(hien); let d = ''; for (let i = 0; i < 6; i++) { const X = 1080 - ((((i * 197 + lan(ta) * 1.75) % 1180) + 1180) % 1180); d += `M${f(X)} ${826 + (i % 2) * 30}h${70 + (i % 3) * 30}` } g.innerHTML = vach(d, '#c9b893', 8, `opacity="${f(k * 10) / 10}"`) } },
    },
  })

  /* ================= 环: chiếc nhẫn ================= */
  const vongNhan = (r) => `M0 ${-37 - r}A${r} ${r} 0 1 1-0.100 ${-37 - r}Z`, NHAN_DO = 'M-16-68C-30-62-37.500-50-37.500-37A37.500 37.500 0 0 0 37.500-37C37.500-50 30-62 16-68L30-96L16-114H-16L-30-96Z', TIM = 'M0 40C-46 8-56-14-44-34C-32-52-8-48 0-28C8-48 32-52 44-34C56-14 46 8 0 40Z'
  Object.assign(NHAN_VAT, {
    chiecnhan: vat('Chiếc nhẫn', 76, 114, 'M-15-68C-30-62-37.500-50-37.500-37C-37.500-16-21 0.500 0 0.500C21 0.500 37.500-16 37.500-37C37.500-50 30-62 15-68L31-94L17-114L-17-114L-31-94Z', { x: 11, y: -93, to: 1.75 }, () => [
      { lop: 'than', thu: 0, goc: [0, -37], ve: `<path fill-rule="evenodd" fill="${M.nghe}" d="${vongNhan(37.5)}${vongNhan(26.5)}"/>` + vach('M-31-44A32 32 0 0 0-24-16', '#f6d488', 3.4) },
      { lop: 'than', thu: 1, goc: [0, -80], ve: mien(goc([[-17, -114, 2], [17, -114, 2], [32, -94, 2], [0, -58, 2], [-32, -94, 2]]), '#a9dbe6') + mien('M-17-114L-32-94H-13ZM17-114L32-94H13Z', '#c9ebf2') + mien('M-6-77L0-59L6-77Z', '#7fc0d0') + vach('M-13-66L-4-60M13-66L4-60', NGHE_DAM, 4.6) },
    ], { mau: { mau: M.nghe }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    环: {
      lon: 4.35, dat: 880, D: 8.2, vai: { muc: { x: 222 }, coay: { x: 764 }, nhan: { ai: 'chiecnhan', x: 452, y: 700, lon: 0.6 } },
      dien: ['1 muc nhin nhan', '1 coay nhin nhan', '1.1 nhan nhin ta', '1.5 muc nhin coay', '1.7 coay giatminh', '2 muc nhun 0.8', '2.2 coay tay T xoe 0.3', '2.6 nhan nhin phai', '3.5 nhan mat tron 0.6', '4 coay nhin nhan', '4.15 nhan mat vui 1.6', '4.2 coay mat vui 1.7', '4.3 muc mat vui 1.6', '4.3 coay nhay 2 16', '6.2 coay nhin muc', '6.3 muc nhin coay', '7 coay nhin ta', '7.1 muc nhin ta', '7 nhan nhin ta'],
      tayCo: (ta) => muot((ta - 2.2) / 0.5) * (1 - muot((ta - 7.7) / 0.35)),
      sua(the, ta, vai) {
        const quy = khoang(ta, 1.75, 4.2, 0.4), p = the.muc, c = the.coay, z = this.tayCo(ta), deo = muot((ta - 2.95) / 0.75), T = [450, 640 + c.dy * 4]; p.q += 0.13 * quy; p.rot += 5 * quy; this.T = T; giauTay(c, 'T')
        const giu = nay((ta - 0.6) / 0.4), nhac = khoang(ta, 1.2, 2.9, 0.5), tay = [452, 700 - 40 * nhac], D = [532, 706 + c.dy * 4], n = the.nhan, X = tron(tay[0], D[0], deo), Y = tron(tay[1], D[1], deo); n.dx += (X - 452) / vai.nhan.m.s; n.dy += (Y - 700) / vai.nhan.m.s; n.dat = 0; n.nhinRot *= 0.4; n.rot += tron(4, -5, deo); n.hien = tron(1, 0.86, deo)
        tayToi(vai, the, 'muc', 'P', [X - 26, Y - 12], giu * (1 - muot((ta - 3.75) / 0.4)), { k: 0.6 })
      },
      dung(x) {
        const coT = tayTren(x, 'coay', 'T'), tr = x.el(x.truoc, 'g'), v = x.el(tr, 'g'), tim = x.el(tr, 'g'); v.innerHTML = `<path fill="${M.nghe}" d="M-14-71.500A37.500 37.500 0 0 0 0 0.500V-10.500A26.500 26.500 0 0 1-10-61.500Z"/>` + vach('M-31-44A32 32 0 0 0-24-16', '#f6d488', 3.4); tim.innerHTML = mien(TIM, M.son)
        return (ta, the) => { coT(the, this.T, nay((ta - 0.5) / 0.35) * 0.35 * (1 - muot((ta - 7.8) / 0.3)) + 0.65 * this.tayCo(ta), [-4, 9]); const m = x.vai.nhan.m, trong = ta > 0.5 && ta < 7.85; doiThan(m, trong ? 'M0 0' : m.D); v.style.display = ta > 2.95 && ta < 7.7 ? '' : 'none'; theo(v, m, the.nhan, ta, 8.2); const k = Math.min(nay((ta - 4.15) / 0.45), muot((7.6 - ta) / 0.35)), dap = 1 + 0.09 * Math.max(0, S((ta - 4.6) * 5.2)) ** 2; tim.style.display = k > 0.01 ? '' : 'none'; tim.setAttribute('transform', `translate(512 ${f(tron(420, 268, kep(k)) + 8 * S(ta * 2))}) scale(${f(Math.max(0, k) * 2.1 * dap * 100) / 100}) rotate(${f(5 * S(ta * 2.4))})`) }
      },
    },
  })


  /* ================= 牌, 板: biển hiệu và bảng thông báo ================= */
  const DEN = [...Array.from({ length: 11 }, (_, i) => [-65 + i * 13, -87]), ...[0, 1, 2, 3, 4].map((i) => [70, -76 + i * 14.5]), ...Array.from({ length: 11 }, (_, i) => [65 - i * 13, -7]), ...[0, 1, 2, 3, 4].map((i) => [-70, -18 - i * 14.5])]
  Object.assign(NHAN_VAT, {
    bienhieu: vat('Biển hiệu', 156, 94, goc([[-78, -94, 12], [78, -94, 12], [78, 0, 12], [-78, 0, 12]]), { giua: -27, x: 14, y: -49, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, -47], ve: hop(-62, -80, 62, -15, 7, '#2b4a6b') },
      { lop: 'than', thu: 1, goc: [29, -40], ve: vach('M41-49L54-73M46-48L59-71', GO_NHAT, 3) + mien('M8-45C9-62 20-68 30-68C40-68 50-61 51-45Z', M.trang) + mien('M4-46H55C54-32 45-24 39-22H20C14-24 5-32 4-46Z', M.son) + vach('M11-38.500Q29.500-33.500 48-38.500', M.trang, 2.4) },
      { lop: 'than', thu: 2, goc: [0, -47], ve: DEN.map(([x, y]) => cham(f(x), f(y), 3.4, '#a8701c')).join(''), song: (g, t) => { const n = Math.floor(t * 7); [...g.children].forEach((e, i) => { const k = t > 2.35 && (t < 3 ? Math.floor(t * 9) % 2 === 0 : (i + 400 - n) % 4 < 2); e.setAttribute('fill', k ? '#fff6d2' : '#a8701c'); e.setAttribute('r', k ? 4.2 : 3.3) }) } },
    ], { mau: { mau: M.nghe }, mauMat: M.trang }),
    bangtin: vat('Bảng thông báo', 156, 106, goc([[-78, -106, 5], [78, -106, 5], [78, 0, 5], [-78, 0, 5]]), { x: 14, y: -56, to: 1.8 }, () => [
      { lop: 'than', thu: 0, goc: [0, -53], ve: hop(-69, -97, 69, -9, 2, '#d2a871') + [[-52, -84], [-20, -90], [30, -86], [58, -60], [-60, -46], [-24, -24], [20, -18], [52, -26], [2, -78], [-36, -66], [36, -48]].map(([x, y]) => cham(x, y, 1.5, '#b3864f')).join('') },
    ], { mau: { mau: GO_DAM }, mauMat: M.muc }),
  })
  /** Đu đưa quanh điểm treo cách gốc h đơn vị. */
  const duDua = (p, h, a) => { const q = (a * PI) / 180; p.rot += a; p.nhinRot = 0; p.dx -= h * S(q); p.dy -= h - h * C(q); p.dat = 0 }
  Object.assign(CANH, {
    牌: {
      lon: 3.95, dat: 908, vai: { muc: { x: 400, lon: 0.87 }, bien: { ai: 'bienhieu', x: 512, y: 512 } }, TREO: 1.9,
      dien: ['1 muc nhin len', '1.1 bien nhin xuong', '1.45 muc mat ngu 0.45', '1.9 bien mat tron 0.5', '2.2 muc nhin len', '2.5 bien nhin ta', '2.7 bien mat vui 1.4', '2.6 muc mat tron 0.6', '3.4 muc nhin ta', '3.5 muc mat vui 1.2', '4.7 bien nhin xuong', '4.9 muc nhin len', '5.8 bien nhin ta', '6 muc nhin ta', '6.1 bien mat vui 1'],
      nang: (ta) => (1 - nay((ta - 1.5) / 0.38)) * 78, // còn phải nâng bao nhiêu nữa mới tới móc
      sua(the, ta, vai) {
        const n = Math.max(-6, this.nang(ta)), b = the.bien, p = the.muc, da = xung(ta, 1.15, 1.55), giu = len(ta, 0.55, 0.3) * (1 - muot((ta - 2.2) / 0.4)); b.dy += (n + 16 * da) / 3.95; b.rot -= 4 * kep(n / 78); b.nhinRot = 0; b.dat = 0
        if (ta > this.TREO) duDua(b, 112, 7.5 * Math.exp(-(ta - this.TREO) * 0.75) * S((ta - this.TREO) * 5.2)); p.q += (0.15 * kep(n / 78) + 0.05 * da) * kep(ta / 0.3); kieng(p, 8 * khoang(ta, 1.55, 2.4, 0.25))
        for (const [t, X] of [['T', -46], ['P', 34]]) tayToi(vai, the, 'muc', t, vai.bien.m.raSan(b, [X, 1]), giu, { k: 0.5 })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), xich = x.el(x.sau, 'g'), SAT = '#4b4a46'; g.innerHTML = mien('M946-10H1040V1260H946Z', '#cfbd98') + hop(214, 60, 956, 80, 9, SAT) + hop(926, 40, 950, 176, 6, SAT) + vach('M934 160Q880 150 862 80', SAT, 11) + cham(214, 70, 15, SAT)
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.bien.m, moc = kep((ta - this.TREO + 0.06) / 0.06); g.setAttribute('transform', `translate(0 ${f(-190 * (1 - h))})`); xich.style.opacity = h > 0.9 ? 1 : 0
          xich.innerHTML = [-52, 52].map((X) => { const A = [512 + X * 3.95, 74], Q = m.raSan(the.bien, [X, -90]), B = [tron(A[0] + S(ta * 5 + X) * 4, Q[0], moc), tron(142, Q[1], moc)]; return [0, 1, 2, 3].map((i) => { const u = (i + 0.5) / 4; return `<ellipse cx="${f(tron(A[0], B[0], u))}" cy="${f(tron(A[1], B[1], u))}" rx="${i % 2 ? 4 : 8}" ry="12" fill="none" stroke="${SAT}" stroke-width="5"/>` }).join('') }).join('')
        }
      },
    },
    板: {
      lon: 4.35, dat: 900, D: 8.8, vai: { bang: { ai: 'bangtin', x: 640, y: 676 }, muc: { x: 206, lon: 0.94 } }, TREO: 1.85,
      dien: ['1 muc nhin bang', '1.1 bang nhin len', '1.85 bang mat tron 0.4', '2.3 bang nhin muc', '2.45 muc nhin bang', '3 bang nhin trai', '3.4 bang nhin phai', '4.05 bang nhin ta', '4.9 muc giatminh', '5.1 bang nhin len', '5.2 bang nhin muc', '5.9 bang nhin ta', '6 muc nhin ta', '6.2 bang mat vui 1.2', '6.3 muc mat vui 1.2', '7.7 muc nhin bang'],
      // Từng tờ giấy: [giây bay đi, x, y, rộng, cao, nghiêng, màu, màu ghim]. Tờ cuối ghim nhầm vào mắt bảng rồi phải dời.
      TO: [[2.4, -47, -70, 32, 38, -4, M.trang, M.cham], [2.95, 46, -72, 34, 30, 5, '#f3d27a', M.ngoc], [3.5, 45, -30, 28, 34, -5, M.trang, M.cham], [4.1, -46, -24, 32, 22, 4, '#a9cfe0', M.cam], [4.6, -14, -56, 25, 25, -7, M.hongNhat, M.tia]],
      /** Chỗ của tờ giấy cuối: từ mắt bảng dời xuống dưới. */
      toCuoi: (ta) => { const d = muot((ta - 5.42) / 0.35); return [tron(-14, 2, d), tron(-56, -24, d) - 5 * S(d * PI), tron(-7, 3, d)] },
      sua(the, ta, vai) {
        const b = the.bang, p = the.muc, n = 1 - nay((ta - 1.35) / 0.45), giu = len(ta, 0.55, 0.3) * (1 - muot((ta - 1.95) / 0.35)), doi1 = khoang(ta, 5.15, 6.05, 0.25); b.dy += (190 * n) / 4.35; b.rot -= 6 * kep(n); b.nhinRot = 0; b.dat = 0; if (ta > this.TREO) duDua(b, 130, 3.6 * Math.exp(-(ta - this.TREO) * 1.3) * S((ta - this.TREO) * 6))
        p.rot += -4 * giu * (1 - n) + 6 * doi1; kieng(p, 10 * doi1)
        for (const [a] of this.TO) { b.rot += 0.7 * rung(ta, a + 0.42, 17, 5); const u = ta - a; if (u > -0.3 && u < 0.5) { const z = u < 0 ? muot((u + 0.3) / 0.25) : 1 - muot((u - 0.12) / 0.36); p.tay.P = phaTay(p.tay.P, u < 0 ? { c: [40, -30], k: 1 } : { c: [54, -88], k: 0.6, dai: 60 }, z); p.rot += (u < 0 ? -3 : 4) * z } }
        tayToi(vai, the, 'muc', 'P', vai.bang.m.raSan(b, [-72, -22]), giu, { k: 0.5 }); if (doi1 > 0) tayToi(vai, the, 'muc', 'P', vai.bang.m.raSan(b, this.toCuoi(ta)), doi1, { k: 0.3 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), day = x.el(s, 'path', { fill: 'none', stroke: '#6b4a2e', 'stroke-width': 8, 'stroke-linejoin': 'round' }), tay = tayTren(x, 'muc', 'P'); s.insertAdjacentHTML('beforeend', cham(640, 92, 15, '#5c676b')); const gTay = x.truoc.lastChild
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.bang.m, b = the.bang, A = m.raSan(b, [-58, -104]), B = m.raSan(b, [58, -104]), K = m.raSan(b, [0, -124]), moc = kep((ta - this.TREO + 0.08) / 0.08); s.style.opacity = h
          day.setAttribute('d', `M${f(A[0])} ${f(A[1])}L${f(tron(K[0], 640, moc))} ${f(tron(K[1], 90, moc))}L${f(B[0])} ${f(B[1])}`)
          tr.innerHTML = this.TO.map(([a, X, Y, w, c, g, mau, ghim], i) => {
            const u = kep((ta - a) / 0.42), thu = 1 - muot((ta - 8.05) / 0.3); if (u <= 0 || thu <= 0.02) return ''; if (i === 4) [X, Y, g] = this.toCuoi(ta)
            const P = m.raSan(b, [X, Y]), v = muot(u), k = 4.35 * thu * (1 + 0.12 * xung(u, 0.6, 1)) * (0.5 + 0.5 * v), dong = Array.from({ length: Math.floor((c - 14) / 6) }, (_, j) => `M${-w / 2 + 6} ${f(-c / 2 + 13 + j * 6)}h${f((w - 12) * (j % 2 ? 0.7 : 1))}`).join('')
            return `<g transform="translate(${f(tron(330, P[0], v))} ${f(tron(560, P[1], v) - S(u * PI) * 90)}) rotate(${f(g + b.rot - (1 - v) * 200)}) scale(${f(k * 100) / 100})">` + hop(-w / 2, -c / 2, w / 2, c / 2, 1.2, mau, 'stroke="#b3864f" stroke-width="1.400" paint-order="stroke"') + (i === 4 ? vach('M-5 3.500Q0 8.500 5 3.500', '#a8475c', 2.2) + cham(-4, -1.500, 1.5, '#a8475c') + cham(4, -1.500, 1.5, '#a8475c') : vach(dong, mau === M.trang ? '#b9b1a0' : '#fffdf6', 2)) + (u > 0.9 ? cham(0, f(-c / 2 + 4.5), 3.6, ghim) : '') + '</g>'
          }).join('')
          const d = khoang(ta, 5.15, 6.05, 0.25); gTay.style.display = d > 0.03 ? '' : 'none'; if (d > 0.03) tay(the, m.raSan(b, this.toCuoi(ta)), d, [6, 6])
        }
      },
    },
  })

  /* ================= 鼓: trống quân đội ================= */
  /** Nhịp trống: [giây, tay], X là hai dùi cùng gõ. Tùng, tùng, tùng tùng tùng. */
  const TRONG = [[1.35, 'T'], [1.8, 'P'], [2.25, 'T'], [2.42, 'P'], [2.59, 'T'], [3.15, 'P'], [3.6, 'T'], [4.05, 'P'], [4.22, 'T'], [4.39, 'P'], ...Array.from({ length: 9 }, (_, i) => [4.95 + i * 0.1, i % 2 ? 'P' : 'T']), [6.2, 'X']]
  const rungTrong = (t) => { let a = 0; for (const [g, k] of TRONG) if (t >= g && t - g < 0.6) a = (k === 'X' ? 1.7 : 1) * Math.exp(-(t - g) * 9) * C((t - g) * 34); return a }
  Object.assign(NHAN_VAT, {
    trongquan: vat('Trống quân đội', 128, 104, outline([[-60, -92, 0.6], [-40, -101], [0, -105], [40, -101], [60, -92, 0.6], [61, -74, 0.4], [57, -72, 0.3], [57, -26, 0.3], [61, -24, 0.4], [60, -8, 0.6], [38, 0], [0, 3], [-38, 0], [-60, -8, 0.6], [-61, -24, 0.4], [-57, -26, 0.3], [-57, -72, 0.3], [-61, -74, 0.4]]), { x: 14, y: -45, to: 1.8 }, () => [
      { lop: 'ao', thu: 1, goc: [0, -50], ve: vach('M-58-74L-44-22L-28-70M58-74L44-22L28-70', M.trang, 3.4) },
      { lop: 'than', thu: 2, goc: [0, -10], ve: mien('M-61-25Q0-9 61-25V-8Q0 9-61-8Z', M.nghe) + vach('M-60-15Q0 1 60-15', NGHE_DAM, 2) },
      { lop: 'than', thu: 0, goc: [0, -84], ve: mien('M-61-90Q0-72 61-90V-73Q0-55-61-73Z', M.nghe) + vach('M-60-80Q0-62 60-80', NGHE_DAM, 2) },
      { lop: 'than', thu: 1, goc: [0, -90], ve: E(0, -91, 60.5, 14, M.nghe) + E(0, -91.5, 55, 11.2, M.trang) + '<ellipse cx="0" fill="none" stroke="#d9cfb8" stroke-width="2"/>', song: (g, t) => { const q = rungTrong(t), k = Math.min(1, Math.abs(q)), e = g.lastChild; g.children[1].setAttribute('ry', f(11.2 + q * 1.6)); e.setAttribute('cy', f(-91.5 + q * 2.4)); e.setAttribute('rx', f(44 - 20 * k)); e.setAttribute('ry', f(7.8 - 3.4 * k)); e.style.opacity = f(Math.min(1, k * 2) * 10) / 10 } },
    ], { mau: { mau: M.son } }),
    danghita: vat('Đàn ghi ta', 84, 168, outline([[0, 0], [24, -3], [39, -17], [41, -37], [30, -55], [24, -66], [28, -80], [24, -95], [11, -103, 0.6], [5, -105, 0.2], [4.6, -142, 0.2], [9, -145, 0.4], [8, -166, 0.5], [0, -168], [-8, -166, 0.5], [-9, -145, 0.4], [-4.6, -142, 0.2], [-5, -105, 0.2], [-11, -103, 0.6], [-24, -95], [-28, -80], [-24, -66], [-30, -55], [-41, -37], [-39, -17], [-24, -3]]), { x: 16.5, y: -33, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -110], ve: mien(goc([[-5, -142, 1], [5, -142, 1], [5.5, -80, 1], [-5.5, -80, 1]]), '#5c301a') + mien(outline([[-4.8, -143, 0.3], [4.8, -143, 0.3], [9.4, -146, 0.4], [8.4, -166, 0.5], [0, -168.5], [-8.4, -166, 0.5], [-9.4, -146, 0.4]]), '#5c301a') + vach('M-5-133H5M-5-124H5M-5-115H5M-5-106H5M-5-97H5', M.nghe, 1.5) + [-161, -152].flatMap((y) => [cham(-11, y, 2.3, M.trang), cham(11, y, 2.3, M.trang)]).join('') },
      { lop: 'than', thu: 1, goc: [0, -70], ve: cham(0, -72, 13.5, M.nghe) + cham(0, -72, 10.5, '#3b2015') + hop(-15, -14, 15, -8.5, 2.5, '#5c301a') },
      { lop: 'than', thu: 2, goc: [0, -70], ve: '<path fill="none" stroke="#fffdf6" stroke-width="1"/>', song: (g, t) => { const k = rungDan(t); g.firstChild.setAttribute('d', [-3, 0, 3].map((x, i) => `M${x}-144Q${f(x + k * S(t * 60 + i * 2) * 3)}-76 ${x * 1.3}-11`).join('')) } },
    ], { mau: { mau: '#c67634' } }),
  })
  const GAY = [1.35, 1.8, 2.25, 2.48, 2.7, 3.35, 3.8, 4.25, 4.48, 4.7, 5.3, 5.75, 6.2] // giây gảy đàn
  const rungDan = (t) => { let k = 0; for (const g of GAY) if (t >= g) k = Math.exp(-(t - g) * 4); return k }
  /** Nốt nhạc: k là nốt đôi hay nốt đơn. */
  const notNhac = (k, m) => (k ? vach('M8-3V-40M34-9V-46', m, 6) + mien('M5-42L37-49V-38L5-31Z', m) + E(1, -2, 9.5, 7, m) + E(27, -8, 9.5, 7, m) : vach('M8-3V-44Q10-30 24-25', m, 6) + E(0, -2, 10, 7.5, m))
  Object.assign(CANH, {
    鼓: {
      lon: 4.7, dat: 916, vai: { linh: { x: 512, y: 614, lon: 0.94 }, trong: { ai: 'trongquan', x: 512 } },
      dien: ['1 linh nhin xuong', '1.1 trong nhin len', '1.35 trong mat ngu 0.3', '1.8 trong mat ngu 0.3', '2.25 trong mat ngu 0.6', '2.9 linh nhin ta', '3 linh mat vui 1.6', '3.1 trong nhin ta', '3.15 trong mat vui 1.4', '4.85 linh nhin xuong', '4.95 trong mat tron 1.1', '6.2 trong mat vui 1.2', '6.3 linh nhin ta', '6.35 linh mat vui 1'],
      /** Độ hạ của dùi: 0 là giơ cao, 1 là chạm mặt trống. */
      go(ta, t) { let k = 0.25; for (const [g, q] of TRONG) if (q === t || q === 'X') { const u = ta - g; if (u > -0.3 && u < 0) k = u < -0.09 ? tron(k, 0, muot((u + 0.3) / 0.21)) : ((u + 0.09) / 0.09) ** 2; else if (u >= 0 && u < 0.3) k = tron(1, 0.25, muot(u / 0.22)) } return k },
      /** Bàn tay và đầu dùi của một bên. */
      dui(ta, t) { const k = this.go(ta, t), s = phia(t); return [[512 + s * tron(236, 196, k), tron(326, 424, k)], [512 + s * tron(262, 70, k), tron(214, 486, k)]] },
      sua(the, ta, vai) { const q = rungTrong(ta), p = the.linh, d = the.trong, c = vai.linh.m.mon.find((e) => e.lop === 'cam'); c.sang = () => 0; p.dat = 0; d.q += 0.028 * q; d.nhinRot *= 0.3; p.dy += 1.6 * Math.max(0, q); p.rot += 1.6 * (this.go(ta, 'P') - this.go(ta, 'T')); for (const t of ['T', 'P']) tayToi(vai, the, 'linh', t, this.dui(ta, t)[0], len(ta, 0.6, 0.35) * (1 - muot((ta - 7.45) / 0.3)), { k: 0.8, dai: 48 }) },
      dung(x) {
        const g = x.el(x.truoc, 'g'), s = x.el(x.sau, 'g')
        return (ta) => {
          const h = Math.min(nay((ta - 0.75) / 0.3), muot((7.5 - ta) / 0.25)); g.innerHTML = h < 0.02 ? '' : ['T', 'P'].map((t) => { const [H, D] = this.dui(ta, t), b = [tron(H[0], D[0], h), tron(H[1], D[1], h)]; return vach(`M${f(H[0] - (b[0] - H[0]) * 0.22)} ${f(H[1] - (b[1] - H[1]) * 0.22)}L${f(b[0])} ${f(b[1])}`, GO, 13) + cham(f(b[0]), f(b[1]), f(14 * h), GO_NHAT) + E(H[0], H[1] + 3, 22, 17, 'var(--muc)') }).join('')
          let v = ''; for (const [t0, k] of TRONG) { const u = (ta - t0) / 0.5; if (u > 0 && u < 1 && (t0 < 4.9 || k === 'X')) for (const q of [-1, 1]) for (const i of k === 'X' ? [0, 1] : [0]) { const R = 330 + 90 * u + i * 40, P = (a, l = 1) => `${f(512 + q * R * l * C(a))} ${f(560 - R * l * S(a) * 0.9)}`; v += vach(`M${P(-0.14)}Q${P(0.1, 1.03)} ${P(0.34)}`, M.trang, f(13 * (1 - u))) } } s.innerHTML = v
        }
      },
    },
    琴: {
      lon: 5.1, dat: 846, vai: { muc: { x: 408 }, dan: { ai: 'danghita', x: 306, y: 896, lon: 0.72 } }, G: 58,
      dien: ['1 muc nhin xuong', '1.1 dan nhin len', '1.7 dan mat vui 1.4', '2.2 muc nhin ta', '2.4 muc mat vui 1.3', '3.4 dan nhin ta', '3.6 muc mat ngu 1.7', '4.3 dan mat vui 1.4', '5.3 muc nhin len', '6 muc nhin ta', '6.2 muc mat vui 0.9', '6.2 dan mat vui 0.9'],
      gay(ta) { let k = 0; for (const g of GAY) k += muot((ta - g + 0.09) / 0.18); return k % 2 < 1 ? k % 2 : 2 - (k % 2) }, // tay quét xuống rồi quét lên
      sua(the, ta, vai) { const p = the.muc, d = the.dan, lac = S((ta - 1.2) * 3.5) * khoang(ta, 1.2, 6.9, 0.5); p.rot += 3.4 * lac; neo(vai.dan.m, d, [0, 0], [306 + 5 * lac, 896], this.G + 1.6 * lac); d.dat = 0; d.dau = -this.G * 0.86; giauTay(p, 'T'); giauTay(p, 'P') },
      dung(x) {
        const P = tayTren(x, 'muc', 'P'), T = tayTren(x, 'muc', 'T'), tr = x.el(x.truoc, 'g'), MAUN = [M.ngoc, M.cham, M.tia, M.cam]
        return (ta, the) => {
          const m = x.vai.dan.m, u = muot((ta - 0.45) / 0.35) * (1 - muot((ta - 7.45) / 0.35)), k = this.gay(ta), v = kep((ta - 1.25) / 5.4) * 5, nac = [0, 1, 2, 1, 0, 1], i0 = Math.min(4, Math.floor(v)), truot = 7 * tron(nac[i0], nac[i0 + 1], muot((v - i0 - 0.75) / 0.25))
          P(the, m.raSan(the.dan, [1, -112 - truot]), u, [10, 14]); T(the, m.raSan(the.dan, [tron(-10, 6, k), -79]), u, [-2, 0])
          tr.innerHTML = GAY.filter((_, i) => i % 2 === 0 || i > 9).map((t0, i) => { const q = (ta - t0) / 2.1; if (q <= 0 || q >= 1) return ''; const X = 640 + (i % 3) * 70 + 150 * q + 26 * S(q * 7 + i), Y = 500 - 400 * q + (i % 2) * 30, z = Math.min(nay(q / 0.14), muot((1 - q) / 0.25)); return `<g transform="translate(${f(Math.min(X, 910))} ${f(Math.max(Y, 130))}) rotate(${f(10 * S(q * 6 + i))}) scale(${f(1.75 * z * 100) / 100})">${notNhac(i % 2, MAUN[i % 4])}</g>` }).join('')
        }
      },
    },
  })

  /* ================= 枪: súng trường, bắn trượt ================= */
  Object.assign(NHAN_VAT, {
    sungtruong: vat('Súng trường', 176, 46, outline([[-88, -34, 0.4], [-60, -36, 0.5], [-42, -34, 0.6], [-30, -40, 0.5], [14, -40, 0.4], [18, -35, 0.3], [86, -34.5, 0.3], [87, -26, 0.3], [56, -25, 0.3], [50, -21, 0.4], [4, -19, 0.4], [-14, -18, 0.4], [-26, -4, 0.7], [-36, -5, 0.6], [-36, -20, 0.5], [-58, -16, 0.6], [-86, -6, 0.5]]), { giua: -10, x: 9.5, y: -29.5, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [-60, -24], ve: mien(outline([[-88, -34, 0.4], [-60, -36, 0.5], [-42, -34, 0.6], [-31, -39, 0.4], [-27, -20, 0.4], [-26, -4, 0.7], [-36, -5, 0.6], [-36, -20, 0.5], [-58, -16, 0.6], [-86, -6, 0.5]]), M.de) + mien(goc([[-89, -35, 2], [-82, -35, 1], [-80, -8, 1], [-87, -5, 2]]), '#5c301a') },
      { lop: 'than', thu: 1, goc: [30, -25], ve: mien(goc([[14, -31, 2], [54, -30.5, 3], [50, -20, 3], [12, -19, 2]]), M.de) + vach('M20-25H44', '#8a5029', 2) + mien(goc([[78, -41, 1.5], [82, -41, 1.5], [83, -33, 0], [77, -33, 0]]), '#4b5558') },
      { lop: 'sau', thu: 1, goc: [-10, -16], ve: vach('M-16-19Q-14-7-4-8Q4-9 4-19M-6-19Q-5-14-8-12', '#4b5558', 3) },
    ], { mau: { mau: '#5c676b' } }),
  })
  Object.assign(CANH, {
    枪: {
      lon: 4.05, dat: 846, D: 8.2, vai: { ban: { ai: 'muc', x: 200 }, ne: { ai: 'muc', x: 726, lon: 0.9 }, sung: { ai: 'sungtruong', x: 392, y: 686, lon: 0.62 } }, BAN: 1.95, G: -15,
      dien: ['1 ban nhin ne', '1 ne nhin ban', '1.1 sung nhin phai', '1.5 ban mat ngu 0.5', '1.6 sung mat ngu 0.35', '1.95 sung mat tron 0.7', '2.05 ban mat tron 0.5', '1.8 ne mat tron 2.3', '2.5 ne nhin len', '3.9 ne nhin phai', '4.5 ne nhin ban', '4.7 ne chop', '4.4 ban nhin ne', '4.6 sung nhin phai', '5 ban giatminh', '5.2 ne mat vui 1.2', '5.3 ne nhay 1 16', '6.2 sung nhin ta', '6.2 ne nhin ta', '6.4 ban nhin ta'],
      /** Đạn bay: nhanh lúc ra khỏi nòng, chậm hẳn khi sượt qua đầu, rồi vọt đi. */
      dan: (ta) => { const u = ta - 1.95; return u < 0 ? -1 : u < 0.2 ? u * 0.5 : u < 1.75 ? tron(0.1, 0.74, (u - 0.2) / 1.55) : 0.74 + (u - 1.75) * 2.2 },
      sua(the, ta, vai) {
        const s = the.sung, b = the.ban, n = the.ne, giat = nay((ta - this.BAN) / 0.09) * (1 - muot((ta - this.BAN - 0.12) / 0.55)), ha = muot((ta - 4) / 0.6); b.rot -= 9 * giat; b.dx -= 4 * giat; neo(vai.sung.m, s, [-85, -22], [tron(186, 306, ha) - 26 * giat, tron(738, 772, ha)], tron(this.G, -76, ha) - 7 * giat); s.dat = 0; s.dau = -s.rot * 0.85
        for (const [t, q] of [['T', [-34, -14]], ['P', [32, -20]]]) tayToi(vai, the, 'ban', t, vai.sung.m.raSan(s, q), len(ta, 0.55, 0.35) * (1 - muot((ta - 7.6) / 0.3)), { k: 0.7 })
        // Ngả người ra sau mà chân vẫn đứng yên, đạn đi rồi mới bật dậy.
        const nga = nay((ta - 1.86) / 0.3) * (1 - nay((ta - 3.95) / 0.4)), g = (35 * nga * PI) / 180; n.rot += 35 * nga + 3 * S(ta * 9) * khoang(ta, 2.5, 3.8, 0.3); n.q += 0.18 * nga; n.chan = (i, [x, y]) => [x * C(g) + y * S(g) - 2 * nga, y * C(g) - x * S(g)]; n.tay.T = phaTay(n.tay.T, { c: [-56, -58], k: 0.7, dai: 52 }, nga); n.tay.P = phaTay(n.tay.P, { c: [48, -30], k: 0.9 }, nga)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), tay = [0, 1].map(() => x.el(x.truoc, 'ellipse', { rx: 20, ry: 16, fill: 'var(--muc)' })), a = (this.G * PI) / 180, O = [186 + 172 * 2.51 * C(a), 738 - 20 + 172 * 2.51 * S(a)]
        return (ta, the, { hien }) => {
          tay.forEach((e, i) => { const [X, Y] = x.vai.sung.m.raSan(the.sung, i ? [32, -20] : [-34, -12]); e.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(kep(hien) * 100) / 100})`) })
          let s = ''; const u = (ta - this.BAN) / 0.4, k = this.dan(ta)
          if (u > 0 && u < 1) { const R = 26 + 20 * nay(kep(u * 2)); s += `<g opacity="${f((1 - u * u) * 10) / 10}">` + mien(Array.from({ length: 16 }, (_, i) => { const q = (i * PI) / 8, z = (i % 2 ? 0.95 : 1.9) * R; return `${i ? 'L' : 'M'}${f(O[0] + 20 + C(q) * z)} ${f(O[1] - 5 + S(q) * z)}` }).join('') + 'Z', M.nghe) + cham(f(O[0] + 20), f(O[1] - 5), f(R * 0.72), M.trang) + '</g>' }
          if (ta > 2.25 && ta < 4.4) for (let i = 0; i < 3; i++) { const q = kep((ta - 2.25 - i * 0.28) / 1.4); if (q > 0 && q < 1) s += `<g opacity="${f(S(q * PI) * 9) / 10}">${cham(f(O[0] + 6 + S(q * 5 + i) * 14), f(O[1] - 20 - 120 * q), f(10 + 17 * q), M.trang)}</g>` }
          const X = O[0] + 640 * k * C(a), Y = O[1] + 640 * k * S(a)
          if (k > 0.02 && X < 1140) s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${this.G})">${vach('M-44-9H-104M-50 9H-88', M.trang, 7)}${mien('M-30-17H8C26-16 38-7 40 0C38 7 26 16 8 17H-30Q-34 0-30-17Z', M.nghe)}${mien('M-31-17H-20V17H-31Q-34 0-31-17Z', NGHE_DAM)}<g transform="rotate(13)">${cham(-4, -2, 4, M.muc)}${cham(12, -2, 4, M.muc)}</g></g>`
          g.innerHTML = s
        }
      },
    },
  })
}
