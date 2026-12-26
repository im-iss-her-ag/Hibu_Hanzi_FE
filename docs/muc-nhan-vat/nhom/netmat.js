/* NÉT MẶT dùng chung từ nhóm 23 trở đi. Mắt mạnh nằm ở bảng MAT trong khung.js; ở đây là miệng, má, nước mắt, mồ hôi, khói tai, nhuộm màu người, bong bóng nghĩ, dấu đúng sai, ruồi, bụi, sóng âm, mưa.
   Miệng chỉ hiện khi câu chuyện cần (ăn, nếm, ngáp, khóc to, nghiến răng), xong thì cho về '0'.
   Mọi thứ tính từ giây diễn, kéo tới kéo lui đều được. */
{
  const { E, len, khoang, xung } = DO_CANH.tien, LONG = '#8c2a22', LUOI = '#d4607f'
  /** Khuôn miệng: [nửa bề ngang, mép, môi trên, môi dưới, lưỡi trong, răng, lưỡi thè ra]. Môi trên và môi dưới trùng nhau thì là một nét. */
  const KHUON = {
    0: [0, 0, 0, 0, 0, 0, 0], ngang: [5, 0, 0, 0, 0, 0, 0], cuoi: [6.5, -1.5, 2.6, 2.6, 0, 0, 0], meo: [6, 1.8, -2.2, -2.2, 0, 0, 0],
    cuoito: [9.5, -3, -2, 8.5, 1, 1, 0], khoc: [9, 5, -5.5, 5.5, 1, 0, 0], hau: [3, 0, -3.4, 3.4, 0, 0, 0], ha: [6.5, 0, -6, 6.5, 0.8, 0, 0], hato: [9.5, 1, -9, 12, 1, 0, 0],
    luoi: [6.5, -1, 1.4, 2.4, 0, 0, 13], leluoi: [8, -2, -2.5, 6, 0, 0, 17], bi: [4.5, 1.6, -1.4, 1.6, 0, 0, 0],
  }
  /** Miệng ở (0, 0). hinh: tên khuôn, hoặc mảng số cho dáng lưng chừng. k: phồng ra tới đâu. */
  const mieng = (hinh, k = 1, t = 0) => {
    if (k <= 0.02) return ''; const [w, m, a, b, l, r, le] = typeof hinh === 'string' ? KHUON[hinh] ?? KHUON.ngang : hinh; if (w < 0.4) return ''
    const ho = b - a, c = (v) => f((8 * v - 2 * m) / 6), g = f(w * 0.86), d = `M${f(-w)} ${f(m)}C${-g} ${c(a)} ${g} ${c(a)} ${f(w)} ${f(m)}C${g} ${c(b)} ${-g} ${c(b)} ${f(-w)} ${f(m)}Z`, id = maId('mg'), v = 2.5 * (1 - kep((ho - 1.5) / 3))
    let o = ''
    if (hinh === 'rang') return `<g transform="scale(${f(k * 100) / 100})">${DO_CANH.tien.hop(-8.5, -4, 8.5, 4.5, 3, M.trang, `stroke="${LONG}" stroke-width="1.4"`)}${vach('M-8 .2H8M-4.200-3.600V4M0-3.600V4M4.200-3.600V4', LONG, 1)}</g>`
    if (hinh === 'luon') return `<g transform="scale(${f(k * 100) / 100})">${vach(`M-8 0${[0, 1, 2, 3].map((i) => `Q${f(-6 + i * 4)} ${f((i % 2 ? 3.4 : -3.4) * C(t * 26))} ${f(-4 + i * 4)} 0`).join('')}`, 'var(--mat)', 2.2)}</g>`
    if (ho > 2) o = `<clipPath id="${id}"><path d="${d}"/></clipPath>` + mien(d, LONG) + `<g clip-path="url(#${id})">${l > 0.05 ? E(0.4, b * 1.02 + 0.5, w * 0.62 * l, ho * 0.3 * l, LUOI) : ''}${r > 0.05 ? mien(`M${f(-w)} ${f(m - 3)}H${f(w)}V${f(a + 2.4 * r)}Q0 ${f(a + 4 * r)} ${f(-w)} ${f(a + 2.4 * r)}Z`, M.trang) : ''}</g>`
    if (v > 0.1) o += vach(`M${f(-w)} ${f(m)}C${-g} ${c((a + b) / 2)} ${g} ${c((a + b) / 2)} ${f(w)} ${f(m)}`, 'var(--mat)', v)
    if (le > 0.5) { const s = S(t * 9) * 0.8, y0 = Math.max(a, b - 2); o += mien(`M-3.800 ${f(y0)}C-4.600 ${f(y0 + le * 0.5)} ${f(-4.4 + s)} ${f(y0 + le)} ${f(s)} ${f(y0 + le)}C${f(4.4 + s)} ${f(y0 + le)} 4.600 ${f(y0 + le * 0.5)} 3.800 ${f(y0)}Z`, LUOI) + vach(`M0 ${f(y0 + 2)}L${f(s * 0.7)} ${f(y0 + le * 0.62)}`, '#b3486a', 1.1) }
    return `<g transform="scale(${f(k * 100) / 100})">${o}</g>`
  }
  const dem = (a) => { const l = []; for (let i = 0; i + 1 < a.length; i += 2) l.push([+a[i], a[i + 1]]); return l }, laSo = (h) => KHUON[h]
  Object.assign(DO_THEM, {
    /** Miệng đổi theo giờ: 'mieng 1.2 ha 2.4 cuoi 3 0'. Tên khuôn: cuoi, cuoito, meo, khoc, hau (chữ o bé), ha, hato, luoi (thè lưỡi, ngậm), leluoi (há, thè lưỡi), bi (bĩu môi), ngang, rang (nghiến răng), luon (môi run), 0 (hết).
        Chỗ khác hoặc cỡ khác thì thêm vào đầu 'y:cỡ', ví dụ 'mieng -40:1.2 1.2 ha 3 0' (mặc định -43:1). */
    mieng: (k, ...a) => {
      let y = -43, co = 1; if (a[0].includes(':')) [y, co] = a.shift().split(':').map(Number); const l = dem(a)
      return [{ lop: 'mat', thu: 0, theo: 1.05, goc: [0, y], ve: '<g></g>', song: (g, t) => {
        let i = -1; while (i + 1 < l.length && t >= l[i + 1][0]) i++; const nay1 = i < 0 ? '0' : l[i][1], truoc = i < 1 ? '0' : l[i - 1][1], u = i < 0 ? 1 : kep((t - l[i][0]) / 0.18), A = laSo(truoc), B = laSo(nay1)
        const s = A && B ? mieng(A.map((v, j) => (B[0] === 0 && j === 0 ? tron(v, 0, u) : A[0] === 0 && j ? tron(B[j] * 0.3, B[j], nay(u)) : tron(v, B[j], j === 6 ? muot(u) : nay(u)))), 1, t) : u < 0.4 ? mieng(truoc, 1 - u / 0.4, t) : mieng(nay1, nay((u - 0.4) / 0.6), t)
        g.innerHTML = s && `<g transform="translate(0 ${y}) scale(${co})">${s}</g>`
      } }]
    },
    /** Hai má ửng: 'maHong 1.2 5' từ giây a tới giây b. Thêm màu nếu cần: 'maHong 1.2 5 #f08a9b'. */
    maHong: (k, a, b, mau = '#e0503f') => [{ lop: 'mat', thu: 0, goc: [0, -45], theo: 1, duoiMat: 1, ve: E(-21, -48, 7.2, 4.600, mau) + E(21.600, -48.500, 7.2, 4.600, mau), sang: (t) => 0.85 * khoang(t, +a, +b, 0.45) }],
    /** Nước mắt: 'nuocmat a b' chảy thành hai dòng; 'nuocmat a b giot' lăn từng giọt; 'nuocmat a b long' chỉ đọng ở khoé. Cảnh có mắt đặt chỗ khác thì thêm hai số x y của mắt phải ở cuối. */
    nuocmat: (k, a, b, kieu = 'dong', X = 11.5, Y = -62) => [{ lop: 'mat', thu: 0, theo: 1, goc: [0, -60], ve: '<g></g>', song: (g, t) => {
      const z = khoang(t, +a, +b, 0.35); if (z < 0.02) { g.innerHTML = ''; return } const x0 = +X + 1, y0 = +Y + 2
      g.innerHTML = [-1, 1].map((s) => { const x = s * (x0 + 1.5)
        if (kieu === 'dong') { const L = 46 * z, w = 2.6 + 0.5 * S(t * 13 + s); return vach(`M${f(x)} ${f(y0 + 5)}Q${f(x + s * (3 + S(t * 7 + s)))} ${f(y0 + 5 + L * 0.5)} ${f(x + s * 5)} ${f(y0 + 5 + L)}`, '#7cc0e4', w * 1.7) + E(x + s * 5, y0 + 6 + L, 5.4 * z, 3 * z, '#7cc0e4') }
        if (kieu === 'long') return cham(f(x + s * 1.5), f(y0 + 5.2), f(2.7 * z * (1 + 0.1 * S(t * 5))), '#8fcbe8')
        const u = (t / 1.15 + (s > 0 ? 0.5 : 0)) % 1, r = 3.6 * z * kep(u / 0.2) * kep((1 - u) / 0.12), yy = y0 + 5 + 42 * u * u; return mien(`M${f(x + s * 3 * u)} ${f(yy - r * 1.7)}C${f(x + s * 3 * u + r * 1.2)} ${f(yy)} ${f(x + s * 3 * u + r)} ${f(yy + r)} ${f(x + s * 3 * u)} ${f(yy + r)}C${f(x + s * 3 * u - r)} ${f(yy + r)} ${f(x + s * 3 * u - r * 1.2)} ${f(yy)} ${f(x + s * 3 * u)} ${f(yy - r * 1.7)}Z`, '#7cc0e4')
      }).join('')
    } }],
    /** Mồ hôi: 'mohoi a b' mấy giọt lăn ở hai bên trán, 'mohoi a b ban' thì bắn toé ra (hoảng, gắng sức). */
    mohoi: (k, a, b, kieu = 'lan') => [{ lop: 'truoc', thu: 0, goc: [0, -80], ve: '<g></g>', song: (g, t) => {
      const z = khoang(t, +a, +b, 0.3); if (z < 0.02) { g.innerHTML = ''; return } let o = ''
      for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, u = (t / (kieu === 'ban' ? 0.62 : 1.5) + i * 0.27) % 1, r = 3.7 * z * kep(u / 0.2) * kep((1 - u) / 0.25), x = kieu === 'ban' ? s * (33 + 20 * u) : s * (27 + 4 * S(u * 2) - (i > 1 ? 5 : 0)), y = kieu === 'ban' ? -92 - 24 * u + 40 * u * u - (i > 1 ? 14 : 0) : -88 + 38 * u * u, g1 = kieu === 'ban' ? s * (70 - 60 * u) : 0; if (r > 0.2) o += `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(g1)}) scale(${f(r * 100) / 100})" d="M0-1.900C1.100-.300 1.100 1 0 1C-1.100 1-1.100-.300 0-1.900Z" fill="#7cc0e4"/>` } g.innerHTML = o
    } }],
    /** Khói xì ra hai bên đầu: 'khoitai a b'. Dùng khi cay, giận, xấu hổ. */
    khoitai: (k, a, b, mau = M.trang) => [{ lop: 'sau', thu: 0, goc: [0, -84], ve: '<g></g>', song: (g, t) => {
      const z = khoang(t, +a, +b, 0.2); if (z < 0.02) { g.innerHTML = ''; return } let o = ''
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = (t / 0.7 + i / 4) % 1; o += cham(f(s * (30 + 36 * u)), f(-88 - 14 * u - 5 * S(u * 6 + i)), f((3 + 9 * u) * z * kep((1 - u) / 0.4)), mau) } g.innerHTML = o
    } }],
  })
  Object.assign(DO_CANH, {
    mieng,
    /** Nhuộm màu cả người của vai ten rồi trả lại được: mặt đỏ vì nóng, tái vì sợ, xanh vì lạnh. Gọi trong dung(): const n = DO_CANH.nhuom(x, 'muc', '#c93a2e'); mỗi khung hình n(dam, muc): dam 0…1 là độ đậm, muc 0…1 là màu dâng từ chân tới đầu (bỏ trống là cả người). Chỉ hợp với mực trơn hoặc mặc ít đồ. */
    nhuom(x, ten, mau) {
      const m = x.vai[ten].m, id = maId('nh'), o = el(el(m.g, 'clipPath', { id }), 'rect', { x: -200, width: 400, y: -200, height: 260 }), tam = () => { const g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`); g.setAttribute('fill', 'var(--muc)'); g.setAttribute('stroke-linejoin', 'round'); g.style.setProperty('--muc', mau); return g }, a = tam(), b = tam(), tron1 = !m.gAo.children.length && !m.gThan.children.length // mực trơn thì gộp một nhóm, tay với thân không chồng màu lên nhau
      // Bản sao của chân, thân, tay, đặt ngay trên mảng gốc nên áo và mặt vẫn nằm trên.
      m.gAo.before(a); m.gMat.before(b); for (const e of [...m.chan, m.than]) el(tron1 ? b : a, 'use', { href: '#' + e.id }); for (const t of Object.values(m.tay)) el(b, 'use', { href: '#' + t.da.id })
      return (dam, muc = 1) => { for (const g of [a, b]) { g.style.display = dam > 0.01 ? '' : 'none'; g.style.opacity = f(dam * 100) / 100 } const y = tron(8, -150, muc); o.setAttribute('y', f(y)); o.setAttribute('height', f(70 - y)) }
    },
    /** Bong bóng suy nghĩ hình mây, tâm (x, y), hai chấm nhỏ dẫn về đầu người nghĩ ở (dx, dy). k: phồng 0…1, trong: chuỗi SVG vẽ quanh (0, 0) trong khoảng ±110. Trả về chuỗi. */
    bongNghi(x, y, dx, dy, k, trong = '', t = 0) {
      if (k <= 0.02) return ''; const n = (i, u) => { const z = kep(nay((k - i * 0.22) / 0.4)); return z > 0.02 ? cham(f(tron(dx, x, u)), f(tron(dy, y, u)), f((i ? 21 : 13) * z), M.trang) : '' }, z = nay((k - 0.35) / 0.65), d = 3 * S(t * 1.6)
      return n(0, 0.12) + n(1, 0.32) + (z > 0.02 ? `<g transform="translate(${f(x)} ${f(y + d)}) scale(${f(z * 100) / 100})">${mien('M-104 54C-158 50-166-20-118-34C-122-92-54-118-22-88C6-128 86-116 92-66C150-66 166 10 112 34C102 78 40 92 10 68C-22 98-86 92-104 54Z', M.trang)}${trong}</g>` : '')
    },
    /** Con ruồi ở (x, y), cánh rung theo t, k: cỡ (1 là dài khoảng 40). chet: 1 thì ngửa bụng, mắt chữ x. Trả về chuỗi. */
    ruoi: (x, y, t, k = 1, g = 0, chet = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(chet ? 180 : g)}) scale(${f(k * 100) / 100})">${[-1, 1].map((s) => `<g transform="translate(-2 -9) rotate(${f(s * 24 + (chet ? 0 : S(t * 70 + s) * 20))})">${E(0, -11, 6, 13, '#dfeaec', 'opacity=".85"')}</g>`).join('')}${E(0, 0, 17, 11, '#3b3b40')}${cham(15, -2, 8.5, '#3b3b40')}${chet ? vach('M13-5L19 1M19-5L13 1', M.trang, 1.8) : cham(17, -4, 3, '#c85a4a')}</g>`,
    /** Cụm bụi bung ra rồi tan ở (x, y): u chạy 0…1, s: cỡ, huong: -1 bay về trái, 1 về phải, 0 cả hai bên. */
    bui: (x, y, u, s = 1, huong = 0, mau = '#d9c9a8') => (u <= 0 || u >= 1 ? '' : Array.from({ length: 6 }, (_, i) => { const h = huong || (i % 2 ? 1 : -1), q = 1 - (1 - u) ** 2; return cham(f(x + h * (14 + i * 13) * q * s), f(y - (8 + ((i * 17) % 34)) * q * s), f((9 + (i % 3) * 5) * s * S(Math.min(1, u * 1.25 + 0.12) * PI)), mau) }).join('')),
    /** Sóng âm: n vòng cung lan ra từ (x, y) về hướng g độ (0 là sang phải), t: giờ, k: to nhỏ 0…1. */
    songAm: (x, y, t, k = 1, g = 0, mau = M.son, n = 3) => (k <= 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})" fill="none" stroke="${mau}" stroke-linecap="round">${Array.from({ length: n }, (_, i) => { const u = (t * 1.5 + i / n) % 1, r = 26 + 96 * u; return `<path d="M${f(r * 0.72)} ${f(-r * 0.69)}A${f(r)} ${f(r)} 0 0 1 ${f(r * 0.72)} ${f(r * 0.69)}" stroke-width="${f(10 * S(kep(u * 1.1 + 0.08) * PI))}"/>` }).join('')}</g>`),
    /** Dấu đúng (xanh lá) và dấu sai (đỏ), nét vẽ hiện dần theo k 0…1. s: cỡ, 1 là rộng khoảng 150. */
    dauTich: (x, y, k, s = 1, mau = '#4f9450') => (k <= 0.01 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${s})" d="M-66 4L-20 52L72-54" fill="none" stroke="${mau}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="${f(kep(k) * 100)} 200"/>`),
    dauSai: (x, y, k, s = 1, mau = M.son) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" fill="none" stroke="${mau}" stroke-width="30" stroke-linecap="round"><path d="M-52-52L52 52" pathLength="100" stroke-dasharray="${f(kep(k / 0.45) * 100)} 200"/>${k > 0.5 ? `<path d="M52-52L-52 52" pathLength="100" stroke-dasharray="${f(kep((k - 0.5) / 0.5) * 100)} 200"/>` : ''}</g>`),
    /** Mưa: vệt rơi chéo trong khung [x0, x1], từ y0 xuống y1, n vệt. che(x): trả về y mà vệt dừng lại (mái ô, mái nhà), không có thì rơi tới y1. Trả về hàm (ta, đậm). */
    mua(cha, { x0 = -20, x1 = 1044, y0 = -40, y1 = 940, n = 46, mau = '#8fb9d3', xien = 0.16, che } = {}) {
      const p = el(cha, 'path', { fill: 'none', stroke: mau, 'stroke-width': 7, 'stroke-linecap': 'round' }), q = Array.from({ length: n }, (_, i) => ({ x: x0 + ((i * 0.618034) % 1) * (x1 - x0 + 160), o: (i * 0.38197) % 1, v: 0.75 + 0.2 * ((i * 7) % 5) / 4 }))
      return (ta, dam = 1) => { p.style.display = dam > 0.01 ? '' : 'none'; p.style.opacity = f(dam * 100) / 100; let d = ''; for (const g of q) { const u = (ta / g.v + g.o) % 1, y = tron(y0 - 40, y1, u), X = g.x - (y - y0) * xien, h = che?.(X) ?? y1; if (y + 40 < h && y > y0 - 40) d += `M${f(X)} ${f(y)}l${f(-40 * xien)} 40` } p.setAttribute('d', d) }
    },
  })
}
