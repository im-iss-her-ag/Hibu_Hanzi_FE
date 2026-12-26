/* DÙNG CHUNG từ nhóm 19 trở đi: các hàm nhịp và vài món hay gặp, gom từ các nhóm trước để khỏi viết lại.
   Lấy ra ở đầu tệp nhóm:  const { len, khoang, xung, rung, tayToi, nin, khuat, datChan, hop, E, can } = DO_CANH.tien
   Món có sẵn: DO_CANH.muiTen (mũi tên đỏ), DO_CANH.kinhLup và canKinh, DO_CANH.xeDap. */
{
  const { goc, diBo } = DO_CANH
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  /** Hình chữ nhật bo góc r từ (x0, y0) tới (x1, y1). */
  const hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  /** len: đi từ 0 lên 1 kể từ giây a, trong d giây. khoang: lên ở a, xuống ở b, mỗi đầu r giây. xung: một nhịp 0 → 1 → 0 giữa a và b. rung: rung tắt dần kể từ giây a. */
  const len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI))
  const rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  /** Đưa bàn tay ('T' hoặc 'P') của vai ten tới điểm P trên sân. u: mức theo từ 0 tới 1. o: { k, dai, tr: 1 vẽ trước mặt }. Gọi trong sua(). */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Vật cứng (nhà, máy, đồng hồ) không phập phồng theo nhịp thở, không quay cả khối theo hướng nhìn. */
  const nin = (m, p, ta, D, dau = 0) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7); p.nhinRot *= dau }
  /** Bọc mấy vai vào một nhóm có khung cắt, để đi vào cửa thì khuất sau khung cửa. ten: danh sách tên vai, d: vùng còn thấy (toạ độ sân). Gọi trong dung(). */
  const khuat = (x, ten, d) => { const id = maId('kh'), c = el(el(x.sau, 'clipPath', { id }), 'path', { d }), g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`); x.vai[ten[0]].m.g.before(g); for (const t of ten) g.append(x.vai[t].m.g); return c }
  /** Đặt chân vai ten xuống (X, Y) và bước đi theo quãng đường q (đơn vị sân), dang: đang bước tới đâu (0…1). Gọi trong sua(). */
  const datChan = (vai, the, ten, X, Y, q = 0, dang = 0, dai = 30) => { const m = vai[ten].m, p = the[ten]; m.x = X; m.y = Y; const u = q / m.s; if (dang > 0.01) { diBo(p, u, dang, dai); p.dx -= u } }
  /** Viền cân hai bên từ nửa phải, kể từ đỉnh xuống chân. */
  const can = (P) => goc([...P, ...P.filter(([x]) => x > 0.5).reverse().map(([x, y, r]) => [-x, y, r])])
  Object.assign(DO_CANH, {
    tien: { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan, can },
    /** Mũi tên đỏ, tâm ở (x, y), quay g độ (0 là sang phải, 90 là xuống), dài d, k: phồng ra từ 0 tới 1. Trả về chuỗi SVG. */
    muiTen(x, y, g = 0, d = 170, k = 1, mau = MAU_SAC.son) {
      if (k <= 0.01) return ''; const a = d / 2, b = a - 66
      return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(k * 100) / 100})">${mien(goc([[-a, -19, 9], [b, -19, 3], [b - 3, -52, 9], [a, 0, 10], [b - 3, 52, 9], [b, 19, 3], [-a, 19, 9]]), mau, `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`)}</g>`
    },
    /** Kính lúp: vòng vàng, cán chếch xuống bên trái. trong: chuỗi SVG nhìn thấy qua kính (tâm ở 0,0). Trả về { g, phong, dat(X, Y, k) }. canKinh(X, Y, R): chỗ bàn tay nắm cán. */
    kinhLup: (x, R, trong = '') => {
    const kl = x.el(x.truoc, 'g'), id = maId('kl'), q = R / 124
    kl.innerHTML = `<clipPath id="${id}"><circle r="${R}"/></clipPath><g transform="scale(${f(q * 100) / 100})">${vach('M-96 80L-188 154', '#5c3a20', 27) + vach('M-102 85L-184 151', '#a8703c', 17)}</g><circle r="${R}" fill="#dcebe6"/><g clip-path="url(#${id})"><g>${trong}</g></g><circle r="${R}" fill="none" stroke="${'#e6b23a'}" stroke-width="${f(16 * q)}"/><path d="M${f(-84 * q)} ${f(-40 * q)}A${f(94 * q)} ${f(94 * q)} 0 0 1 ${f(-36 * q)} ${f(-86 * q)}" fill="none" stroke="${MAU_SAC.trang}" stroke-width="${f(12 * q)}" stroke-linecap="round" opacity=".85"/>`
    return { g: kl, phong: kl.children[3].firstChild, dat(X, Y, k) { kl.style.display = k > 0.01 ? '' : 'none'; kl.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(k * 100) / 100})`) } }
  },
    canKinh: (X, Y, R, k = 1) => [X - 168 * (R / 124) * k, Y + 138 * (R / 124) * k],
    /** Xe đạp xanh ngọc nhìn ngang, quay đầu sang phải, bánh chạm y = 0, dài khoảng 90 đơn vị của mực. g: góc quay bánh (độ). Cách ngồi và đạp: xem cảnh 郊 trong nhom/17b.js. */
    xeDap: (g = 0) => { const banh = (x) => `<circle cx="${x}" cy="-17" r="15.500" fill="none" stroke="${MAU_SAC.muc}" stroke-width="3.400"/><g transform="translate(${x} -17) rotate(${f(g)})">${vach('M-14 0H14M0-14V14M-10-10L10 10M-10 10L10-10', '#8d999c', 1.1)}</g>` + cham(x, -17, 2.6, '#6f6a62'); return banh(-29) + banh(30) + vach('M-29-17L-12-41L20-43L2-17ZM-12-41L2-17M-14-46L-12-41M30-17L20-43L18-52', MAU_SAC.ngoc, 3.800) + vach('M18-52H11', '#6f6a62', 3.6) + mien(outline([[-23, -49], [-10, -50], [-6, -47], [-14, -45], [-23, -45]]), '#7d4f28') + hop(20, -58, 38, -44, 3, '#d0a15c') + vach('M22-51H36', '#a8703c', 1.8) },
  })
}
