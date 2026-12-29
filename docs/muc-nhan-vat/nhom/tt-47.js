/* CHỮ TRỪU TƯỢNG · 47. Xã hội, nghề nghiệp, tổ chức   (giao-viec-21.md)
   Mẻ 6: 汉 华 族 省 政 权 职 责 业 劳 科 专. Hàm nhỏ ở đầu chép từ tt-46e.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so, buoc, vetGio } = DO_CANH.dt, { dauTich, muiTen, bui } = DO_CANH
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (k <= 0.01 || ky <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = muot((t - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => tron(v, B[j + 1], u)) }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
  /** Một xúc tu trơn thon đi qua các điểm Q trên sân (gốc ở vai), k: mọc ra tới đâu, w: [nửa bề dày ở gốc, ở chót].
      vien: phần đầu (0…1) không viền giấy, để gốc tua liền vào thân. */
  const tua = (Q, k = 1, w = [15, 11], vien = 0.3, mau = 'var(--muc)') => {
    if (k < 0.04) return ''
    const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
    if (Qs.length < 3) return ''
    Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
    const ve = (A, B) => 'M' + [...A, ...[...B].reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', d = ve(T, R), dau = (q, r, m) => cham(f(q[0]), f(q[1]), r, m)
    const j = Math.floor((Qs.length - 1) * vien), dv = ve(T.slice(j), R.slice(j))
    return mien(dv, GIAY, `stroke="${GIAY}" stroke-width="11" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + 5.5, GIAY) + mien(d, mau) + dau(Qs.at(-1), w[1], mau) + dau(Qs[0], w[0], mau)
  }
  /** Chót tua vắt ngang cán hay vật đang cầm: một khúc xúc tu trơn, tâm (X, Y), nửa dài r, bề dày w. */
  const cuon = (X, Y, r, w, s = X < 512 ? -1 : 1) => { const d = `M${f(X - s * r * 1.15)} ${f(Y + r * 0.75)}Q${f(X - s * r * 0.1)} ${f(Y - r * 0.35)} ${f(X + s * r * 1.1)} ${f(Y - r * 0.15)}`; return net(d, GIAY, w + 9) + net(d, 'var(--muc)', w) }
  /** Vai của một con (toạ độ sân). t: 'T' hay 'P'. */
  const goVai = (m, p, t, x = 20, y = -25) => m.raSan(p, [phia(t) * x, y])
  const timVe = (mau = M.son) => mien('M0 40C-54 6-52-42-21-42C-7-42 0-30 0-23C0-30 7-42 21-42C52-42 54 6 0 40Z', mau, VN) + E(-22, -24, 8, 11, '#f08a76', 'transform="rotate(40 -22 -24)"')
  const bangPhang = (cx, cy, r, mau = '#fbe3a0') => (r < 3 ? '' : cham(f(cx), f(cy), f(r), mau))
  const giot = (x, y, k, mau = '#7cc0e4') => G(x, y, 0, k, mien('M0-22C10-4 14 4 14 10C14 28-14 28-14 10C-14 4-10-4 0-22Z', mau, vienGiay(6)))

  /* Bọc một vai vào nhóm riêng để bóp, lật cả con mà không đụng tư thế. Trả về hàm (kx, ky, X, Y): co quanh điểm (X, Y). */
  const boc = (m) => { const w = document.createElementNS(NS, 'g'); m.g.before(w); w.append(m.g); return (kx, ky, X, Y) => (Math.abs(kx - 1) < 0.002 && Math.abs(ky - 1) < 0.002 ? w.removeAttribute('transform') : w.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${r2(kx)} ${r2(ky)}) translate(${f(-X)} ${f(-Y)})`)) }
  /** Xúc tu mọc từ vai tới đích P, võng theo (vx, vy). */
  const vuon = (A, P, vx = 0, vy = 30, k = 1, w = [14, 11]) => tua([A, [tron(A[0], P[0], 0.35) + vx, tron(A[1], P[1], 0.35) + vy], [tron(A[0], P[0], 0.72) + vx * 0.8, tron(A[1], P[1], 0.72) + vy * 0.7], P], k, w, 0.25)

  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')
  const sao4 = (X, Y, r, mau = '#ffd23c') => (r < 2 ? '' : mien(`M${f(X)} ${f(Y - r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X - r)} ${f(Y)}Q${f(X)} ${f(Y)} ${f(X)} ${f(Y - r)}Z`, mau))
  const theoNguoi = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  const moi = (t) => t + Math.random().toString(36).slice(2, 7)
  const VIEN = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  /** Cờ trơn một màu, cán đứng ở (x, y), cao H. */
  const coTron = (x, y, H, w, t, mau = '#d23c2c') => { const s = 10 * S(t * 6), d = y - H; return net(`M${f(x)} ${f(y)}V${f(d)}`, '#8d5a2e', 13) + mien(`M${f(x + 5)} ${f(d)}Q${f(x + w / 2)} ${f(d - 14 + s)} ${f(x + w)} ${f(d + 14 + s)}Q${f(x + w / 2)} ${f(d + 34 - s)} ${f(x + 5)} ${f(d + w * 0.56)}Z`, mau, VIEN) + cham(f(x), f(d - 8), 11, '#f2b632') }

  /* ================= 汉: mặc Hán phục, cầm bút lông viết chữ 汉 đúng nét, đóng dấu ================= */
  DO_THEM.han47 = () => [
    { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-36, '#c93a2e') + vach('M-19-37L12-6', '#fffdf6', 6.5) + vach('M19-37L4-19', '#fffdf6', 6.5) + mien('M-70-10H70V0H-70Z', '#1d1a16') + mien('M-6-11H6V4H-6Z', '#f2b632') },
    { lop: 'truoc', thu: 1, goc: [0, -112], vien: 1, ve: vach('M-30-122H30', '#f2b632', 4) + mien('M-17-112V-134Q0-145 17-134V-112Q0-105-17-112Z', '#2b2622', 'stroke="#f2b632" stroke-width="2.5"') + cham(-31, -122, 4, '#c93a2e') + cham(31, -122, 4, '#c93a2e') + cham(0, -126, 5, '#f2b632') },
  ]
  /* Đường giữa của năm nét chữ 汉 (toạ độ dữ liệu, trục y hướng lên), giờ viết và giờ xong. */
  const NET_HAN = [
    [[[232, 768], [295, 740], [345, 678]], 0.65, 0.98],
    [[[130, 578], [200, 540], [252, 482]], 1.1, 1.42],
    [[[180, 30], [182, 80], [260, 240], [345, 420]], 1.55, 2.0],
    [[[368, 590], [480, 598], [590, 626], [690, 636], [728, 612], [680, 480], [590, 300], [470, 168], [296, 68]], 2.12, 2.85],
    [[[392, 476], [450, 436], [540, 326], [640, 196], [742, 100], [850, 68], [962, 62]], 2.97, 3.6],
  ]
  const KH = 0.56, CX = 660, CY = 428, sanHan = ([X, Y]) => [(X - 512) * KH + CX, (388 - Y) * KH + CY]
  /** Điểm ở phần u (0…1) của đường gấp khúc P, và độ dài cả đường. */
  const trenDuong = (P, u) => { const L = []; let tong = 0; for (let i = 1; i < P.length; i++) { L.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); tong += L[i - 1] } let c = kep(u) * tong; for (let i = 0; i < L.length; i++) { if (c <= L[i] || i === L.length - 1) { const k = kep(c / (L[i] || 1)); return [[tron(P[i][0], P[i + 1][0], k), tron(P[i][1], P[i + 1][1], k)], tong] } c -= L[i] } }
  const buLong = (tip, G) => { const g = (Math.atan2(tip[1] - G[1], tip[0] - G[0]) * 180) / PI, L = Math.hypot(tip[0] - G[0], tip[1] - G[1]); return `<g transform="translate(${f(tip[0])} ${f(tip[1])}) rotate(${f(g)})">${net(`M-70 0H${f(-L - 76)}`, '#fffdf6', 30) + net(`M-70 0H${f(-L - 76)}`, '#b0713a', 20) + cham(f(-L - 80), 0, 15, '#c93a2e')}${hop(-90, -20, -62, 20, 6, '#f2b632', 'stroke="#fffdf6" stroke-width="5"')}${mien('M8 0C-14-4-30-30-52-22C-64-17-68-10-68 0C-68 10-64 17-52 22C-30 30-14 4 8 0Z', '#1d1a16', 'stroke="#fffdf6" stroke-width="4"')}</g>` }
  CANH.汉 = {
    lon: 3.0, dat: 932, D: 8,
    vai: { muc: { ai: 'muctinh', x: 184, y: 932, lon: 1.08, them: ['han47', 'mieng 0 cuoi 0.55 ngang 3.7 cuoi 4.55 cuoito 5.2 cuoi 8'] } },
    dien: [],
    /** Chỗ đầu bút trên sân. */
    but(ta) {
      for (let i = 0; i < NET_HAN.length; i++) {
        const [P, a, b] = NET_HAN[i], truoc = i ? NET_HAN[i - 1] : null
        if (ta < a) { const dau = sanHan(P[0]), tu = truoc ? sanHan(truoc[0].at(-1)) : [430, 560], t0 = truoc ? truoc[2] : 0.3, u = muot((ta - t0) / (a - t0)); return [tron(tu[0], dau[0], u) - 24 * S(u * PI), tron(tu[1], dau[1], u) - 36 * S(u * PI)] }
        if (ta <= b) return sanHan(trenDuong(P, (ta - a) / (b - a))[0])
      }
      const cuoi = sanHan(NET_HAN.at(-1)[0].at(-1)), u = muot((ta - 3.65) / 0.4)
      return [tron(cuoi[0], 372, u), tron(cuoi[1], 650, u)]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, viet = khoang(ta, 0.45, 3.75, 0.2)
      const [tx, ty] = this.but(ta)
      if (viet > 0.01) { p.gx = kep((tx - m.x) / 420, 0, 1) * viet; p.gy = kep((ty - 800) / 300, -1, 0.3) * viet; p.rot += kep((tx - 620) / 80, -3, 5) * viet; p.dy -= 2.5 * Math.abs(S(ta * 6)) * viet }
      if (ta < 3.95) { const G = [330 + (tx - 660) * 0.12, 752 + (ty - 430) * 0.1]; toi(m, p, 'P', G[0], G[1], len(ta, 0.1, 0.4), { k: 0.8 }); this.G = G }
      // Ném con dấu.
      const nem = khoang(ta, 3.82, 4.5, 0.14)
      if (nem > 0) { buong(p, 'T', [-52, -92], nem * (ta < 4.0 ? 0.6 : 1), { k: 0.7 }); p.q += 0.08 * xung(ta, 4.22, 4.55) }
      if (ta > 4.35 && ta < 5.1) p.mat = 'vui'
      if (ta > 4.0 && ta < 4.45) { p.gx = 1; p.gy = -0.6 }
      // Chào kiểu cổ: hai chót tua chụm trước ngực, cúi nhẹ.
      const chao = len(ta, 5.15, 0.35)
      if (chao > 0) { buong(p, 'T', [-4, -20], chao, { k: 1.1, tr: 1 }); buong(p, 'P', [4, -20], chao, { k: 1.1, tr: 1 }) }
      const cui = khoang(ta, 5.7, 6.7, 0.25) + khoang(ta, 7.0, 7.7, 0.25)
      p.q += 0.11 * cui; if (cui > 0.5) p.mat = 'ngu'
      if (ta > 5.2 && cui <= 0.5) p.mat = null
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, ID = moi('o47h')
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let s = nen('#f3d9a8') + gach(930, '#a8703c', '#7d4f28') + net('M-20 978H1044', '#96602f', 7)
        // Tờ giấy dựng giữa khung.
        s += net('M420 700L380 932M900 700L940 932', '#8d5a2e', 22) + hop(360, 138, 966, 744, 12, '#fffdf6', 'stroke="#c9a56a" stroke-width="10"') + hop(336, 116, 990, 150, 16, '#a8522f', 'stroke="#fffdf6" stroke-width="6"') + hop(336, 734, 990, 766, 16, '#a8522f', 'stroke="#fffdf6" stroke-width="6"')
        // Chữ viết dần theo từng nét.
        let chu = ''
        NET_HAN.forEach(([P, a, b], i) => {
          const u = (ta - a) / (b - a); if (u <= 0) return
          const d = CHU['汉'].net[i]
          if (u >= 1) { chu += `<path d="${d}"/>`; return }
          const [, L] = trenDuong(P, u)
          chu += `<mask id="${ID}${i}" maskUnits="userSpaceOnUse" x="-100" y="-200" width="1300" height="1200"><path d="M${P.map((q) => q.join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="180" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(Math.max(1, u * L))} ${f(L + 400)}"/></mask><path d="${d}" mask="url(#${ID}${i})"/>`
        })
        s += `<g fill="#1d1a16" transform="translate(${CX} ${CY}) scale(${KH}) translate(-512 388) scale(1 -1)">${chu}</g>`
        // Con dấu đỏ ở góc.
        const dong = ta - 4.42
        if (dong > 0) s += G(884, 668, -4, 1 + 0.25 * (1 - kep(dong / 0.15)), hop(-44, -44, 44, 44, 8, '#c93a2e') + hop(-33, -33, 33, 33, 3, 'none', 'stroke="#fffdf6" stroke-width="4"') + DO_CANH.chuHan('汉', { x: 0, y: 0, lon: 58, mau: '#fffdf6' }))
        sau(mo(h, s))
        let o = ''
        // Bút lông: đang viết thì tua giữ cán, viết xong dựng cạnh giá.
        if (ta < 3.95) { const G0 = this.G ?? [330, 752], tip = this.but(ta); o += buLong(tip, G0) + vuon(goVai(m, p, 'P'), G0, 10, 46, len(ta, 0.1, 0.4), [17, 12]) + cuon(G0[0], G0[1], 20, 21, 1) }
        else { const u = muot((ta - 3.95) / 0.4); o += buLong([tron(372, 972, u), tron(650, 560, u) - 130 * S(u * PI)], [tron(330, 966, u), tron(752, 900, u)]) }
        // Con dấu được tung lên rồi đập xuống.
        if (ta > 3.98 && ta < 4.9) {
          const u = kep((ta - 3.98) / 0.44), v = muot((ta - 4.5) / 0.35)
          const X = tron(300, 884, u), Y = tron(720, 668 - 46, u) - 420 * S(u * PI) - 130 * v + (ta > 4.42 && ta < 4.5 ? 22 : 0)
          o += G(X, Y, 360 * u, 1 - v, hop(-44, -26, 44, 24, 10, '#b0713a', VIEN) + hop(-18, -64, 18, -24, 10, '#b0713a', VIEN) + hop(-44, 14, 44, 30, 4, '#c93a2e'))
        }
        o += toe(884, 668, (ta - 4.42) / 0.4, { n: 10, r: 60, d: 66, w: 16, mau: '#c93a2e' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 华: nụ mẫu đơn bung từng lớp đỏ, hồng, vàng; nhuỵ mở mắt cười ================= */
  NHAN_VAT.nhuy47 = vat('Nhuỵ hoa', 180, 176, outline(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * PI * 2; return [f(C(a) * (i % 2 ? 84 : 92)), f(-88 + S(a) * (i % 2 ? 82 : 90))] })), { x: 30, y: -102, to: 2.3 }, () => [], { mau: { mau: '#ffc531' }, mauMat: M.muc })
  const canhHoa = (r, w, mau, vien, gan) => mien(`M0 0C${f(-w * 0.55)} ${f(-r * 0.12)} ${f(-w)} ${f(-r * 0.66)} ${f(-w * 0.6)} ${f(-r * 0.9)}Q${f(-w * 0.36)} ${f(-r * 1.08)} 0 ${f(-r * 0.93)}Q${f(w * 0.36)} ${f(-r * 1.08)} ${f(w * 0.6)} ${f(-r * 0.9)}C${f(w)} ${f(-r * 0.66)} ${f(w * 0.55)} ${f(-r * 0.12)} 0 0Z`, mau, `stroke="${vien}" stroke-width="8" stroke-linejoin="round"`) + net(`M0 ${f(-r * 0.35)}V${f(-r * 0.74)}M${f(-w * 0.2)} ${f(-r * 0.42)}L${f(-w * 0.34)} ${f(-r * 0.7)}M${f(w * 0.2)} ${f(-r * 0.42)}L${f(w * 0.34)} ${f(-r * 0.7)}`, gan, 7)
  const HOA = [[8, 0, 334, 176, '#d52f3c', '#fffdf6', '#e8606a', 0.7], [8, 22.5, 250, 140, '#f37d9d', '#fffdf6', '#d9577c', 1.85], [7, 0, 176, 108, '#ffd34d', '#fffdf6', '#e8a21c', 3.0]]
  const longDen = (x, y, g) => G(x, y, g, 1, net('M0-150V-80', '#8d5a2e', 8) + E(0, 0, 74, 84, '#d52f3c', 'stroke="#fffdf6" stroke-width="8"') + net('M-34-72Q-62 0-34 72M34-72Q62 0 34 72M0-80V80', '#f2b632', 8) + hop(-36, -98, 36, -72, 8, '#f2b632') + hop(-36, 72, 36, 98, 8, '#f2b632') + net('M-14 100v54M0 100v70M14 100v54', '#f2b632', 9))
  CANH.华 = {
    lon: 1.1, dat: 596, D: 7.8,
    vai: { nhuy: { ai: 'nhuy47', x: 512, y: 596, lon: 1.0 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.nhuy, m = vai.nhuy.m, dua = len(ta, 5.4, 0.5)
      m.x = 512 + 22 * S((ta - 5.4) * 2.4) * dua; p.rot = 4 * S((ta - 5.4) * 2.4) * dua; p.dat = 0; p.nhinRot = 0
      p.hien *= 0.9 + 0.1 * nay((ta - 4.15) / 0.4)
      p.mat = ta < 4.2 ? 'ngu' : ta < 4.7 ? null : 'vui'; p.gx = ta > 4.2 && ta < 4.7 ? 0 : p.gx
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.nhuy.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.nhuy, dua = len(ta, 5.4, 0.5), lac = 4 * S((ta - 5.4) * 2.4) * dua, dx = m.x - 512
        let s = nen('#fbe6c8') + cham(512, 508, 420, '#fff3d6')
        s += longDen(122, 236, 5 * S(ta * 2)) + longDen(902, 236, 5 * S(ta * 2 + 1.4))
        // Cuống và lá.
        s += net(`M${f(512 + dx)} 540Q500 800 512 1040`, '#4f8a4a', 36)
        for (const sg of [-1, 1]) s += G(512, 900, sg * 62 + lac * 1.5, 1, canhHoa(250, 96, '#6aa85a', '#fffdf6', '#4f8a4a'))
        // Ba lớp cánh xoè quanh nhuỵ.
        let hoa = ''
        for (const [n, goc0, r, w, mau, vien, gan, t0] of HOA) {
          const u = muot((ta - t0 - 0.15) / 0.75), ny = 1 + 0.08 * xung(ta, t0 + 0.7, t0 + 1.1)
          if (t0 > 1 && ta < t0 - 1.2) continue
          const thu = Array.from({ length: n }, (_, i) => { let a = goc0 + (i * 360) / n; if (a > 180) a -= 360; return a }).sort((a, b) => Math.abs(a) - Math.abs(b)).reverse()
          for (const a of thu) hoa += G(512 + dx, tron(650, 508, u), a * tron(0.14, 1, u) + lac, tron(0.5, 1, u) * ny, canhHoa(r, w, mau, vien, gan))
        }
        s += hoa
        sau(mo(h, s))
        let o = ''
        // Vỏ nụ che phía trước, mở ra từng lớp.
        for (const [r, w, mau, gan, t0] of [[268, 180, '#ffd34d', '#e8a21c', 3.0], [304, 196, '#f37d9d', '#d9577c', 1.85], [350, 216, '#d52f3c', '#e8606a', 0.7]]) {
          const u = muot((ta - t0) / 0.6); if (u >= 1) continue
          const lay = 1.6 * S(ta * 34) * khoang(ta, t0 - 0.3, t0 + 0.1, 0.1)
          for (const [a, b] of [[-13, -118], [13, 118], [0, 180]]) o += mo(1 - muot((u - 0.55) / 0.45), G(512, 672 + 40 * u, tron(a, b, u) + lay, 1 - 0.3 * u, canhHoa(r, w * (a ? 0.82 : 0.95), mau, '#fffdf6', gan)))
        }
        // Đài nụ.
        o += mo(1 - muot((ta - 0.9) / 0.5), [-34, 0, 34].map((a) => G(512, 690, a, 1, canhHoa(a ? 130 : 96, 56, '#6aa85a', '#fffdf6', '#4f8a4a'))).join(''))
        // Mặt hoa.
        if (ta > 2.6) {
          const vui = ta > 4.2, [cx, cy] = m.raSan(p, [0, -62]), k = m.s * p.hien
          o += mo(muot((ta - 2.9) / 0.4), G(cx, cy, p.rot, k, (vui ? mien('M-24-2Q0 34 24-2Z', '#7a2c24') + cham(-52, -6, 13, '#f08a76') + cham(52, -6, 13, '#f08a76') : net('M-14 6Q0 14 14 6', '#7a4a14', 7))))
          for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2, [X, Y] = m.raSan(p, [C(a) * 104, -88 + S(a) * 102]); o += cham(f(X), f(Y), f(12 * k), '#f2a81c', 'stroke="#fffdf6" stroke-width="4"') }
        }
        // Ánh lấp lánh toả.
        o += toe(512 + dx, 508, (ta - 4.25) / 0.7, { n: 16, r: 240, d: 190, w: 22, mau: '#ffd23c' })
        if (ta > 4.4) for (const [X, Y, r, f0] of [[236, 500, 40, 0], [800, 470, 36, 2], [318, 190, 30, 4], [724, 178, 34, 1], [250, 780, 28, 3], [790, 760, 32, 5]]) o += sao4(X, Y, r * Math.abs(S(ta * 3 + f0)), '#f2a81c')
        if (ta > 5.5) for (let i = 0; i < 7; i++) { const u = ((ta - 5.5) * 0.45 + i * 0.149) % 1, X = 150 + ((i * 317) % 720) + 34 * S(ta * 3 + i), Y = 560 + 440 * u; o += mo(Math.min(1, u * 6, (1 - u) * 4), G(X, Y, ta * 90 + i * 60, 0.3, canhHoa(150, 100, ['#d52f3c', '#f37d9d', '#ffd34d'][i % 3], '#fffdf6', 'none'))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 族: năm mực năm bộ trang phục, nối chót tua múa một nhịp ================= */
  const hoaNho = (x, y, r, mau, nhuy = '#ffd23c') => [0, 1, 2, 3, 4].map((i) => cham(f(x + C((i * PI * 2) / 5) * r), f(y + S((i * PI * 2) / 5) * r), f(r * 0.78), mau)).join('') + cham(x, y, f(r * 0.6), nhuy)
  DO_THEM.toc47 = (k, loai = '0') => {
    const vay = (ve) => ({ lop: 'truoc', thu: 0, goc: [0, -18], vien: 1, ve: `<g transform="scale(.88 1)">${ve}</g>` }), mu = (ve, goc = [0, -110]) => ({ lop: 'truoc', thu: 1, goc, vien: 1, ve: `<g transform="scale(.88 1)">${ve}</g>` })
    const than = (d, mau) => mien(d, mau, 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"')
    return [
      // Mông: váy xoè xếp li đầy hoa, vòng cổ bạc, khăn quấn kẻ ô.
      () => [vay(than('M-31-34Q0-28 31-34L32-18H-32Z', '#2b2a4a') + than('M-32-19H32L46 6Q0 16-46 6Z', '#3f8fd0') + mien('M-39-7Q0 3 39-7L43 0Q0 11-43 0Z', '#e8527a') + vach('M-22-17L-31 9M-8-17L-11 11M8-17L11 11M22-17L31 9', '#fffdf6', 2.2) + hoaNho(-20, -2, 3.6, '#fffdf6') + hoaNho(0, 1, 3.6, '#ffd23c', '#e8527a') + hoaNho(20, -2, 3.6, '#fffdf6') + vach('M-21-33Q0-12 21-33', '#dfe6ea', 6) + cham(0, -22, 4.6, '#dfe6ea')), mu(than('M-35-92Q-42-126 0-132Q42-126 35-92Q0-104-35-92Z', '#e8527a') + vach('M-32-112Q0-124 32-112M-34-101Q0-113 34-101', '#fffdf6', 4.4) + vach('M-18-127V-97M0-130V-102M18-127V-97', '#2b2a4a', 3.6))],
      // Tạng: áo choàng nâu viền lông, tạp dề sọc, mũ lông.
      () => [vay(than('M-31-35Q0-29 31-35L40 6Q0 12-40 6Z', '#8a4b2a') + vach('M-27-35Q0-20 16-10', '#fdf3e4', 9) + mien('M-19-14H19L21 6H-21Z', '#f2b632') + vach('M-19-8H19', '#c93a2e', 4.4) + vach('M-20-2H20', '#2f7d6b', 4.4) + vach('M-21 4H21', '#3f6fc0', 4.4) + vach('M-38 6H38', '#fdf3e4', 3)), mu(than('M-28-108Q-28-142 0-144Q28-142 28-108Z', '#c9822e') + than('M-42-97Q-42-118-24-113Q-12-124 0-116Q12-124 24-113Q42-118 42-97Q0-110-42-97Z', '#fdf3e4'))],
      // Duy Ngô Nhĩ: váy vằn nhiều màu, áo ghi lê đen, mũ hoa thêu vuông.
      () => [vay(than('M-31-35Q0-29 31-35L43 6Q0 14-43 6Z', '#f2b632') + vach('M-36-17l9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8', '#c93a2e', 5) + vach('M-39-3l10-8 9 8 10-8 10 8 10-8 9 8 10-8 10 8', '#2f7d6b', 5) + mien('M-31-35L-11-33L-10-5L-35-2Z', '#4a2a68') + mien('M31-35L11-33L10-5L35-2Z', '#4a2a68')), mu(than('M-27-106L-21-136H21L27-106Q0-115-27-106Z', '#1f6e5a') + vach('M-23-114Q0-121 23-114', '#fffdf6', 3.4) + hoaNho(-9, -125, 3.8, '#fffdf6', '#c93a2e') + hoaNho(9, -125, 3.8, '#fffdf6', '#c93a2e'))],
      // Mãn: sườn xám ngọc, mũ cánh đen to cài hoa, tua rua.
      () => [vay(than('M-30-35Q0-29 30-35L34 8H-34Z', '#2f9c94') + vach('M0-32Q12-28 25-18', '#fffdf6', 3.6) + cham(9, -28, 3.2, '#f2b632') + cham(21, -21, 3.2, '#f2b632') + hoaNho(-15, -8, 5, '#fdf3e4') + hoaNho(14, 0, 3.6, '#f7a1b5') + vach('M-33 6H33', '#f2b632', 5)), mu(than('M-52-148H52Q58-133 48-121H16V-106H-16V-121H-48Q-58-133-52-148Z', '#2b2622') + hoaNho(0, -135, 12, '#f27a9b') + hoaNho(-33, -135, 6.4, '#fffdf6') + hoaNho(33, -135, 6.4, '#fffdf6') + vach('M-48-121v26M48-121v26', '#e2402f', 5.4))],
      // Hán: áo vạt chéo đỏ tà rộng, búi tóc cài trâm.
      () => [vay(than('M-31-35Q0-29 31-35L44 7Q0 14-44 7Z', '#d0342c') + vach('M-22-36L12-10', '#fffdf6', 6.5) + vach('M22-36L3-20', '#fffdf6', 6.5) + mien('M-35-12H35L36-4H-36Z', '#f2b632') + mien('M-4-4H4L7 9H-7Z', '#f2b632') + vach('M-41 7Q0 13 41 7', '#f2b632', 3)), mu(cham(0, -131, 16, '#2b2622', 'stroke="#c93a2e" stroke-width="5.5"') + vach('M-32-140L32-122', '#f2b632', 5.4) + cham(-34, -141, 6.4, '#e2402f') + vach('M-34-135v20', '#f2b632', 3.4), [0, -124])],
    ][+loai]()
  }
  const X_TOC = [132, 322, 512, 702, 892], Y_TOC = [920, 838, 920, 838, 920]
  CANH.族 = {
    lon: 2.9, dat: 884, D: 8,
    vai: Object.fromEntries([1, 3, 0, 2, 4].map((i) => ['t' + i, { ai: 'muctinh', x: X_TOC[i], y: Y_TOC[i], lon: 0.95, them: ['toc47 ' + i, `mieng 0 cuoi ${f(1.2 + i * 0.12)} ha ${f(2.3 + i * 0.12)} cuoi ${f(3.6 + i * 0.12)} ha ${f(4.7 + i * 0.12)} cuoi 6.3 cuoito 8`] }])),
    dien: [],
    sua(the, ta, vai) {
      const cung = muot((ta - 6.2) / 0.6), mua = khoang(ta, 0.55, 6.2, 0.3)
      X_TOC.forEach((X, i) => {
        const p = the['t' + i], m = vai['t' + i].m, w = (ta - 0.6 - i * 0.13) * PI * 1.05, ben = S(w), nhun = Math.max(0, S(w * 2))
        m.x = X + 20 * ben * mua
        m.y = tron(Y_TOC[i], [930, 862, 826, 862, 930][i], cung)
        p.hien *= 1 + [0.05, -0.02, -0.08, -0.02, 0.05][i] * cung
        p.rot += 9 * ben * mua; p.q += 0.075 * nhun * mua; p.dy -= 16 * Math.max(0, -S(w * 2)) * mua
        p.gx = 0.7 * ben * mua; p.gy = 0
        if (ta > 1.2 && ta < 6.2) p.mat = Math.sin(w) > 0.55 ? 'vui' : null
        if (ta >= 6.5) p.mat = 'vui'
      })
      const gio = len(ta, 0.35, 0.4)
      for (let i = 0; i < 4; i++) {
        const a = vai['t' + i].m, b = vai['t' + (i + 1)].m, pa = the['t' + i], pb = the['t' + (i + 1)], A = a.raSan(pa, [21, -30]), B = b.raSan(pb, [-21, -30])
        const X = (A[0] + B[0]) / 2, Y = (A[1] + B[1]) / 2 + 2 - 20 * S((ta - 0.6 - i * 0.13) * PI * 2.1) * mua
        toi(a, pa, 'P', X + 4, Y, gio, { k: 0.35, tr: 1 }); toi(b, pb, 'T', X - 4, Y, gio, { k: 0.35, tr: 1 })
      }
      const vay = S(ta * 7)
      buong(the.t0, 'T', [-50, -66 - 26 * vay], gio, { k: 0.7 }); buong(the.t4, 'P', [50, -66 + 26 * vay], gio, { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#bfe6f2') + cham(830, 190, 74, '#ffd56a') + mien('M-20 620L150 420L330 600L540 380L760 600L900 460L1044 590V760H-20Z', '#8fc59a') + mien('M-20 700Q260 600 520 680T1044 660V820H-20Z', '#aad47a') + gach(780, '#e8c98a', '#c29a55')
        // Dây cờ đuôi nheo.
        s += net('M-20 90Q512 220 1044 90', '#8d5a2e', 7) + Array.from({ length: 13 }, (_, i) => { const u = (i + 0.5) / 13, X = -20 + 1064 * u, Y = 90 + 260 * u * (1 - u), w = 6 * S(ta * 5 + i); return mien(`M${f(X - 28)} ${f(Y - 2)}L${f(X + 28)} ${f(Y + 2)}L${f(X + w)} ${f(Y + 62)}Z`, ['#d52f3c', '#f2b632', '#3f8fd0', '#e8527a', '#2f9c94'][i % 5], 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') }).join('')
        sau(mo(h, s))
        let o = ''
        const notNhac = (X, Y, mau) => E(X, Y, 14, 10, mau, `transform="rotate(-20 ${f(X)} ${f(Y)})"`) + net(`M${f(X + 12)} ${f(Y - 2)}v-42q18 4 20 22`, mau, 8)
        if (ta > 0.6) for (let i = 0; i < 6; i++) { const u = (ta * 0.45 + i / 6) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), notNhac(110 + i * 164 + 24 * S(u * 7 + i), 450 - 170 * u, ['#d52f3c', '#3f8fd0', '#8a4a7c'][i % 3])) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 省: sáu mảnh đất khít thành một tỉnh, viền đỏ, cắm cờ ================= */
  const NUT47 = [[[-330, -206], [-118, -296], [138, -244], [342, -226]], [[-392, 24], [-112, -26], [116, 36], [392, -8]], [[-296, 244], [-138, 300], [152, 262], [326, 236]]]
  const xao = (i) => Math.sin(i * 12.9898) * 43758.5453 % 1
  /** Đường ranh từ a tới b: thêm hai khúc gập, giống nhau cho cả hai mảnh chung ranh. */
  const ranh = (a, b, seed, k) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [0.34, 0.67].map((u, i) => { const q = xao(seed * 3 + i + 1) * k; return [a[0] + dx * u - (dy / L) * q, a[1] + dy * u + (dx / L) * q] }) }
  const NGANG47 = NUT47.map((h, r) => [0, 1, 2].map((c) => ranh(h[c], h[c + 1], r * 7 + c + 3, 34)))
  const DOC47 = [0, 1].map((r) => [0, 1, 2, 3].map((c) => ranh(NUT47[r][c], NUT47[r + 1][c], 40 + r * 9 + c, 30)))
  const MANH47 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]].map(([r, c]) => {
    const P = [NUT47[r][c], ...NGANG47[r][c], NUT47[r][c + 1], ...DOC47[r][c + 1], NUT47[r + 1][c + 1], ...[...NGANG47[r + 1][c]].reverse(), NUT47[r + 1][c], ...[...DOC47[r][c]].reverse()]
    const X = P.map((q) => q[0]), Y = P.map((q) => q[1]), cx = (Math.min(...X) + Math.max(...X)) / 2, day = Math.max(...Y), w = Math.max(...X) - Math.min(...X), H = day - Math.min(...Y)
    const R = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; for (let j = 0; j < 4; j++) R.push([a[0] + ((b[0] - a[0]) * j) / 4 - cx, a[1] + ((b[1] - a[1]) * j) / 4 - day]) })
    return { cx, day, w, H, D: 'M' + R.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z' }
  })
  const MAU47 = ['#7fb255', '#d9b64a', '#5a9b6a', '#c9c25a', '#8ec06a', '#d69a4a'], XANH47 = '#86b65c'
  MANH47.forEach((q, i) => { NHAN_VAT['dat47_' + i] = vat('Mảnh đất', q.w, q.H, q.D, { x: 30, y: -q.H / 2, to: 0 }, () => [], { mau: { mau: MAU47[i] } }) })
  const VIEN47 = (() => { const P = [...[0, 1, 2].flatMap((c) => [NUT47[0][c], ...NGANG47[0][c]]), ...[0, 1].flatMap((r) => [NUT47[r][3], ...DOC47[r][3]]), ...[2, 1, 0].flatMap((c) => [NUT47[2][c + 1], ...[...NGANG47[2][c]].reverse()]), ...[1, 0].flatMap((r) => [NUT47[r + 1][0], ...[...DOC47[r][0]].reverse()])]; return 'M' + P.map(([x, y]) => `${f(x + 512)} ${f(y + 560)}`).join('L') + 'Z' })()
  const LECH47 = [[-1.0, -1.0, -9], [0.3, -1.25, 7], [1.0, -0.9, 11], [-0.9, 1.0, 8], [0.1, 1.15, -7], [1.05, 1.0, -10]]
  CANH.省 = {
    lon: 1.0, dat: 560, D: 7.8,
    vai: Object.assign(Object.fromEntries(MANH47.map((q, i) => ['m' + i, { ai: 'dat47_' + i, x: 512 + q.cx + LECH47[i][0] * 58, y: 560 + q.day + LECH47[i][1] * 66 }])), { muc: { ai: 'muctinh', x: 424, y: 640, lon: 3.15, rieng: 1, them: ['mieng 0 cuoi 6.2 cuoito 7.8'] } }),
    dien: [],
    /** Mảnh i đã khít bao nhiêu (0…1). */
    khit(ta, i) { const t = [0.6, 1.05, 1.5, 1.95, 2.4, 2.85][i]; return muot((ta - t) / 0.34) },
    sua(the, ta, vai) {
      const gop = muot((ta - 4.0) / 0.6)
      MANH47.forEach((q, i) => {
        const p = the['m' + i], m = vai['m' + i].m, u = this.khit(ta, i), t = [0.6, 1.05, 1.5, 1.95, 2.4, 2.85][i]
        m.x = 512 + q.cx + LECH47[i][0] * 58 * (1 - u); m.y = 560 + q.day + LECH47[i][1] * 66 * (1 - u)
        p.rot = LECH47[i][2] * (1 - u); p.q = 0.05 * xung(ta, t + 0.3, t + 0.55); p.dat = 0; p.nhinRot = 0; p.dy = 0; p.dx = 0
        m.g.style.setProperty('--muc', pha(MAU47[i], XANH47, gop))
      })
      const c = the.muc, m = vai.muc.m, roi = kep((ta - 5.55) / 0.35)
      c.hien = ta > 5.5 ? 1 : 0; m.y = tron(-60, 640, roi * roi); c.dat = ta > 5.9 ? 1 : 0; c.q += 0.14 * xung(ta, 5.9, 6.2)
      anTay(c, 'P'); c.gx = ta < 6.6 ? 0.8 : 0; c.gy = ta < 6.6 ? -0.3 : 0.3; if (ta > 6.6) c.mat = 'vui'
      buong(c, 'T', [-52, -92 + 8 * S(ta * 9)], len(ta, 6.6, 0.3), { k: 0.7 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), mc = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#a9d6ec')
        for (let i = 0; i < 14; i++) { const X = (i * 277) % 1000 + 12 + 10 * S(ta * 2 + i), Y = (i * 431) % 990 + 18; s += net(`M${f(X - 30)} ${f(Y)}q15-14 30 0t30 0`, '#fffdf6', 6) }
        // Bóng mảnh đất.
        MANH47.forEach((q, i) => { const m = x.vai['m' + i].m, p = the['m' + i]; s += `<path d="${q.D}" fill="#5f8a9e" opacity=".45" transform="translate(${f(m.x + 8)} ${f(m.y + 20)}) rotate(${f(p.rot)})"/>` })
        sau(mo(h, s))
        let o = ''
        // Ranh giới trong, mờ dần khi cả vùng thành một.
        const gop = muot((ta - 4.0) / 0.6)
        if (gop < 1) MANH47.forEach((q, i) => { o += mo(1 - gop, theoNguoi(x.vai['m' + i].m, the['m' + i], `<path d="${q.D}" fill="none" stroke="#f6edc8" stroke-width="7" stroke-linejoin="round"/>`)) })
        MANH47.forEach((q, i) => { const t = [0.6, 1.05, 1.5, 1.95, 2.4, 2.85][i] + 0.3; o += toe(512 + q.cx, 560 + q.day - q.H / 2, (ta - t) / 0.35, { n: 8, r: 80, d: 70, w: 15, mau: '#fffdf6' }) })
        // Cây, nhà nhỏ trên đất.
        const nhaTi = (X, Y) => hop(X - 22, Y - 30, X + 22, Y, 3, '#fdf3e4') + mien(`M${X - 30} ${Y - 28}L${X} ${Y - 56}L${X + 30} ${Y - 28}Z`, '#c95a3a'), cayTi = (X, Y) => net(`M${X} ${Y}v-22`, '#7d4f28', 8) + cham(X, Y - 36, 22, '#3f7d46')
        const DO = [[0, -40, -30, nhaTi], [1, -10, -10, cayTi], [2, 20, -20, nhaTi], [3, 0, 10, cayTi], [4, -50, 30, cayTi], [4, 66, 36, nhaTi], [5, 20, 0, cayTi]]
        for (const [i, a, b, ve1] of DO) { const q = MANH47[i]; o += theoNguoi(x.vai['m' + i].m, the['m' + i], ve1(a, f(-q.H / 2 + b))) }
        // Viền ngoài đỏ chạy một vòng rồi nháy.
        const chay = muot((ta - 3.45) / 0.95)
        if (chay > 0.01) { const nhay = ta > 4.45 && ta < 5.45 && (ta * 3.4) % 1 > 0.55; o += `<path d="${VIEN47}" pathLength="100" fill="none" stroke="#fffdf6" stroke-width="30" stroke-linejoin="round" stroke-dasharray="${f(100 * chay)} 120"/><path d="${VIEN47}" pathLength="100" fill="none" stroke="${nhay ? '#ff9a5a' : '#d52f3c'}" stroke-width="18" stroke-linejoin="round" stroke-dasharray="${f(100 * chay)} 120"/>` }
        // Vùng đất mở mắt.
        const mat = nay((ta - 5.05) / 0.35)
        if (mat > 0.02) {
          const nhin = ta < 5.9 ? [0, -9] : ta < 6.6 ? [-4, -6] : [0, 0], vui = ta > 6.6
          let k = ''
          for (const X of [-80, 80]) k += vui ? net(`M${X - 30} 8q30-42 60 0`, '#1d1a16', 16) : cham(X, 0, 40, '#fffdf6') + cham(X + nhin[0], nhin[1], 21, '#1d1a16') + cham(X + nhin[0] + 7, nhin[1] - 8, 7, '#fffdf6')
          k += vui ? mien('M-52 58Q0 128 52 58Z', '#7a2c24') : net('M-30 72Q0 94 30 72', '#1d1a16', 13)
          k += cham(-148, 52, 24, '#f08a76', 'opacity=".75"') + cham(148, 52, 24, '#f08a76', 'opacity=".75"')
          o += G(512, 742, 0, mat * 0.9, k)
        }
        // Lá cờ trơn cắm giữa.
        const cam = muot((ta - 5.95) / 0.2)
        if (cam > 0.01) { const Y = tron(550, 646, cam); o += E(664, 646, 34, 12, '#5d8a3e') + coTron(664, Y, 330, 180, ta); const c = the.muc; o += tua([goVai(mc, c, 'P'), [590, 600], [648, 548]], len(ta, 5.95, 0.15), [24, 17], 0.25) + cuon(664, 540, 26, 28, 1) + toe(664, 644, (ta - 6.12) / 0.4, { n: 7, r: 30, d: 46, w: 12, mau: '#fffdf6', g0: 180, g1: 360 }) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 政: vào toà nhà cột trắng, mặt tiền mở ra, lần lượt ký vào sổ to ================= */
  DO_THEM.vest47 = (k, mau = 'cham') => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-36, M[mau]) + mien('M-13-37L0-10L13-37Z', '#fffdf6') + mien('M-3.5-34H3.5L6-19L0-12L-6-19Z', '#c93a2e') + vach('M-17-36L-4-9M17-36L4-9', '#fffdf6', 2) }]
  const VAO = [[122, 232], [306, 410], [718, 588], [902, 766]]
  CANH.政 = {
    lon: 3.0, dat: 952, D: 8.2,
    vai: Object.fromEntries(['cham', 'ngoc', 'nau', 'tia'].map((mau, i) => ['q' + i, { ai: 'muctinh', x: VAO[i][0], y: 952, lon: 0.72, them: ['vest47 ' + mau, `mieng 0 ngang 0.5 cuoi 2.6 ngang ${f(3.55 + i * 0.45)} cuoito ${f(4.2 + i * 0.45)} cuoi 5.8 cuoito 8.2`] }])),
    dien: [],
    sua(the, ta, vai) {
      const trong = ta >= 2.55
      VAO.forEach(([X0, X1], i) => {
        const p = the['q' + i], m = vai['q' + i].m
        if (!trong) {
          const t0 = 0.5 + i * 0.12, u = kep((ta - t0) / 1.55)
          m.x = tron(X0, 368 + i * 96, muot((u - 0.45) / 0.55)); m.y = tron(952, 724, u); p.hien *= 1 - 0.36 * u; p.mo = 1 - muot((ta - 2.3) / 0.2)
          p.dy -= 26 * Math.abs(S(u * PI * 3)); p.rot += 4 * S(u * PI * 6); p.gy = -0.5; p.gx = 0; p.dat = p.mo < 0.5 ? 0 : 1 - 0.6 * Math.abs(S(u * PI * 3))
        } else {
          m.x = X1; m.y = 692; p.mo = muot((ta - 2.95) / 0.3); p.dat = 0
          const t = 3.45 + i * 0.45, ky = khoang(ta, t - 0.05, t + 0.42, 0.1)
          p.gx = ta < 5.6 ? kep((this.so(ta) - X1) / 200, -1, 1) : 0; p.gy = ta < 5.6 ? 0.8 : 0
          if (ky > 0.01) { toi(m, p, 'P', X1 + 36 + 12 * S(ta * 26) * kep((t + 0.2 - ta) * 8), 664, ky, { k: 0.8, tr: 1 }); p.q += 0.03 * ky }
          if (ta > t + 0.3 && ta < t + 0.6) p.mat = 'vui'
          const gat = xung(ta, 5.75, 6.15) + xung(ta, 6.3, 6.7); p.q += 0.09 * gat; if (gat > 0.4) p.mat = 'ngu'
          if (ta > 6.8) p.mat = 'vui'
        }
      })
      // Bắt chót tua giữa hai con cạnh nhau.
      const noi = len(ta, 6.75, 0.35)
      if (noi > 0) for (let i = 0; i < 3; i++) {
        const X = (VAO[i][1] + VAO[i + 1][1]) / 2, Y = 634 + 10 * S(ta * 9) * len(ta, 7.1, 0.2)
        toi(vai['q' + i].m, the['q' + i], 'P', X + 5, Y, noi, { k: 0.8, tr: 1 }); toi(vai['q' + (i + 1)].m, the['q' + (i + 1)], 'T', X - 5, Y, noi, { k: 0.8, tr: 1 })
      }
    },
    /** Chỗ quyển sổ trên bàn. */
    so(ta) { return moc(ta, [[0, 232], [3.75, 232], [3.9, 410], [4.2, 410], [4.35, 588], [4.65, 588], [4.8, 766], [5.2, 766], [5.6, 500]])[0] },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), mo_ = muot((ta - 2.65) / 0.45)
        let s = nen('#bfe3f5') + gach(946, '#c9c2b2', '#a89f8c')
        s += coTron(512, 184, 132, 150, ta)
        // Mái tam giác, diềm, thân nhà, bậc thềm.
        s += mien('M62 316L512 150L962 316Z', '#f3ead8', 'stroke="#c7b894" stroke-width="10" stroke-linejoin="round"') + cham(512, 262, 34, '#e3d5b4') + hop(70, 316, 954, 372, 8, '#e3d5b4', 'stroke="#c7b894" stroke-width="6"')
        for (const [i, Y] of [[0, 760], [1, 724], [2, 690]]) s += hop(60 + i * 34, Y, 964 - i * 34, i ? Y + 36 : 946, 6, ['#d9cfb8', '#e6ddc6', '#efe7d2'][i], 'stroke="#b9ac8c" stroke-width="5"')
        s += hop(94, 372, 930, 690, 0, '#d8ccae')
        // Bên trong (lộ ra khi mặt tiền mở).
        if (mo_ > 0.01) s += hop(130, 372, 894, 724, 0, '#8a4a34') + [200, 410, 620, 830].map((X) => hop(X - 46, 420, X + 46, 540, 40, '#a8603f', 'stroke="#e0b45a" stroke-width="7"')).join('') + net('M512 372v40', '#e0b45a', 7) + cham(512, 430, 22, '#ffe9a0')
        // Mặt tiền: hai cánh trượt sang hai bên.
        const canh = (sg) => { let k = hop(sg < 0 ? 130 : 512, 372, sg < 0 ? 512 : 894, 690, 0, '#d8ccae'); k += hop(sg < 0 ? 414 : 512, 470, sg < 0 ? 512 : 610, 690, 0, '#7a4a30'); for (const X of sg < 0 ? [184, 310, 420] : [604, 714, 840]) k += hop(X - 26, 388, X + 26, 676, 8, '#fffdf6', 'stroke="#c7b894" stroke-width="5"') + hop(X - 36, 372, X + 36, 396, 4, '#f3ead8') + hop(X - 36, 668, X + 36, 690, 4, '#f3ead8') + net(`M${X - 9} 404V660M${X + 9} 404V660`, '#e3d5b4', 5); return k }
        for (const sg of [-1, 1]) if (mo_ < 1) s += G(sg < 0 ? 130 : 894, 0, 0, tron(1, 0.12, mo_), `<g transform="translate(${sg < 0 ? -130 : -894} 0)">${canh(sg)}</g>`, 1)
        for (const X of [104, 920]) s += hop(X - 30, 372, X + 30, 690, 8, '#fffdf6', 'stroke="#c7b894" stroke-width="5"')
        sau(mo(h, s))
        let o = ''
        if (ta > 2.75) {
          const vao = muot((ta - 2.85) / 0.35)
          let b = hop(112, 668, 912, 704, 12, '#b0713a', VIEN) + hop(132, 702, 892, 800, 8, '#8d5a2e') + net('M220 724v54M470 724v54M560 724v54M804 724v54', '#7d4f28', 9)
          // Quyển sổ trượt tới từng con.
          const X = this.so(ta), so_ = [0, 1, 2, 3].filter((i) => ta > 3.45 + i * 0.45 + 0.28).length
          b += mien(`M${f(X - 80)} 726L${f(X - 66)} 668Q${f(X - 33)} 660 ${f(X)} 672Q${f(X + 33)} 660 ${f(X + 66)} 668L${f(X + 80)} 726Q${f(X + 40)} 718 ${f(X)} 732Q${f(X - 40)} 718 ${f(X - 80)} 726Z`, '#fffdf6', 'stroke="#a8522f" stroke-width="9" stroke-linejoin="round"') + net(`M${f(X)} 672V730`, '#d8cfbd', 5)
          // Chữ ký và dấu đỏ tích dần trên trang.
          for (let i = 0; i < so_; i++) { const Y = 679 + i * 10; b += net(`M${f(X - 60)} ${Y}q8-8 14 0t14 0t14-3`, '#31414f', 4) + cham(f(X + 22 + (i % 2) * 24), f(682 + Math.floor(i / 2) * 22), 10, '#c93a2e') }
          o += mo(vao, b)
          // Con dấu đóng cộp.
          for (let i = 0; i < 4; i++) {
            const t = 3.45 + i * 0.45 + 0.28, u = ta - (t - 0.18); if (u < 0 || u > 0.4) continue
            const Xd = this.so(t) + 46, Y = u < 0.18 ? tron(480, 676, (u / 0.18) ** 2) : tron(676, 540, muot((u - 0.22) / 0.18))
            o += G(Xd, Y, 0, 1, hop(-30, -16, 30, 14, 6, '#b0713a', VIEN) + hop(-12, -52, 12, -14, 8, '#b0713a', VIEN) + hop(-30, 8, 30, 20, 3, '#c93a2e')) + toe(Xd, 694, (ta - t) / 0.3, { n: 7, r: 40, d: 40, w: 11, mau: '#c93a2e', g0: -150, g1: -30 })
          }
          for (let i = 0; i < 3; i++) { const Xn = (VAO[i][1] + VAO[i + 1][1]) / 2; o += toe(Xn, 628, (ta - 7.15) / 0.45, { n: 8, r: 24, d: 40, w: 10, mau: '#ffd23c' }) }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 权: giơ con dấu vàng, cả đám đứng nghiêm, chỉ đâu đi đó ================= */
  const DAN = [140, 326, 512, 698, 884]
  const conDau = () => hop(-66, -20, 66, 40, 10, '#f2b632', VIEN) + hop(-50, 36, 50, 56, 4, '#c93a2e', 'stroke="#fffdf6" stroke-width="6"') + hop(-26, -52, 26, -16, 8, '#f7cb4a', VIEN) + cham(0, -66, 32, '#f7cb4a', 'stroke="#fffdf6" stroke-width="7"') + cham(-10, -76, 9, '#fff3b0') + net('M-48 4H48', '#c28f1e', 7)
  CANH.权 = {
    lon: 3.0, dat: 940, D: 8,
    vai: Object.assign({ chu: { ai: 'muctinh', x: 512, y: 604, lon: 0.96, them: ['aomau tia', 'mieng 0 meo 1.45 cuoito 2.6 ha 3.5 cuoi 3.7 ha 4.6 cuoi 4.85 o 5.4 cuoito 8'] } }, Object.fromEntries(['cam', 'lam', 'luc', 'nghe', 'hong'].map((mau, i) => ['d' + i, { ai: 'muctinh', x: DAN[i], y: 940, lon: 0.63, them: ['aomau ' + mau, ['mieng 0 ha 1.7 ngang 4.85 ha 5.4 ngang 8', 'mieng 0 o 1.7 ngang 4.85 rang 5.4 ngang 8', 'mieng 0 cuoito 1.7 ngang 4.85 o 5.4 ngang 8', 'mieng 0 meo 1.7 ngang 4.85 cuoito 5.4 ngang 8', 'mieng 0 rang 1.7 ngang 4.85 ha 5.4 ngang 8'][i]] }]))),
    dien: [],
    /** Mức nghiêm: 1 đứng nghiêm, 0 nhốn nháo. */
    nghiem(ta) { return muot((ta - 1.75) / 0.14) * (1 - muot((ta - 4.85) / 0.2)) + muot((ta - 5.45) / 0.14) },
    sua(the, ta, vai) {
      const n = this.nghiem(ta), loan = 1 - n, trai = muot((ta - 2.9) / 0.3) * (1 - muot((ta - 3.9) / 0.3)), phai = muot((ta - 3.9) / 0.3) * (1 - muot((ta - 4.85) / 0.25))
      DAN.forEach((X, i) => {
        const p = the['d' + i], m = vai['d' + i].m, w = ta * (9 + i) + i * 2.3
        m.x = X + 58 * (phai - trai) + 22 * S(ta * (4 + i * 0.7) + i) * loan
        p.dy -= 62 * Math.abs(S(w * 0.7)) * loan + 16 * Math.abs(S(ta * 14)) * (xung(ta, 2.9, 3.25) + xung(ta, 3.9, 4.45))
        p.rot += 13 * S(w * 0.6) * loan; p.q -= 0.05 * n; p.dat = loan > 0.5 ? 0.4 : 1
        if (loan > 0.5) { p.gx = S(w * 0.5); p.gy = S(w * 0.3) * 0.7; p.mat = ['xoay', 'vui', null, 'chat', 'tron'][i]; for (const [t, sg] of [['T', -1], ['P', 1]]) buong(p, t, [sg * 50, -52 + 30 * S(w + sg)], loan, { k: 0.8 }) }
        else {
          p.gx = trai > 0.5 ? -1 : phai > 0.5 ? 1 : 0; p.gy = trai + phai > 0.5 ? 0 : -0.8; p.mat = null
          for (const [t, sg] of [['T', -1], ['P', 1]]) buong(p, t, [sg * 37, -6], n, { k: 0.15 })
        }
      })
      const c = the.chu, m = vai.chu.m, gio = muot((ta - 1.5) / 0.18) * (1 - muot((ta - 4.75) / 0.25)) + muot((ta - 5.35) / 0.18)
      c.dat = 1
      anTay(c, 'P'); c.q -= 0.05 * gio; c.dy -= 14 * xung(ta, 1.55, 1.85) + 14 * xung(ta, 5.4, 5.7)
      c.gx = loan > 0.5 ? S(ta * 6) * 0.8 : trai > 0.5 ? -1 : phai > 0.5 ? 1 : 0; c.gy = loan > 0.5 ? 0.5 : 0
      if (trai > 0.5 || phai > 0.5) c.mat = 'gian'; else if (ta > 1.6 && ta < 2.9) c.mat = 'vui'; else if (ta > 5.6) c.mat = 'vui'; else if (ta < 1.5) c.mat = 'buon'
      if (trai > 0) buong(c, 'T', [-66, -52], trai, { k: 0.3 })
      else buong(c, 'T', [-40, -20], gio, { k: 1.4 })
      c.rot += -6 * trai + 6 * phai
    },
    /** Chỗ con dấu. */
    dau(ta) { return moc(ta, [[0, 672, 532, 0], [1.45, 672, 532, 0], [1.68, 668, 200, 0], [3.85, 668, 200, 0], [4.15, 742, 446, 62], [4.6, 742, 446, 62], [4.95, 672, 532, 0], [5.3, 672, 532, 0], [5.55, 668, 200, 0]]) },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.chu.m
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y, g] = this.dau(ta), cao = kep((460 - Y) / 200)
        let s = nen('#f6e1b8')
        if (cao > 0.05) for (let i = 0; i < 14; i++) { const a = (i / 14) * PI * 2 + ta * 0.5; s += mien(`M${f(X)} ${f(Y)}L${f(X + C(a) * 1300)} ${f(Y + S(a) * 1300)}L${f(X + C(a + 0.2) * 1300)} ${f(Y + S(a + 0.2) * 1300)}Z`, '#ffd56a', `opacity="${r2(cao * 0.8)}"`) }
        s += gach(940, '#c48a4e', '#8f5a2e')
        s += hop(368, 600, 656, 628, 10, '#c93a2e', VIEN) + hop(388, 626, 636, 736, 8, '#a8522f') + net('M408 660H616', '#f2b632', 10)
        sau(mo(h, s))
        let o = ''
        const c = the.chu, A = goVai(m, c, 'P')
        const T = g > 30 ? [X - 60, Y - 10] : [X - 26, Y + 40]
        o += vuon(A, T, 74, g > 30 ? 30 : 10, 1, [19, 13]) + G(X, Y, g, 1, conDau()) + cuon(T[0] + 10, T[1], 20, 22, 1)
        o += toe(668, 190, (ta - 1.7) / 0.55, { n: 14, r: 100, d: 120, w: 20, mau: '#f2a81c' }) + toe(668, 190, (ta - 5.57) / 0.55, { n: 14, r: 100, d: 120, w: 20, mau: '#f2a81c' })
        for (const t of [1.8, 5.5]) if (ta > t && ta < t + 0.35) for (const Xd of DAN) o += net(`M${Xd} 690v34M${Xd - 34} 702l10 24M${Xd + 34} 702l-10 24`, '#8d5a2e', 9)
        // Mũi tên theo hướng chỉ.
        for (const [a, b, Xm, sg] of [[2.9, 3.75, 200, -1], [3.95, 4.75, 900, 1]]) { const k = khoang(ta, a, b, 0.15); if (k > 0.02) o += mo(k, G(Xm + sg * 26 * Math.abs(S(ta * 8)), 420, 0, 1, mien(`M${-sg * 90} -26H${sg * 10}V-66L${sg * 96} 0L${sg * 10} 66V26H${-sg * 90}Z`, '#d52f3c', VIEN))) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 职: biển tên một sao, hai sao, ba sao; ghế to dần ================= */
  const ngoiSao47 = (x, y, r, mau = '#ffd23c') => mien(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.46 : r; return `${i ? 'L' : 'M'}${f(x + C(a) * q)} ${f(y + S(a) * q)}` }).join('') + 'Z', mau, 'stroke="#a8741c" stroke-width="6" stroke-linejoin="round"')
  /** Áo ôm thân (toạ độ riêng của mực), cổ ở y = y0. */
  const aoThan = (y0, mau) => mien(`M-31 ${y0}Q0 ${y0 + 7} 31 ${y0}L29-4Q0 6-29-4Z`, mau)
  const bien = (n) => hop(-150, -62, 150, 62, 18, ['#c9b48a', '#cfd8de', '#fbe08a'][n - 1], 'stroke="#fffdf6" stroke-width="9"') + Array.from({ length: n }, (_, i) => ngoiSao47((i - (n - 1) / 2) * 90, 3, 40)).join('')
  CANH.职 = {
    lon: 3.0, dat: 728, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 728, lon: 1.12, them: ['mieng 0 meo 0.9 cuoi 2.2 cuoito 3.0 cuoi 4.0 cuoito 5.4 ha 6.0 o 7.4 meo 8'] } },
    dien: [],
    cap(ta) { return ta < 2.0 ? 1 : ta < 3.8 ? 2 : 3 },
    quay(ta) { const u = kep((ta - 5.75) / 1.75); return C(u * u * (3 - 2 * u) * PI * 6) },
    sua(the, ta, vai) {
      const p = the.muc, c = this.cap(ta)
      p.dat = 0
      p.dy -= 26 * (xung(ta, 2.0, 2.3) + xung(ta, 3.8, 4.1))
      if (ta < 0.9) { p.mat = 'long'; p.q += 0.05 } else if (ta < 1.95) p.mat = null
      else if (ta < 2.35) p.mat = 'tron'; else if (ta < 3.0) p.mat = 'vui'
      else if (ta >= 3.8 && ta < 4.15) p.mat = 'sao'; else if (ta >= 4.15 && ta < 5.75) p.mat = 'vui'
      if (c === 1) { p.gy = ta < 0.9 ? 0.6 : 0; anTay(p, 'T'); anTay(p, 'P') }
      if (c === 2) { buong(p, 'T', [-44, -30], 1, { k: 1.2 }); buong(p, 'P', [44, -30], 1, { k: 1.2 }) }
      if (c === 3) { p.q -= 0.05; buong(p, 'T', [-52, -44], 1, { k: 1.3 }); buong(p, 'P', [52, -44], 1, { k: 1.3 }) }
      const nga = len(ta, 5.35, 0.3)
      p.rot -= 11 * nga * (1 - muot((ta - 5.75) / 0.2))
      if (ta >= 5.75 && ta < 7.5) { p.mat = 'xoay'; buong(p, 'T', [-54, -84], 1, { k: 0.8 }); buong(p, 'P', [54, -84], 1, { k: 0.8 }) }
      if (ta >= 7.5) p.mat = 'chat'
      p.rot += 5 * S(ta * 9) * khoang(ta, 7.5, 7.9, 0.1)
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, co = boc(m)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, c = this.cap(ta), k = ta > 5.75 && ta < 7.5 ? this.quay(ta) : 1
        co(Math.abs(k) < 0.52 ? (k < 0 ? -0.52 : 0.52) : k, 1, 512, 728)
        const rong = muot((ta - 3.8) / 0.3)
        let s = nen(['#d9cdb4', '#cfe0e8', '#f3dcae'][c - 1]) + gach(928, '#a8784a', '#80582f')
        // Ghế: đẩu, ghế tựa, ghế da to.
        let g = ''
        if (c === 1) g = hop(392, 716, 632, 750, 12, '#b0713a', VIEN) + hop(404, 746, 434, 930, 6, '#8d5a2e') + hop(590, 746, 620, 930, 6, '#8d5a2e')
        else if (c === 2) g = hop(362, 420, 662, 752, 46, '#a8703c', VIEN) + net('M428 470V700M512 450V700M596 470V700', '#8d5a2e', 16)
        else g = hop(284, 262, 740, 758, 96, '#8c2a3a', 'stroke="#f2c14e" stroke-width="14"') + [[380, 360], [512, 330], [644, 360], [360, 480], [664, 480], [380, 600], [644, 600]].map(([X, Y]) => cham(X, Y, 11, '#f2c14e')).join('') + hop(244, 560, 344, 680, 40, '#a8394a', VIEN) + hop(680, 560, 780, 680, 40, '#a8394a', VIEN)
        const bung = 1 + 0.12 * (xung(ta, 2.0, 2.3) + xung(ta, 3.8, 4.1))
        s += G(512, 728, 0, Math.max(0.52, Math.abs(k)) * bung, `<g transform="translate(-512 -728)">${g}</g>`, bung)
        sau(mo(h, s))
        let o = ''
        // Cà vạt, áo vét.
        if (c === 2) o += theoNguoi(m, p, aoThan(-33, '#fffdf6') + mien('M-4-33H4L7-18L0-9L-7-18Z', '#c93a2e'))
        if (c === 3) o += theoNguoi(m, p, aoThan(-35, '#23304a') + mien('M-14-36L0-7L14-36Z', '#fffdf6') + mien('M-4-33H4L7-18L0-9L-7-18Z', '#c93a2e') + vach('M-18-35L-4-6M18-35L4-6', '#f2c14e', 2.4))
        if (Math.abs(k) < 0.99) o = `<g transform="translate(512 0) scale(${r2(Math.max(0.52, Math.abs(k)))} 1) translate(-512 0)">${o}</g>`
        // Bàn.
        const X0 = tron(188, 72, rong), X1 = tron(836, 952, rong)
        o += hop(X0 + 30, 716, X1 - 30, 932, 10, c === 3 ? '#7a3f28' : '#a8703c', VIEN) + hop(X0, 684, X1, 724, 12, c === 3 ? '#96522f' : '#c48a4e', VIEN) + (c === 3 ? net(`M${f(X0 + 62)} 750H${f(X1 - 62)}M${f(X0 + 62)} 902H${f(X1 - 62)}`, '#f2c14e', 9) : '')
        // Biển tên: cái mới đập xuống, hất cái cũ bay đi.
        const bienO = (n, t) => { const u = kep((ta - t + 0.22) / 0.22), sup = 0.16 * xung(ta, t, t + 0.25); return G(512, tron(-90, 824, u * u), 0, 1 + sup, bien(n), 1 - sup) }
        if (ta < 2.0) o += G(512, 824, 0, 1, bien(1))
        for (const [t, cu] of [[2.0, 1], [3.8, 2]]) { const u = (ta - t) / 0.55; if (u > 0 && u < 1) o += G(512 + (cu === 1 ? -640 : 640) * u, 824 - 300 * u + 420 * u * u, (cu === 1 ? -200 : 200) * u, 1, bien(cu)) }
        if (ta > 1.78 && ta < 3.8) o += bienO(2, 2.0)
        if (ta > 3.58) o += bienO(3, 3.8)
        for (const t of [2.0, 3.8]) o += toe(512, 846, (ta - t) / 0.4, { n: 10, r: 170, d: 80, w: 18, mau: '#fffdf6' })
        if (ta > 5.75 && ta < 7.5) for (const sg of [-1, 1]) for (let i = 0; i < 2; i++) o += net(`M${f(512 + sg * (250 + i * 50))} ${380 + i * 60}q${sg * 40} 80 0 170`, '#fffdf6', 14)
        if (c === 3 && ta < 5.4) for (const [X, Y, r, f0] of [[170, 300, 30, 0], [858, 270, 36, 2], [214, 520, 22, 4], [822, 540, 24, 1]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#f2a81c')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 责: bạn về hết, trực nhật lau bảng, xếp ghế, tắt đèn, khoá cửa rồi mới về ================= */
  const ghe47 = () => hop(-44, -70, 44, -52, 6, '#c48a4e', 'stroke="#fffdf6" stroke-width="6"') + hop(-44, -150, -26, -52, 6, '#c48a4e', 'stroke="#fffdf6" stroke-width="6"') + hop(-44, -150, 30, -124, 6, '#c48a4e', 'stroke="#fffdf6" stroke-width="6"') + hop(-42, -54, -26, 0, 4, '#8d5a2e') + hop(26, -54, 42, 0, 4, '#8d5a2e')
  const oViec = (i, ve1, k) => { const Y = 118 + i * 88; return ve1(92, Y) + hop(140, Y - 30, 200, Y + 30, 8, '#fffdf6', 'stroke="#8a6a3c" stroke-width="7"') + (k > 0.02 ? G(170, Y, 0, k, net('M-24 0L-6 20L30-28', '#2f8a46', 16)) : '') }
  const VIEC = [
    (x, y) => hop(x - 30, y - 16, x + 30, y + 6, 6, '#3f8fd0') + hop(x - 30, y + 6, x + 30, y + 20, 4, '#f4e0b8'),
    (x, y) => G(x + 4, y + 30, 0, 0.42, ghe47()),
    (x, y) => cham(x - 16, y, 18, 'none', 'stroke="#c28f1e" stroke-width="12"') + net(`M${x + 2} ${y}H${x + 34}M${x + 22} ${y}v16M${x + 34} ${y}v14`, '#c28f1e', 10),
  ]
  const chiaKhoa = (x, y, g) => G(x, y, g, 1, cham(0, 0, 17, 'none', 'stroke="#fffdf6" stroke-width="20"') + cham(0, 0, 17, 'none', 'stroke="#f2b632" stroke-width="12"') + net('M0 18V66M0 50h18M0 66h22', '#fffdf6', 18) + net('M0 18V66M0 50h18M0 66h22', '#f2b632', 11))
  CANH.责 = {
    lon: 3.0, dat: 930, D: 8.2,
    vai: Object.assign(Object.fromEntries(['lam', 'luc', 'hong'].map((mau, i) => ['b' + i, { ai: 'muctinh', x: [486, 640, 792][i], y: 930, lon: 0.52, them: ['aomau ' + mau, 'mieng 0 cuoito 8.2'] }])), { muc: { ai: 'muctinh', x: 226, y: 930, lon: 0.84, them: ['mieng 0 cuoi 0.5 ngang 1.3 cuoi 2.0 rang 3.3 cuoi 3.9 ngang 4.8 cuoi 5.6 cuoito 8.2'] } }),
    dien: [],
    cho(ta) { return moc(ta, [[0, 226], [1.35, 226], [1.55, 300], [2.3, 530], [2.55, 424], [3.0, 424], [3.4, 652], [3.95, 652], [4.35, 748], [5.3, 748], [5.5, 232], [8.2, 640]])[0] },
    sua(the, ta, vai) {
      ;['b0', 'b1', 'b2'].forEach((k, i) => {
        const p = the[k], m = vai[k].m, u = kep((ta - 0.45) / 1.0)
        m.x = [486, 640, 792][i] + 470 * u; p.dy -= 14 * Math.abs(S(u * PI * 4 + i)); p.rot += 4 * S(u * PI * 8); p.gx = u > 0.02 ? 0.8 : -0.8
        p.mo = 1 - muot((m.x - 862) / 60); p.dat = p.mo < 0.6 ? 0 : 1; p.mat = u > 0.05 ? 'vui' : null
        if (ta < 1.0) buong(p, 'T', [-52, -74 + 16 * S(ta * 14 + i)], khoang(ta, 0.1, 0.9, 0.15), { k: 0.7 })
      })
      const p = the.muc, m = vai.muc.m, x = this.cho(ta), di = Math.abs(this.cho(ta + 0.05) - this.cho(ta - 0.05)) > 1.5 ? 1 : 0
      m.x = x
      p.dy -= 9 * Math.abs(S(ta * 11)) * di; p.rot += 4 * S(ta * 11) * di
      if (ta < 1.3) { p.gx = 0.9; if (ta < 0.9) buong(p, 'P', [52, -74 + 14 * S(ta * 12)], khoang(ta, 0.2, 0.9, 0.15), { k: 0.7 }) }
      // Lau bảng: nhảy nhảy, tua phải đưa giẻ.
      const lau = khoang(ta, 1.4, 2.42, 0.15)
      if (lau > 0) { p.dy -= 34 * Math.abs(S(ta * 9)) * lau; p.dat = 1 - 0.6 * Math.abs(S(ta * 9)) * lau; toi(m, p, 'P', x + 128, 640 + 56 * S(ta * 15), lau, { k: 0.7 }); p.gx = 0.9; p.gy = -0.3 }
      // Xếp ghế.
      const xep = khoang(ta, 2.55, 3.15, 0.12)
      if (xep > 0) { p.q += 0.08 * xep; p.gx = 0.9; p.gy = 0.6 }
      // Tắt đèn.
      const tat = khoang(ta, 3.35, 3.95, 0.14)
      if (tat > 0) { toi(m, p, 'P', 812, 728 + 22 * muot((ta - 3.6) / 0.08), tat, { k: 0.6 }); p.gx = 0.9; p.gy = -0.2 }
      // Khoá cửa.
      const khoa = khoang(ta, 4.3, 5.2, 0.14)
      if (khoa > 0) { toi(m, p, 'P', 834, 778, khoa, { k: 0.6 }); p.gx = 0.9; p.gy = 0.2; if (ta > 4.85) p.mat = 'vui' }
      // Đường về.
      if (ta >= 5.3) { p.mat = 'vui'; p.gx = 0.5; p.dy -= 10 * Math.abs(S(ta * 7)); p.rot = 5 * S(ta * 3.5); buong(p, 'P', [56, -52 + 6 * S(ta * 7)], 1, { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, ve_ = muot((ta - 5.18) / 0.32), tat = muot((ta - 3.62) / 0.08)
        let s = ''
        const tich = (t) => nay((ta - t) / 0.35)
        if (ta < 5.34) {
          // Lớp học.
          s += nen(pha('#f7d79c', '#46507a', tat)) + gach(930, pha('#b9804c', '#4a4258', tat), pha('#8a5a30', '#332d40', tat))
          s += hop(48, 420, 190, 660, 10, pha('#ffb366', '#24305a', tat), 'stroke="#fffdf6" stroke-width="12"') + net('M119 420V660M48 540H190', '#fffdf6', 9) + (tat > 0.5 ? cham(154, 470, 22, '#fbe9a8') : cham(92, 612, 30, '#f2703c'))
          // Bảng.
          s += hop(252, 300, 772, 752, 14, '#8d5a2e', VIEN) + hop(276, 324, 748, 728, 6, pha('#2f6a50', '#1f3a44', tat))
          const gie = ta < 1.4 ? -1 : this.cho(ta) + 128
          for (let i = 0; i < 16; i++) { const X = 300 + (i % 8) * 56, Y = 596 + Math.floor(i / 8) * 76; if (X < gie || ta > 2.45) continue; s += net(`M${X} ${Y}q12-20 24 0t24-4`, '#e8f2e8', 7) }
          // Đèn trần.
          s += net('M512 0V92', '#4a3a2a', 9) + mien('M452 140Q460 88 512 88Q564 88 572 140Z', '#c95a3a', VIEN) + E(512, 146, 36, 18, tat > 0.5 ? '#8a8a96' : '#fff3b0') + (tat < 0.5 ? mien('M470 150L360 300H664L554 150Z', '#fff3b0', 'opacity=".4"') : '')
          // Cửa và công tắc.
          const dong = muot((ta - 3.95) / 0.3)
          s += hop(838, 420, 1000, 932, 8, pha('#8d5a2e', '#4f3a3a', tat)) + hop(852, 434, 986, 932, 4, pha('#ffd9a0', '#2a3358', Math.max(tat, dong)))
          if (dong > 0.01) s += G(986, 0, 0, dong, hop(-134, 434, 0, 932, 4, pha('#b0713a', '#6e4a3a', tat), 'stroke="#fffdf6" stroke-width="5"') + hop(-110, 470, -24, 640, 6, 'none', `stroke="${pha('#8d5a2e', '#4f3a3a', tat)}" stroke-width="9"`) + cham(-112, 776, 15, '#f2b632') + net('M-112 798v22', '#332d40', 8), 1)
          s += hop(794, 692, 832, 762, 8, '#fffdf6', 'stroke="#8f9592" stroke-width="5"') + hop(805, tat > 0.5 ? 728 : 702, 821, tat > 0.5 ? 752 : 726, 4, '#c95a3a')
          // Ghế: một chiếc ngay ngắn, một chiếc đổ được dựng lên.
          const d = muot((ta - 2.68) / 0.38)
          s += G(tron(640, 596, 0), 0, 0, 0, '') + G(718, 930, 0, 1, ghe47()) + G(tron(552, 610, d), 930 - 8 * S(d * PI) - 40 * S(d * PI), -96 * (1 - d), 1, ghe47())
        } else s += nen('#24305a')
        if (ve_ > 0.01) {
          // Đường về dưới trăng.
          let n = nen('#2b3768') + cham(820, 230, 96, '#fbe9a8') + cham(862, 204, 80, '#2b3768')
          for (let i = 0; i < 16; i++) n += sao4((i * 263) % 990 + 16, 110 + (i * 97) % 340, 8 + 6 * Math.abs(S(ta * 3 + i)), '#fffdf6')
          for (const [X, H, W] of [[40, 300, 190], [250, 230, 160], [630, 260, 170], [830, 330, 190]]) { n += hop(X, 820 - H, X + W, 830, 6, '#46507a') + mien(`M${X - 16} ${820 - H}L${X + W / 2} ${760 - H}L${X + W + 16} ${820 - H}Z`, '#38426a'); for (let j = 0; j < 4; j++) n += hop(X + 30 + (j % 2) * (W - 100), 850 - H + Math.floor(j / 2) * 90, X + 70 + (j % 2) * (W - 100), 896 - H + Math.floor(j / 2) * 90, 4, '#ffd56a') }
          n += gach(820, '#5a5478', '#443f60') + net('M40 990h110M260 990h110M480 990h110M700 990h110M920 990h80', '#8f88b0', 14)
          s += `<g opacity="${r2(ve_)}">${n}</g>`
        }
        // Bảng việc ở góc.
        s += hop(40, 60, 224, 346, 16, '#f4e0b8', 'stroke="#8a6a3c" stroke-width="9"') + oViec(0, VIEC[0], tich(2.45)) + oViec(1, VIEC[1], tich(3.18)) + oViec(2, VIEC[2], tich(4.82))
        sau(mo(h, s))
        let o = ''
        // Băng đỏ trực nhật.
        o += theoNguoi(m, p, mien('M-31-37L-18-42L33-10L27 0Z', '#d52f3c', 'stroke="#fffdf6" stroke-width="2"') + cham(2, -20, 6, '#ffd23c'))
        const lau = khoang(ta, 1.4, 2.42, 0.15)
        if (lau > 0.05) { const [X, Y] = [m.x + 128, 640 + 56 * S(ta * 15)]; o += mo(lau, hop(X - 34, Y - 26, X + 34, Y + 8, 8, '#3f8fd0', VIEN) + hop(X - 34, Y + 8, X + 34, Y + 26, 5, '#f4e0b8') + cuon(X - 6, Y + 6, 18, 20, 1)) }
        if (ta > 3.6 && ta < 3.95) o += toe(812, 720, (ta - 3.6) / 0.35, { n: 7, r: 40, d: 36, w: 10, mau: '#fff3b0', g0: -180, g1: 0 })
        const khoa = khoang(ta, 4.3, 5.2, 0.14)
        if (khoa > 0.05) o += mo(khoa, chiaKhoa(862, 776, 90 + 90 * muot((ta - 4.62) / 0.18))) + cuon(848, 778, 17, 19, 1)
        o += toe(874, 778, (ta - 4.8) / 0.4, { n: 9, r: 40, d: 56, w: 14, mau: '#ffd23c' })
        if (ta > 4.8 && ta < 5.3) o += mo(1 - muot((ta - 5.1) / 0.2), `<text x="838" y="660" text-anchor="middle" font-size="68" font-weight="800" fill="#fffdf6" stroke="#4a3a2a" stroke-width="10" paint-order="stroke">cạch!</text>`)
        if (ta >= 5.3) { const [X, Y] = m.raSan(p, [56, -52]); o += chiaKhoa(X + 8, Y + 14, 22 * S(ta * 7)) + cuon(X, Y, 16, 18, 1) }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 业: ba chiếc mũ, ba nghề ================= */
  const mu47 = [
    // Đầu bếp.
    () => mien('M-36 0V-30Q-70-40-62-72Q-56-100-24-90Q-14-118 16-108Q44-112 50-88Q76-88 68-58Q62-34 36-30V0Q0 10-36 0Z', '#fffdf6', 'stroke="#aeb6bd" stroke-width="4" stroke-linejoin="round"') + vach('M-34-20Q0-12 34-20M-18-36v-20M0-34v-24M18-36v-20', '#c9d0d6', 3.4),
    // Công nhân.
    () => mien('M-40 0Q-40-50 0-52Q40-50 40 0Z', '#f2b632', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + mien('M-54-4Q0-14 54-4V8Q0 0-54 8Z', '#e09a1c', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + hop(-8, -56, 8, -10, 4, '#ffd23c'),
    // Phi công.
    () => mien('M-40 6Q-46-46 0-50Q46-46 40 6Q30 2 28-10Q0-18-28-10Q-30 2-40 6Z', '#8a5030', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + vach('M-42-22Q0-32 42-22', '#31414f', 7) + [-17, 17].map((X) => cham(X, -26, 13.5, '#bfe3f5', 'stroke="#d5dde2" stroke-width="5"') + cham(X - 4, -30, 3.4, '#fffdf6')).join(''),
  ]
  const MOC = [232, 512, 792], DOI = [0.62, 2.2, 3.82]
  CANH.业 = {
    lon: 3.0, dat: 930, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, y: 930, lon: 1.02, them: ['mieng 0 cuoi 0.9 ha 2.1 cuoi 2.7 rang 3.3 cuoi 3.9 cuoito 5.4 cuoi 6.4 cuoito 8.2'] } },
    dien: [],
    nghe(ta) { return ta < DOI[0] ? -1 : ta < DOI[1] ? 0 : ta < DOI[2] ? 1 : ta < 5.45 ? 2 : 3 },
    cho(ta) { return moc(ta, [[0, 512, 930], [2.1, 512, 930], [2.4, 400, 930], [3.75, 400, 930], [4.05, 500, 700], [5.0, 500, 700], [5.38, 512, 930]]) },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, n = this.nghe(ta), [X, Y] = this.cho(ta)
      m.x = X; m.y = Y + (n === 2 ? 10 * S(ta * 8) : 0)
      p.dat = n === 2 ? 0 : 1
      for (const t of [...DOI, 5.45]) p.dy -= 40 * xung(ta, t - 0.18, t + 0.14)
      if (n === -1) { p.gy = -0.9; p.gx = -0.7 }
      if (n === 0) { const hat = Math.max(0, S((ta - 0.9) * PI * 2.2)); p.q += 0.04 * hat; p.gx = 0.9; p.gy = -0.7 * hat; p.mat = ta > 1.5 ? 'vui' : null; buong(p, 'T', [-44, -20], 1, { k: 1.3 }); toi(m, p, 'P', X + 128, 812 - 26 * hat, 1, { k: 0.8 }) }
      if (n === 1) { const t = (ta - 2.45) / 0.42, u = t - Math.floor(t); p.gx = 0.9; p.gy = 0.5; p.mat = ta > 3.6 ? 'vui' : 'chat'; buong(p, 'T', [-44, -20], 1, { k: 1.3 }); if (ta > 2.4 && ta < 3.72) buong(p, 'P', [tron(30, 56, muot(u * 1.6)), tron(-108, -50, muot(u * 1.6))], 1, { k: 0.8 }) }
      if (n === 2) { p.gx = 0.8; p.mat = 'vui'; p.rot += 4 * S(ta * 4); toi(m, p, 'P', X + 100, 706 + m.y - 700, 1, { k: 0.8 }); toi(m, p, 'T', X - 100, 706 + m.y - 700, 1, { k: 0.8 }) }
      if (n === 3) { p.mat = ta > 6.2 ? 'vui' : 'tron'; p.gy = -0.8 * khoang(ta, 5.5, 6.2, 0.15); p.rot += 4 * S(ta * 4.5) * len(ta, 6.0, 0.3); buong(p, 'T', [-56, -46], 1, { k: 0.8 }); buong(p, 'P', [56, -46], 1, { k: 0.8 }) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, co = boc(m)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, n = this.nghe(ta)
        let k = 1
        for (const t of [...DOI, 5.45]) { const u = (ta - t + 0.18) / 0.36; if (u > 0 && u < 1) k = C(u * PI * 2) }
        k = Math.abs(k) < 0.55 ? (k < 0 ? -0.55 : 0.55) : k
        co(k, 1, m.x, m.y)
        let s = nen(['#f6e3c0', '#fbdcb0', '#f7d9b8', '#a9d6f2', '#f6e3c0'][n + 1])
        if (n === 2) for (let i = 0; i < 7; i++) { const X = 1150 - (((ta * 260 + i * 210) % 1300)), Y = 180 + (i * 233) % 760; s += cham(f(X), f(Y), 40, '#fffdf6') + cham(f(X + 48), f(Y - 12), 52, '#fffdf6') + cham(f(X + 100), f(Y + 4), 36, '#fffdf6') }
        else s += gach(930, '#b9804c', '#8a5a30')
        // Giá treo mũ.
        if (n !== 2) { s += hop(96, 200, 928, 228, 12, '#8d5a2e', VIEN); for (let i = 0; i < 3; i++) { s += net(`M${MOC[i]} 228v26`, '#5d3a22', 14) + cham(MOC[i], 262, 13, '#5d3a22') } }
        // Mũ còn treo trên giá (hoặc đang bay xuống đầu).
        for (let i = 0; i < 3; i++) { const den = DOI[i]; if (ta < den - 0.35 && n !== 2) s += G(MOC[i], 340, 6 * S(ta * 3 + i) * (i === 0 ? khoang(ta, 0.15, 0.4, 0.1) : 0), 1.6, mu47[i]()) }
        // Bức tường ba viên gạch.
        if (ta > 2.2 && ta < 3.85) { s += hop(600, 884, 912, 930, 6, '#c8553d', 'stroke="#fffdf6" stroke-width="7"') + net('M704 888v38M808 888v38', '#fffdf6', 7) }
        sau(mo(h, s))
        let o = ''
        // Mũ trên đầu.
        const dinh = (X) => m.raSan(p, [0, -101])
        const dau = dinh()
        const oDau = (i, X, Y, g) => G(X, Y, g, m.s * 0.95, mu47[i]())
        for (let i = 0; i < 3; i++) { const den = DOI[i], u = kep((ta - den + 0.35) / 0.35); if (u > 0 && u < 1 && n !== 3) o += G(tron(MOC[i], dau[0], u), tron(340, dau[1], u) - 120 * S(u * PI), 360 * u, tron(1.6, m.s * 0.95, u), mu47[i]()) }
        if (n >= 0 && n < 3 && ta >= DOI[n]) o += oDau(n, dau[0], dau[1], p.rot)
        if (n === 3) { const lac = 3 * S(ta * 4.5) * len(ta, 6.0, 0.3); let [X, Y] = dau; for (const [j, i, cao] of [[0, 1, 46], [1, 2, 44], [2, 0, 80]]) { o += oDau(i, X + lac * j * 9, Y, p.rot + lac * j * 1.6); Y -= cao * m.s * 0.95 } }
        if (Math.abs(k) < 0.99) o = `<g transform="translate(${f(m.x)} 0) scale(${r2(Math.abs(k))} 1) translate(${f(-m.x)} 0)">${o}</g>`
        // Chảo lửa.
        if (n === 0) {
          const hat = Math.max(0, S((ta - 0.9) * PI * 2.2)), X = 770, Y = 812 - 26 * hat
          o += hop(690, 884, 870, 930, 10, '#56616b', VIEN)
          for (let i = 0; i < 5; i++) { const a = 16 * S(ta * 17 + i * 2); o += mien(`M${706 + i * 30} 884Q${700 + i * 30} 858 ${718 + i * 30 + a * 0.4} ${830 - a - 20 * hat}Q${738 + i * 30} 858 ${732 + i * 30} 884Z`, i % 2 ? '#f08a35' : '#e2502a') }
          o += net(`M${X - 70} ${Y}L${X - 142} ${Y - 6}`, '#2b2622', 26) + mien(`M${X - 90} ${Y - 12}Q${X} ${Y + 6} ${X + 100} ${Y - 12}Q${X + 76} ${Y + 58} ${X} ${Y + 58}Q${X - 70} ${Y + 58} ${X - 90} ${Y - 12}Z`, '#3b4046', VIEN)
          const t = ((ta - 0.9) * 1.1) % 1, cao = S(Math.max(0, t) * PI) * 190
          for (const [a, b, mau] of [[-46, 0, '#e2502a'], [-10, 30, '#7ab648'], [30, 8, '#f2b632'], [58, 26, '#e2502a']]) o += G(X + a, Y - 14 - cao - b * S(t * PI), t * 500 + a * 4, 1, hop(-17, -13, 17, 13, 8, mau, 'stroke="#fffdf6" stroke-width="5"'))
          o += cuon(X - 126, Y - 6, 18, 20, 1)
        }
        // Gạch bay vào tường.
        if (n === 1) for (let i = 0; i < 3; i++) {
          const t0 = 2.45 + i * 0.42, u = kep((ta - t0 - 0.14) / 0.3), dich = [[652, 848], [756, 848], [704, 804]][i]
          if (ta < t0) continue
          const A = m.raSan(p, [46, -96]), X = u <= 0 ? A[0] : tron(A[0], dich[0], u), Y = u <= 0 ? A[1] : tron(A[1], dich[1], u) - 130 * S(u * PI)
          o += G(X, Y, 180 * u, 1, hop(-50, -21, 50, 21, 5, '#c8553d', 'stroke="#fffdf6" stroke-width="7"'))
          o += toe(dich[0], dich[1], (ta - t0 - 0.44) / 0.3, { n: 6, r: 56, d: 36, w: 10, mau: '#fffdf6', g0: -160, g1: -20 })
        }
        // Máy bay nhỏ.
        if (n === 2) {
          const X = m.x, Y = m.y
          o += mien(`M${X - 240} ${Y - 90}L${X - 196} ${Y - 188}L${X - 150} ${Y - 86}Z`, '#d52f3c', VIEN) + mien(`M${X - 236} ${Y - 86}Q${X - 150} ${Y - 110} ${X - 70} ${Y - 74}Q${X} ${Y - 46} ${X + 80} ${Y - 82}Q${X + 200} ${Y - 92} ${X + 214} ${Y - 24}Q${X + 200} ${Y + 50} ${X + 60} ${Y + 48}Q${X - 130} ${Y + 40} ${X - 236} ${Y - 86}Z`, '#e8553d', VIEN) + hop(X - 120, Y - 20, X + 110, Y + 12, 16, '#f2b632', VIEN)
          o += E(f(X + 226), f(Y - 24), 12, f(14 + 74 * Math.abs(S(ta * 30))), '#d5dde2') + cham(X + 216, Y - 24, 20, '#56616b') + net(`M${X - 30} ${Y + 46}l-20 40M${X + 70} ${Y + 46}l20 40`, '#56616b', 12) + cham(X - 54, Y + 92, 24, '#2b2622', 'stroke="#fffdf6" stroke-width="7"') + cham(X + 94, Y + 92, 24, '#2b2622', 'stroke="#fffdf6" stroke-width="7"')
          for (const sg of [-1, 1]) o += cuon(X + sg * 100, 706 + Y - 700, 17, 19, sg)
        }
        if (n === 3 && ta > 6.0) for (const [X, Y, r, f0] of [[190, 560, 34, 0], [840, 520, 30, 2], [150, 780, 22, 4], [870, 760, 26, 1]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#f2a81c')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 劳: ba mực cuốc, quét, khuân cùng một nhịp ================= */
  const X_LAO = [176, 500, 826]
  const coc47 = () => mien('M-24-30L-18 30H18L24-30Z', '#e8f5fb', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + mien('M-19-8L-15 26H15L19-8Z', '#5fb4e0') + net('M-13-20v34', '#fffdf6', 5)
  CANH.劳 = {
    lon: 3.0, dat: 900, D: 8,
    vai: Object.fromEntries([1, 0, 2].map((i) => [i, ['lam', 'cam', 'luc'][i]]).map(([i, mau]) => ['l' + i, { ai: 'muctinh', x: X_LAO[i], y: 900, lon: 0.76, them: ['aomau ' + mau, 'mieng 0 cuoi 0.6 rang 2.7 o 3.3 rang 5.0 ha 5.7 cuoito 8', 'mohoi 1.0 5.4'] }])),
    dien: [],
    /** Nhịp làm: 0 nhấc lên, 1 bổ xuống. */
    nhip(ta) { const lam = khoang(ta, 0.45, 2.75, 0.1) + khoang(ta, 3.55, 5.15, 0.1); const u = ((ta - 0.5) / 0.75) % 1; return [lam, u < 0.6 ? muot(u / 0.6) * 0.15 : 0.15 + 0.85 * muot((u - 0.6) / 0.18) - (u > 0.86 ? muot((u - 0.86) / 0.14) : 0)] },
    sua(the, ta, vai) {
      const [lam, d] = this.nhip(ta), lau = khoang(ta, 2.8, 3.45, 0.12), nghi = muot((ta - 5.45) / 0.35)
      X_LAO.forEach((X, i) => {
        const p = the['l' + i], m = vai['l' + i].m
        m.x = tron(X, [292, 512, 732][i], nghi); m.y = i === 1 ? tron(900, 790, nghi) : 900
        p.q += 0.11 * d * lam - 0.04 * lau; p.rot += (i === 0 ? 8 : i === 1 ? 5 * S(ta * PI * 2.67) : 2) * d * lam
        if (i === 2) p.dy -= 14 * Math.abs(S(ta * PI * 2.67)) * lam
        p.gx = [0.8, 0.8, -0.6][i] * lam; p.gy = 0.6 * lam
        if (lam > 0.5 && i < 2) p.mat = d > 0.6 ? 'chat' : null
        if (lau > 0.5) { p.mat = 'ngu'; p.gy = 0 }
        if (i === 0 && lam > 0) { toi(m, p, 'P', m.x + 112, tron(728, 800, d), lam, { k: 0.6, tr: 1 }); buong(p, 'T', [16, -18], lam, { k: 1.2, tr: 1 }) }
        if (i === 1 && lam > 0) { toi(m, p, 'P', m.x + 96 + 18 * d, 792, lam, { k: 0.6, tr: 1 }); buong(p, 'T', [-44, -40], lam, { k: 0.9 }) }
        if (i === 2) { const om = 1 - muot((ta - 5.2) / 0.25); if (om > 0 && lau < 1) { buong(p, 'T', [-40, -14], om * (1 - lau), { k: 1.2, tr: 1 }); buong(p, 'P', [40, -14], om, { k: 1.2, tr: 1 }) } }
        // Lau trán bằng tua ngoài.
        if (lau > 0) { const t = i === 2 ? 'T' : 'P', sg = i === 2 ? -1 : 1; buong(p, t, [sg * (30 + 12 * S(ta * 13)), -98], lau, { k: 1.1 }) }
        // Nghỉ, cụng cốc.
        if (nghi > 0) {
          const cham_ = xung(ta, 6.2, 6.5) + xung(ta, 7.0, 7.3), dich = [[448, 744], [510, 728], [576, 744]][i]
          toi(m, p, i === 2 ? 'T' : 'P', dich[0] + [-22, 0, 22][i] * (1 - cham_), dich[1] + 30, nghi, { k: i === 1 ? 1.2 : 0.7, tr: 1 })
          p.mat = 'vui'; p.gx = [0.7, 0, -0.7][i]; p.gy = -0.4; p.dy -= 12 * cham_
        }
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = [0, 1, 2].map((i) => x.vai['l' + i].m)
      return (ta, the, { hien }) => {
        const h = kep(hien), [lam, d] = this.nhip(ta)
        let s = nen('#bfe3f5') + cham(512, 150, 80, '#ffd56a')
        s += hop(-20, 520, 1044, 760, 0, '#d9c49a') + gach(760, '#c9a46a', '#9a7b4d')
        // Luống rau mọc dần (sau mực cuốc).
        for (let i = 0; i < 3; i++) { const Y = 560 + i * 62; s += hop(30, Y, 330, Y + 30, 14, '#8a5a34'); for (let j = 0; j < 5; j++) { const k = nay((ta - 0.9 - (i * 5 + j) * 0.3) / 0.35); if (k > 0.02) s += G(62 + j * 60, Y + 6, 0, k, E(-14, -8, 18, 11, '#4f9a4a', 'transform="rotate(30 -14 -8)"') + E(14, -8, 18, 11, '#6cb85a', 'transform="rotate(-30 14 -8)"') + E(0, -20, 13, 17, '#86c96a')) } }
        // Đường sạch dần (sau mực quét).
        s += mien('M392 520H628L668 760H352Z', '#8f8a94') + net('M510 540v50M510 630v50M510 710v40', '#fffdf6', 12)
        for (let i = 0; i < 14; i++) { const t = 0.8 + i * 0.3; if (ta > t) continue; const X = 390 + (i * 83) % 240, Y = 546 + (i * 61) % 200; s += G(X, Y, i * 47, 1, i % 2 ? E(0, 0, 18, 8, '#c9822e') : mien('M-13-9L11-12L15 9L-9 12Z', '#e8e2d4')) }
        // Tường gạch cao dần (sau mực khuân).
        for (let i = 0; i < 20; i++) { const r = Math.floor(i / 4), c = i % 4, k = nay((ta - 0.8 - i * 0.22) / 0.3); if (k <= 0.02) continue; const X = 702 + c * 82 + (r % 2 ? 20 : 0); s += G(X + 38, 744 - r * 40, 0, k, hop(-38, -18, 38, 18, 4, '#c8553d', 'stroke="#fffdf6" stroke-width="5"')) }
        sau(mo(h, s))
        let o = ''
        const nghi = muot((ta - 5.45) / 0.35)
        // Cuốc.
        const [a, b, c] = MM, pa = the.l0, pb = the.l1, pc = the.l2
        if (nghi < 0.5) {
          const lau = khoang(ta, 2.8, 3.45, 0.12) > 0.3
          const [hx, hy] = lau ? [a.x + 112, 800] : a.raSan(pa, pa.tay.P.c), g = lau ? 80 : tron(-52, 62, d)
          o += G(hx, hy, g, 1, net('M-40 0H100', '#fffdf6', 26) + net('M-40 0H100', '#b0713a', 16) + mien('M92-10Q128-12 134 56Q108 44 88 12Z', '#8f9aa3', VIEN)) + (lau ? '' : cuon(hx, hy, 19, 20, 1))
          if (lam > 0.5 && d > 0.9) o += toe(300, 884, ((ta - 0.5) / 0.75 % 1 - 0.72) * 4, { n: 7, r: 24, d: 56, w: 13, mau: '#8a5a34', g0: 190, g1: 350 })
          // Chổi.
          const [bx, by] = lau ? [b.x + 108, 800] : b.raSan(pb, pb.tay.P.c), dau = lau ? [b.x + 122, 874] : [bx + 30 + 44 * d, 872]
          const gb = (Math.atan2(dau[1] - by, dau[0] - bx) * 180) / PI, can = `M${f(bx - (dau[0] - bx) * (lau ? 1.3 : 0.3))} ${f(by - (dau[1] - by) * (lau ? 1.3 : 0.3))}L${f(dau[0])} ${f(dau[1])}`
          o += net(can, '#fffdf6', 25) + net(can, '#b0713a', 15) + G(dau[0], dau[1], gb - 90, 1, mien('M-20-10H20L44 44Q0 54-44 44Z', '#e8b64c', VIEN) + net('M-18 8L-30 42M0 8V44M18 8L30 42', '#b9852c', 6)) + (lau ? '' : cuon(bx, by, 19, 20, 1))
          if (lam > 0.5) for (let i = 0; i < 2; i++) { const u = (ta * 1.33 + i / 2) % 1; o += mo((1 - u) * 0.8, cham(f(dau[0] + 30 + 66 * u), f(880 - 30 * u), f(9 + 14 * u), '#d9c8a4')) }
          // Chồng gạch ôm trước bụng.
          if (ta < 5.3) { const [cx, cy] = c.raSan(pc, [0, -16]); for (let i = 0; i < 3; i++) o += hop(cx - 56, cy - 2 + i * 28 - 8, cx + 56, cy + 24 + i * 28 - 8, 5, '#c8553d', 'stroke="#fffdf6" stroke-width="6"'); for (const sg of [-1, 1]) o += cuon(cx + sg * 52, cy + 42, 17, 19, sg) }
        }
        // Ba cốc nước.
        if (nghi > 0.3) for (let i = 0; i < 3; i++) { const t = i === 2 ? 'T' : 'P', m = MM[i], p = the['l' + i], [X, Y] = m.raSan(p, p.tay[t].c); o += mo((nghi - 0.3) / 0.7, G(X, Y - 26, [14, 0, -14][i] * (xung(ta, 6.2, 6.5) + xung(ta, 7.0, 7.3)), 1.05, coc47()) + cuon(X, Y, 17, 19, i === 2 ? -1 : 1)) }
        for (const t of [6.35, 7.15]) o += toe(512, 752, (ta - t) / 0.45, { n: 8, r: 96, d: 62, w: 15, mau: '#2f86c0', g0: 20, g1: 160 })
        // Giọt lau trán.
        if (ta > 2.95 && ta < 3.6) MM.forEach((m, i) => { const sg = i === 2 ? -1 : 1, u = kep((ta - 2.95) / 0.6), [X, Y] = m.raSan(the['l' + i], [sg * (44 + 22 * u), -100 + 36 * u * u]); o += giot(X, Y, 1 - u * 0.5) })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 科: bốn cửa, bốn môn ================= */
  const O_KHOA = [[40, 48], [532, 48], [40, 532], [532, 532]], MO_KHOA = [0.8, 2.2, 3.6, 5.0]
  const BIEU = [
    () => mien('M-18-66H18V-26L48 40Q54 62 28 62H-28Q-54 62-48 40L-18-26Z', '#e8f5fb', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + mien('M-30 14H30L44 42Q48 54 28 54H-28Q-48 54-44 42Z', '#8cc63f') + net('M-26-66H26', '#fffdf6', 14) + cham(-6, 32, 8, '#fffdf6') + cham(14, 40, 5, '#fffdf6'),
    () => E(-30, 40, 27, 20, '#fffdf6', 'transform="rotate(-20 -30 40)"') + E(40, 26, 27, 20, '#fffdf6', 'transform="rotate(-20 40 26)"') + net('M-6 38V-42L64-56V24', '#fffdf6', 13) + net('M-6-22L64-36', '#fffdf6', 13),
    () => cham(0, -6, 52, '#5fb4e0', 'stroke="#fffdf6" stroke-width="9"') + mien('M-34-34Q-8-48 2-30Q-6-18-20-16Q-16 2-30 10Q-46-8-34-34ZM16-10Q40-18 46 4Q36 26 22 28Q8 14 16-10Z', '#6cb85a') + net('M-52 46Q0 78 52 46M0 62v14M-26 78h52', '#fffdf6', 9),
    () => net('M38-60L-12 20', '#fffdf6', 24) + net('M38-60L-12 20', '#f2b632', 14) + mien('M-4 12L-28 30Q-48 62-54 64Q-22 66-6 46Q8 34 10 22Z', '#d52f3c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + cham(40, 40, 16, '#3f8fd0') + cham(10, 60, 11, '#f2b632'),
  ]
  const MAU_CUA = ['#8a5ab4', '#e2793a', '#3b8c6e', '#c9485a'], MAU_PHONG = ['#e6f0f6', '#fdf0d8', '#dcebf6', '#f8eadf']
  CANH.科 = {
    lon: 3.0, dat: 452, D: 8.4,
    vai: Object.fromEntries(O_KHOA.map(([X, Y], i) => ['k' + i, { ai: 'muctinh', x: X + [226, 220, 160, 166][i], y: Y + 418, lon: 0.74, them: [['mieng 0 cuoi 1.2 o 1.7 cuoito 8.4', 'mieng 0 cuoi 2.5 cuoito 8.4', 'mieng 0 cuoi 3.9 o 4.4 cuoito 8.4', 'mieng 0 cuoi 5.4 ha 6.0 cuoito 8.4'][i]] }])),
    dien: [],
    /** Cửa i mở bao nhiêu. */
    mo(ta, i) { const t = MO_KHOA[i]; return Math.max(muot((ta - t) / 0.25) * (1 - muot((ta - t - 1.2) / 0.2)), muot((ta - 6.3) / 0.3)) },
    sua(the, ta, vai) {
      for (let i = 0; i < 4; i++) {
        const p = the['k' + i], m = vai['k' + i].m
        p.dat = 1
        if (i === 0) { const no = xung(ta, 1.25, 1.7); p.dy -= 60 * no; p.rot += 10 * S(ta * 30) * no; p.mat = ta > 1.25 && ta < 1.75 ? 'xoay' : ta >= 1.75 ? 'vui' : null; p.gx = ta < 1.25 ? 0.9 : 0; toi(m, p, 'P', m.x + 100, 404 - 20 * S(ta * 6), 1, { k: 0.8 }) }
        if (i === 1) { p.mat = ta > 2.45 ? 'ngu' : null; p.rot += 7 * S(ta * 5); toi(m, p, 'P', m.x + 62 + 40 * S(ta * 10), 402 + 6 * S(ta * 10), 1, { k: 0.8, tr: 1 }); buong(p, 'T', [-44, -40], 1, { k: 0.8 }) }
        if (i === 2) { p.gx = 0.9; p.gy = 0.1; p.mat = ta > 3.9 && ta < 4.6 ? 'sao' : ta >= 4.6 ? 'vui' : null; toi(m, p, 'P', m.x + 104 + 16 * S(ta * 9), 940 - 532 - 4 * S(ta * 9) + 0, 1, { k: 0.8 }) }
        if (i === 3) { p.gx = 0.9; p.gy = -0.2; p.mat = ta > 5.6 ? 'vui' : null; toi(m, p, 'P', m.x + 100 + 30 * S(ta * 8), 868 - 532 + 532 - 36 * C(ta * 8) - 0, 1, { k: 0.8 }) }
      }
      const q = the.k2, c = the.k3, mq = vai.k2.m, mc = vai.k3.m
      toi(mq, q, 'P', 318 + 14 * S(ta * 9), 858 + 6 * C(ta * 9), 1, { k: 0.8 })
      toi(mc, c, 'P', 800 + 30 * S(ta * 8), 862 + 34 * C(ta * 8), 1, { k: 0.8 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), MM = [0, 1, 2, 3].map((i) => x.vai['k' + i].m), IDK = moi('o47k')
      return (ta, the, { hien }) => {
        const h = kep(hien)
        let s = nen('#5a5478')
        O_KHOA.forEach(([X, Y], i) => { s += hop(X, Y, X + 452, Y + 444, 14, MAU_PHONG[i]) + hop(X, Y + 396, X + 452, Y + 444, 0, ['#b9c9d6', '#e8c88c', '#a9c4da', '#d9b69c'][i]) })
        sau(mo(h, s))
        let o = ''
        // Đồ trong phòng.
        if (this.mo(ta, 0) > 0.01) {
          const [bx, by] = MM[0].raSan(the.k0, the.k0.tay.P.c)
          o += hop(330, 402, 470, 420, 6, '#8d9aa4') + hop(380, 418, 420, 446, 4, '#6f7a84') + G(bx, by - 30, 8 * S(ta * 6), 0.62, BIEU[0]()) + cuon(bx, by, 17, 18, 1)
          for (let i = 0; i < 10; i++) { const u = (ta - 1.2 - i * 0.03) / 0.9; if (u <= 0 || u >= 1) continue; o += cham(f(372 + C(i * 1.9) * 120 * u), f(330 - 150 * u + S(i * 2.3) * 60 * u), f(20 + 34 * u), ['#f27a9b', '#f7a1c0', '#e8608a'][i % 3], `opacity="${r2(1 - u * u)}"`) }
          if (ta > 1.75) for (let i = 0; i < 5; i++) { const u = (ta * 0.9 + i / 5) % 1; o += cham(f(400 + 14 * S(u * 9 + i)), f(330 - 200 * u), f(8 + 7 * u), '#f7a1c0', `opacity="${r2(1 - u)}"`) }
        }
        if (this.mo(ta, 1) > 0.01) {
          const m = MM[1], p = the.k1, [vx, vy] = m.raSan(p, [-24, -19]), [bx, by] = m.raSan(p, p.tay.P.c)
          o += G(vx, vy, -24, 0.95, mien('M-28-34Q0-52 28-34Q14-16 24 0Q50 26 20 46Q0 60-20 46Q-50 26-24 0Q-14-16-28-34Z', '#b0602a', VIEN) + hop(-8, -100, 8, -34, 3, '#5d3a22') + cham(0, -104, 11, '#5d3a22') + net('M0-90V36', '#fffdf6', 3) + hop(-14, 26, 14, 34, 2, '#2b2622'))
          o += net(`M${f(bx + 30)} ${f(by + 2)}L${f(bx - 130)} ${f(by - 10)}`, '#8d5a2e', 9) + net(`M${f(bx + 30)} ${f(by + 12)}L${f(bx - 130)} ${f(by)}`, '#fffdf6', 4) + cuon(bx + 6, by + 2, 15, 16, 1) + cuon(vx - 26, vy - 16, 14, 16, -1)
          for (let i = 0; i < 4; i++) { const u = (ta * 0.8 + i / 4) % 1; o += mo(Math.min(1, u * 5, (1 - u) * 3), G(610 + 300 * ((i * 0.37) % 1) + 20 * S(u * 7 + i), 250 - 150 * u, 0, 0.42, BIEU[1]().replaceAll('#fffdf6', ['#e2793a', '#8a5ab4', '#c9485a', '#3b8c6e'][i]))) }
        }
        if (this.mo(ta, 2) > 0.01) {
          const quay = (ta * 0.9) % 1
          o += net('M346 826Q418 850 346 964M346 924v40M306 968h80', '#8a6a3c', 12) + `<clipPath id="${IDK}"><circle cx="340" cy="886" r="70"/></clipPath>` + cham(340, 886, 70, '#5fb4e0', 'stroke="#fffdf6" stroke-width="8"') + `<g clip-path="url(#${IDK})">${[0, 1, 2].map((i) => G(190 + 300 * ((quay + i / 3) % 1), 872 + [-22, 30, 0][i], 0, 1, mien('M-28-22Q0-40 20-18Q10-2-4 2Q2 24-18 32Q-40 8-28-22Z', '#6cb85a'))).join('')}</g>`
          const [bx, by] = MM[2].raSan(the.k2, the.k2.tay.P.c); o += cuon(bx, by, 16, 18, 1)
          if (ta > 3.9) for (const [X, Y, r, f0] of [[300, 700, 26, 0], [420, 760, 20, 2], [140, 640, 18, 4]]) o += sao4(X, Y, r * Math.abs(S(ta * 4 + f0)), '#f2a81c')
        }
        if (this.mo(ta, 3) > 0.01) {
          o += net('M792 960l20-190M912 960l-22-190', '#8d5a2e', 14) + hop(770, 764, 946, 920, 6, '#fffdf6', 'stroke="#a8703c" stroke-width="10"')
          for (const [i, [X, Y, r, mau]] of [[816, 806, 30, '#d52f3c'], [894, 828, 36, '#3f8fd0'], [846, 872, 32, '#f2b632'], [908, 884, 22, '#6cb85a']].entries()) { const t = ta > 6.3 ? 5.1 : 5.15; const k = nay((ta - t - i * 0.18) / 0.3); if (k > 0.02) o += G(X, Y, i * 37, k, cham(0, 0, r, mau) + cham(r * 0.8, -r * 0.5, r * 0.4, mau) + cham(-r * 0.7, r * 0.7, r * 0.3, mau)) }
          const [bx, by] = MM[3].raSan(the.k3, the.k3.tay.P.c); o += net(`M${f(bx - 30)} ${f(by + 22)}L${f(bx + 30)} ${f(by - 22)}`, '#f2b632', 14) + mien(`M${f(bx + 24)} ${f(by - 26)}l26-16l-8 28Z`, '#d52f3c', 'stroke="#fffdf6" stroke-width="5"') + cuon(bx, by, 16, 18, 1)
        }
        // Cánh cửa: hai cánh trượt ra hai bên.
        O_KHOA.forEach(([X, Y], i) => {
          const u = this.mo(ta, i), k = tron(1, 0.09, u)
          const canh = hop(0, 0, 226, 444, 6, MAU_CUA[i], 'stroke="#fffdf6" stroke-width="7"') + hop(24, 26, 202, 150, 10, 'none', 'stroke="#fffdf6" stroke-width="6" opacity=".5"') + hop(24, 306, 202, 418, 10, 'none', 'stroke="#fffdf6" stroke-width="6" opacity=".5"')
          o += G(X, Y, 0, k, canh, 1) + G(X + 452, Y, 0, k, `<g transform="translate(-226 0)">${canh}</g>`, 1)
          if (u < 0.98) o += G(X + 226, Y + 224, 0, 1 - u, cham(0, 0, 96, MAU_CUA[i], 'stroke="#fffdf6" stroke-width="10"') + BIEU[i]())
          o += hop(X, Y, X + 452, Y + 444, 14, 'none', 'stroke="#f2e6c8" stroke-width="16"')
        })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 专: ngày qua đêm lại vẫn chỉ sửa đồng hồ ================= */
  const matDH = (x, y, r, g1, g2, vien = '#8d5a2e') => cham(x, y, r, '#fffdf6', `stroke="${vien}" stroke-width="${f(r * 0.17)}"`) + [0, 1, 2, 3].map((i) => { const a = (i * PI) / 2; return net(`M${f(x + C(a) * r * 0.66)} ${f(y + S(a) * r * 0.66)}L${f(x + C(a) * r * 0.8)} ${f(y + S(a) * r * 0.8)}`, '#31414f', r * 0.08) }).join('') + net(`M${f(x)} ${f(y)}L${f(x + C(g1) * r * 0.46)} ${f(y + S(g1) * r * 0.46)}`, '#31414f', r * 0.13) + net(`M${f(x)} ${f(y)}L${f(x + C(g2) * r * 0.7)} ${f(y + S(g2) * r * 0.7)}`, '#c93a2e', r * 0.08) + cham(x, y, f(r * 0.09), '#31414f')
  const DH = [[402, 176, 72], [560, 150, 52], [688, 208, 66], [556, 310, 60], [420, 344, 46], [906, 168, 58], [800, 330, 50], [682, 362, 44]]
  CANH.专 = {
    lon: 3.0, dat: 812, D: 8.2,
    vai: { ban: { ai: 'muctinh', x: 912, y: 700, lon: 0.66, rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 2.5 ha 3.0 o 3.4 meo 3.7 cuoi 8.2'] }, muc: { ai: 'muctinh', x: 334, y: 812, lon: 1.14, them: ['mieng 0 ngang 2.5 meo 3.2 ngang 5.5 cuoi 6.3 cuoito 8.2'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, chay = len(ta, 5.25, 0.2)
      p.rot += 6 - 3 * len(ta, 5.5, 0.3); p.dat = 0
      p.gx = ta < 5.6 ? 0.65 : 0.3; p.gy = ta < 5.6 ? 0.45 : 0
      const lac = khoang(ta, 2.6, 3.3, 0.12); p.rot += 9 * S(ta * 17) * lac
      if (lac > 0.5) p.mat = 'ngu'
      else if (ta > 5.6) p.mat = 'vui'
      else p.mat = null
      const nhich = 3 * S(ta * 13) * (1 - chay) * (lac > 0.5 ? 0 : 1)
      toi(m, p, 'P', 522 + nhich, 744 + nhich * 0.6, 1 - len(ta, 5.55, 0.3), { k: 0.8, tr: 1 })
      buong(p, 'T', [-44, -16], 1, { k: 1.1 })
      if (ta > 5.6) buong(p, 'P', [54, -76 + 8 * S(ta * 8)], len(ta, 5.6, 0.3), { k: 0.7 })
      // Bạn thò đầu rủ đá bóng.
      const c = the.ban, mc = vai.ban.m, vao = muot((ta - 2.3) / 0.3) * (1 - muot((ta - 4.3) / 0.35))
      mc.x = tron(1110, 912, vao); c.hien = ta > 2.3 && ta < 4.65 ? 1 : 0; c.gx = -1; c.dat = 0
      c.dy -= 12 * Math.abs(S(ta * 9)) * khoang(ta, 2.55, 3.2, 0.1)
      c.mat = ta < 3.05 ? 'vui' : ta < 3.7 ? 'buon' : null
      const day = khoang(ta, 3.7, 4.3, 0.15)
      buong(c, 'T', [-50, -64], 1 - day, { k: 0.7 })
      if (day > 0) toi(mc, c, 'T', tron(812, 704, muot((ta - 3.75) / 0.35)), 738, day, { k: 0.6 })
    },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), m = x.vai.muc.m, mc = x.vai.ban.m, ID = moi('o47c')
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, chay = len(ta, 5.25, 0.2), tik = Math.floor(ta * 2.6)
        let s = nen('#d9b98a') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => net(`M${64 + i * 128} -20V860`, '#cda974', 9)).join('')
        // Cửa sổ: ba lần ngày qua đêm.
        const vong = kep((ta - 0.5) / 4.5) * 3, q = vong % 1, sang = ta < 0.5 || ta > 5 ? 1 : muot((C(q * PI * 2) + 0.35) / 0.7)
        s += `<clipPath id="${ID}"><rect x="58" y="112" width="244" height="300" rx="14"/></clipPath>` + hop(58, 112, 302, 412, 14, pha('#27305c', '#aee0f7', sang))
        let tr = ''
        const goc0 = ta < 0.5 || ta >= 5 ? 0.25 : (q + 0.25) % 1
        for (const [lech, ve1] of [[0, cham(0, 0, 38, '#ffd23c')], [0.5, cham(0, 0, 32, '#fbe9a8') + cham(14, -10, 27, '#27305c')]]) { const a = ((goc0 + lech) % 1) * PI * 2; tr += G(180 - C(a) * 110, 396 - S(a) * 210, 0, 1, ve1) }
        if (sang < 0.5) for (const [X, Y] of [[96, 160], [150, 220], [252, 148], [276, 244], [104, 290]]) tr += cham(X, Y, 5, '#fffdf6')
        s += `<g clip-path="url(#${ID})">${tr}</g>` + hop(58, 112, 302, 412, 14, 'none', 'stroke="#8d5a2e" stroke-width="18"') + net('M180 112V412M58 262H302', '#8d5a2e', 10)
        // Tường đầy đồng hồ.
        DH.forEach(([X, Y, r], i) => {
          const g = chay > 0.5 ? (tik % 2 ? 0.3 : -0.3) - PI / 2 : i * 1.7, rung_ = chay > 0.5 ? 5 * ((tik % 2) * 2 - 1) * Math.max(0, 1 - ((ta * 2.6) % 1) * 3) : 0
          s += net(`M${X} ${Y - r - 24}V${Y - r}`, '#8d5a2e', 8) + G(X, Y, rung_, 1, matDH(0, 0, r, i * 2.3 + (chay > 0.5 ? tik * 0.5 : 0), g, ['#8d5a2e', '#a8473a', '#2f6a78', '#8d5a2e'][i % 4]))
        })
        sau(mo(h, s))
        let o = ''
        // Kính lúp đeo một mắt.
        const kx = 13 + p.gx * 6.8, ky = -52 + p.gy * 6.4
        o += theoNguoi(m, p, cham(f(kx), f(ky), 15, 'none', 'stroke="#f2b632" stroke-width="5"') + vach(`M${f(kx + 14)} ${f(ky - 6)}Q36-80 30-96`, '#7a5a2a', 3))
        // Bàn thợ.
        o += hop(40, 786, 984, 830, 14, '#a8703c', VIEN) + hop(80, 828, 944, 1010, 10, '#8d5a2e') + net('M110 872H914M360 872v120M664 872v120', '#7d4f28', 9) + cham(236, 940, 14, '#f2b632') + cham(512, 940, 14, '#f2b632') + cham(788, 940, 14, '#f2b632')
        // Đồng hồ to đang sửa.
        o += E(636, 790, 110, 18, '#7d4f28') + cham(636, 588, 26, 'none', 'stroke="#f2b632" stroke-width="18"') + matDH(636, 696, 92, chay > 0.5 ? tik * 0.52 - 1 : 2.2, chay > 0.5 ? tik * 1.05 : 0.6, '#f2b632')
        if (chay > 0.5) o += G(636, 696, 0, 1, '') + toe(636, 696, (ta * 2.6) % 1, { n: 8, r: 122, d: 36, w: 10, mau: '#fffdf6' })
        // Ốc, bánh răng.
        for (const [X, Y, r] of [[120, 776, 18], [172, 778, 13], [840, 778, 14]]) o += cham(X, Y, r, '#cfd8de', 'stroke="#8f9aa3" stroke-width="7" stroke-dasharray="9 5"') + cham(X, Y, r * 0.35, '#56616b')
        // Tua vít.
        const vit = 1 - len(ta, 5.55, 0.3)
        if (vit > 0.02) { const [bx, by] = m.raSan(p, p.tay.P.c); o += mo(vit, net(`M${f(bx + 6)} ${f(by - 8)}L590 708`, '#8f9aa3', 11) + net(`M${f(bx - 24)} ${f(by + 8)}L${f(bx + 10)} ${f(by - 10)}`, '#d52f3c', 26) + cuon(bx - 6, by, 17, 19, 1)) }
        // Bạn cầm bóng, rồi đẩy đĩa bánh vào.
        const c = the.ban
        if (c.hien > 0.5) {
          const [bx, by] = mc.raSan(c, [-50, -64]), day = khoang(ta, 3.7, 4.3, 0.15)
          if (day < 0.5) o += cham(f(bx), f(by - 40), 46, '#fffdf6', 'stroke="#31414f" stroke-width="7"') + mien(`M${f(bx)} ${f(by - 58)}l17 13-7 20h-20l-7-20Z`, '#31414f') + net(`M${f(bx)} ${f(by - 58)}v-27M${f(bx + 17)} ${f(by - 45)}l25-10M${f(bx + 10)} ${f(by - 25)}l15 22M${f(bx - 10)} ${f(by - 25)}l-15 22M${f(bx - 17)} ${f(by - 45)}l-25-10`, '#31414f', 6) + cuon(bx + 6, by + 2, 16, 18, -1)
        }
        const banh = tron(812, 712, muot((ta - 3.75) / 0.35))
        if (ta > 3.75) o += E(banh, 782, 62, 13, '#fffdf6', 'stroke="#8f9aa3" stroke-width="5"') + mien(`M${f(banh - 40)} 778V738L${f(banh + 40)} 746V778Z`, '#ffd99a', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') + net(`M${f(banh - 40)} 758L${f(banh + 40)} 764`, '#c95a6a', 9) + mien(`M${f(banh - 44)} 738Q${f(banh)} 718 ${f(banh + 44)} 746Q${f(banh)} 752 ${f(banh - 44)} 738Z`, '#f7a1b5') + cham(f(banh), 724, 13, '#d52f3c')
        // Tích tắc.
        if (chay > 0.5) for (const [X, Y, chu, a] of [[232, 500, 'tích', -10], [860, 500, 'tắc', 10]]) { const k = chu === 'tích' ? (tik % 2 === 0 ? 1 : 0.55) : (tik % 2 ? 1 : 0.55); o += G(X, Y, a, k, `<text x="0" y="24" text-anchor="middle" font-size="76" font-weight="800" fill="#fffdf6" stroke="#5d3a22" stroke-width="12" paint-order="stroke">${chu}</text>`) }
        ve(mo(h, o))
      }
    },
  }
}
