/* 5. CON VẬT: nhân vật, đồ vật và cảnh của nhóm.
   Con Chó (cho, trong nhan-vat.js) là chuẩn: thân nhìn ngang quay sang trái, mặt quay ra trước, ít mảng, thân đầy đặn. Mọi con khai bằng con().
   Nhóm khác gọi các con này như gọi người. Muốn chúng cúi đầu, bước chân, uốn thân thì gọi DO_CANH.cuDong(vai, { dau, chan, them }) trong sua(), xem chú thích ở hàm. */
{
  /* ================= Khung xương nhỏ cho thú ================= */
  /** Uốn các điểm theo danh sách xương. Xương: { p: khớp, g: độ, dx, dy, w: (x, y) => mức theo từ 0 tới 1 } hoặc { f: (x, y) => [x, y], w }. Mức theo tính ở dáng gốc; xương ngọn ghi trước, xương gốc ghi sau. */
  const bien = (P, B) => P.map(([x, y, k]) => {
    let X = x, Y = y
    for (const b of B) {
      const w = b.w ? b.w(x, y) : 1; if (!w) continue
      if (b.f) { const [u, v] = b.f(X, Y, x, y); X += (u - X) * w; Y += (v - Y) * w; continue }
      const a = ((b.g ?? 0) * w * PI) / 180, [p, q] = b.p ?? [0, 0], c = C(a), s = S(a), u = X - p, v = Y - q; X = p + u * c - v * s + (b.dx ?? 0) * w; Y = q + u * s + v * c + (b.dy ?? 0) * w
    } return [X, Y, k]
  })
  /** Dốc mềm từ 0 (ở a) tới 1 (ở b). */
  const doc = (v, a, b) => muot((v - a) / (b - a))
  /** Các chân: ds là [mép trái, mép phải] kể từ phải sang trái, y là bụng. */
  const chanThu = (y, ds) => ds.flatMap(([a, b]) => [[b, y, 0.5], [b, -6], [b - 2, 0, 0.7], [a + 2, 0, 0.7], [a, -6], [a, y, 0.5]])
  /** Khai một con vật. P: các điểm của viền thân. them: { mau, mauMat, chan: [[giữa chân, pha], …], hong: y của bụng, wDau: (x, y) => mức theo đầu, khop: khớp cổ } */
  const con = (ten, P, mat, mon, { chan, hong, wDau, khop, ...them } = {}) => {
    const X = P.map((p) => p[0]), Y = P.map((p) => p[1]), v = vat(ten, Math.max(...X) - Math.min(...X), -Math.min(...Y), outline(P), mat, mon, { ...them, mau: { mau: them.mau } })
    Object.assign(v.than, { P, chan, hong, wDau, khop }); return v
  }
  /** Cử động một con vật, gọi trong sua(the, ta, vai): cuDong(vai.conga, { … }).
        dau   { g: độ gập ở cổ, dx, dy }              đầu, mắt, mỏ, sừng đi cùng nhau
        chan  { pha: góc của nhịp bước, A: sải, L: nhấc cao }
        them  [xương…]                                uốn thêm phần khác. Món nào khai P: [[điểm…]] thì uốn theo thân. */
  const cuDong = (v, { dau, chan, them = [] } = {}) => {
    const m = v.m, T = m.d.than, B = [...them]
    if (chan) B.push({ f: (X, Y, x, y) => { if (y <= T.hong) return [X, Y]; const q = T.chan.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a)), k = (y - T.hong) / -T.hong, a = chan.pha + q[1]; return [X + C(a) * (chan.A ?? 6) * k, Y - Math.max(0, S(a)) * (chan.L ?? 5) * k] } })
    if (dau) {
      const p = T.khop; B.push({ p, g: dau.g, dx: dau.dx, dy: dau.dy, w: T.wDau })
      if (!m.gDau) { m.gDau = el(m.g, 'g'); m.g.insertBefore(m.gDau, m.gMat); m.gDau.append(m.gMat) }
      m.gDau.setAttribute('transform', `translate(${f(dau.dx ?? 0)} ${f(dau.dy ?? 0)}) rotate(${f((dau.g ?? 0) * 10) / 10} ${p[0]} ${p[1]})`)
    }
    m.than.setAttribute('d', (m.D = outline(bien(T.P, B)))); for (const q of m.mon) q.P?.forEach((p, i) => q.g.children[i].setAttribute('d', outline(bien(p, B))))
  }
  /** Quay cả con quanh điểm (x, y) riêng của nó. */
  const quayQuanh = (p, g, x, y) => { const a = (g * PI) / 180; p.rot += g; p.dx += x - (x * C(a) - y * S(a)); p.dy += y - (x * S(a) + y * C(a)) }
  /** Nhịp 0…1…0 trong khoảng a tới b, vào ra mềm trong r giây. */
  const khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r)
  /** Mấy vạch đất trôi về sau, cho con vật đang chạy tại chỗ. quang(t): đã đi bao xa, theo đơn vị sân. */
  const vachDat = (cha, y, quang) => {
    const v = Array.from({ length: 5 }, () => el(cha, 'path', { stroke: '#c9b893', 'stroke-width': 8, 'stroke-linecap': 'round' }))
    return (ta, hien) => v.forEach((e, i) => { const X = ((((i * 251 + quang(ta)) % 1255) + 1255) % 1255) - 120; e.setAttribute('d', `M${f(X)} ${y + (i % 2) * 26}h${64 + (i % 3) * 28}`); e.style.opacity = f(kep(hien) * 10) / 10 })
  }
  DO_CANH.cuDong = cuDong
  const tai = (d, m, g, k = 0.9) => ({ lop: 'mat', thu: 1, goc: g, theo: 0.35, lac: k, ve: mien(d, m) })
  const E = (x, y, a, b, m) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${m}"/>`
  /** Đuôi, tay, vòi: nét dày, đầu tròn. */
  const netDay = (d, m, w) => vach(d, m, w)

  /* ================= Mẻ 1: thú nuôi ================= */
  const DEN = '#4b4643', HONG = M.hongNhat, SUNG = '#c9b27c', LONGMEO = '#6d6764', BOM = '#3b2a22', LONDAM = '#d77f88'
  Object.assign(NHAN_VAT, {
    conmeo: con('Mèo', [[0, -92], [12, -94], [26, -114, 0.3], [34, -91], [39, -72], [33, -55], [22, -47, 0.7], [31, -30], [34, -12], [27, 0, 0.7], [0, 0], [-27, 0, 0.7], [-34, -12], [-31, -30], [-22, -47, 0.7], [-34, -55], [-40, -72], [-35, -91], [-27, -114, 0.3], [-12, -94]],
      { y: -72, x: 14.5, to: 1.45 }, () => [
        { lop: 'sau', thu: 0, goc: [28, -6], ve: netDay('', LONGMEO, 12), song: (g, t) => { const a = S(t * 1.7) * 9, b = S(t * 1.7 - 0.9) * 8; g.firstChild.setAttribute('d', `M24-7C44-3 58-12 ${f(56 + a * 0.4)}-32C${f(54 + a)}-46 ${f(66 + a)}-52 ${f(66 + a + b)}-64`) } },
        { lop: 'mat', thu: 1, theo: 0.35, duoiMat: 1, goc: [0, -90], ve: mien('M17-95L26-107L30-92ZM-17-95L-27-107L-31-92Z', HONG) },
        { lop: 'than', thu: 2, goc: [0, -30], ve: mien(outline([[0, -50], [13, -44], [16, -26], [0, -13], [-16, -26], [-13, -44]]), M.trang) + E(-13, -4, 11, 6, M.trang) },
        { lop: 'mat', thu: 1, goc: [0, -60], theo: 0.9, ve: mien(outline([[0, -66], [9, -65], [16, -58], [10, -50], [0, -51], [-10, -50], [-16, -58], [-9, -65]]), M.trang) + mien('M-5-65.500H5.500L0-59.500Z', HONG) + vach('M23-61L38-65M23-56L38-55M-23-61L-39-65M-23-56L-39-55', M.trang, 2.2) },
        { lop: 'truoc', thu: 2, goc: [18, -34], ve: netDay('', LONGMEO, 14) + `<g>${E(0, 0, 9.5, 8, M.trang)}</g>`, song: (g, t) => { const k = khoang(t, 1.5, 4.7, 0.35), l = S((t - 1.5) * 6.5) * k, x = tron(13, 30 + l * 3, k), y = tron(-5, -55 + l * 8, k); g.children[0].setAttribute('d', `M17-34Q${f(tron(18, 46, k))} ${f(tron(-18, -34, k))} ${f(x)} ${f(y)}`); g.children[1].setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(-40 * k)})`) } }],
      { mau: LONGMEO }),
    conga: con('Gà trống', [[-27, -104], [-11, -98], [-5, -82], [-3, -66], [7, -53], [22, -51], [31, -62], [34, -82], [47, -95], [60, -84], [63, -62], [55, -40], [38, -20], [16, -11], [-8, -11], [-30, -20], [-43, -38], [-46, -58], [-49, -78], [-43, -97]],
      { giua: -27, x: 10, y: -83, to: 1.25 }, () => [
        { lop: 'sau', thu: 0, goc: [6, -14], ve: vach('M-6-16V-3M-15-1L-6-4L2-1M16-16V-3M7-1L16-4L24-1', M.nghe, 4.4) },
        { lop: 'than', thu: 1, goc: [34, -46], lac: 0.5, ve: mien('M30-48C28-74 34-94 48-97C38-80 42-62 40-44Z', M.ngoc) + mien('M36-42C40-66 48-84 60-86C52-70 56-54 48-34Z', '#23446a') },
        { lop: 'than', thu: 1, goc: [-26, -60], ve: '<path fill="#e08a32"/>', P: [[[-47.5, -76, 0.4], [-27, -66], [-5.5, -76, 0.4], [-5, -64], [-3, -52, 0.5], [-9, -51], [-14, -40, 0.5], [-22, -47], [-31, -37, 0.5], [-37, -48], [-46.5, -47, 0.5]]] },
        { lop: 'than', thu: 2, goc: [6, -40], lac: 0.8, ve: mien('M0-44C14-50 32-46 38-34C30-32 32-26 24-24C10-20-2-28 0-44Z', '#8f3d1f') },
        { lop: 'mat', thu: 2, goc: [-26, -100], lac: 0.7, theo: 0.4, ve: mien('M-43-97C-49-112-38-117-34-109C-34-122-21-122-20-110C-15-118-4-112-11-98Q-26-106-43-97Z', M.son) },
        { lop: 'mat', thu: 2, goc: [-27, -72], theo: 0.9, lac: 0.5, ve: mien('M-32-66C-38-58-34-50-29-52C-26-53-26-60-27-66ZM-27-66C-28-60-27-53-24-52C-19-51-17-59-22-66Z', M.son) + mien('M-37-75Q-27-81-17-75Q-20-65-27-62Q-34-65-37-75Z', '#f4cb5a') }],
      { mau: '#b9582d', khop: [0, -36], wDau: (x, y) => doc(-y, 34, 74) * doc(-x, -14, 0) }),
    convit: con('Vịt', [[-27, -101], [-9, -95], [-3, -79], [-8, -62], [4, -51], [24, -51], [41, -58], [57, -69, 0.5], [57, -46], [47, -24], [26, -11], [-4, -10], [-29, -16], [-44, -32], [-44, -50], [-47, -62], [-51, -80], [-44, -96]],
      { giua: -28, x: 11, y: -83, to: 1.3 }, () => [
        { lop: 'sau', thu: 0, goc: [6, -10], ve: `<g>${vach('M-5-14V-4', M.cam, 5) + mien('M-5-8L6 1Q-6 4-18 1Z', M.cam)}</g><g>${vach('M19-14V-4', M.cam, 5) + mien('M19-8L30 1Q18 4 6 1Z', M.cam)}</g>` },
        { lop: 'than', thu: 1, goc: [4, -40], lac: 1.2, ve: mien('M-6-42C10-50 32-46 42-36C34-34 34-28 26-25C10-20-6-26-6-42Z', '#c98f22') },
        { lop: 'mat', thu: 1, goc: [-28, -70], theo: 0.9, ve: mien(outline([[-28, -78], [-16, -74], [-9, -66, 0.7], [-20, -62], [-28, -61], [-37, -62], [-47, -66, 0.7], [-40, -74]]), M.cam) + vach('M-39-69Q-28-64-17-69', '#a94f22', 2) }],
      { mau: '#e6b43c', mauMat: M.muc }),
    conlon: con('Lợn', [[-22, -80], [-4, -76], [6, -66], [26, -68], [46, -58], [55, -38], [52, -20], ...chanThu(-13, [[38, 50], [22, 33], [-4, 8], [-21, -10]]), [-28, -20], [-44, -28], [-51, -46], [-46, -68]],
      { giua: -22, x: 13.5, y: -56, to: 1.35 }, () => [
        { lop: 'sau', thu: 0, goc: [52, -46], lac: 1.4, ve2: (t) => S(t * 9) * 7, ve: vach('M50-44C60-44 66-54 59-57C53-59 53-49 61-48C67-47 71-52 70-58', LONDAM, 4.6) },
        tai('M-44-66C-54-72-58-86-50-91C-40-90-30-82-27-75C-32-68-38-64-44-66Z', LONDAM, [-36, -70]), tai('M0-64C10-70 14-84 7-89C-3-88-13-81-17-74C-12-66-6-62 0-64Z', LONDAM, [-8, -70]),
        { lop: 'mat', thu: 1, goc: [-22, -40], theo: 1, ve: E(-22, -40, 14.5, 10.5, LONDAM) + E(-27.5, -40, 2.8, 4, '#8f4350') + E(-16.5, -40, 2.8, 4, '#8f4350') }],
      { mau: '#eba3a8', mauMat: M.muc, hong: -13, chan: [[44, 0], [27, PI], [2, PI], [-15, 0]] }),
    conbo: con('Bò', [[-24, -88], [-8, -86], [0, -72], [12, -68], [34, -69], [50, -60], [54, -42], [53, -24], ...chanThu(-22, [[42, 53], [27, 37], [-2, 9], [-18, -8]]), [-26, -32], [-38, -34], [-47, -46], [-45, -64], [-41, -84]],
      { giua: -24, x: 12.5, y: -68, to: 1.35 }, () => [
        { lop: 'sau', thu: 0, goc: [52, -58], ve: vach('M50-58C62-56 63-42 61-30', M.trang, 5) + mien('M61-34C67-28 66-18 60-14C55-19 55-28 61-34Z', DEN), dong: (t) => { const a = khoang(t, 1.5, 3) + khoang(t, 5, 6.4); return `translate(52 -58) rotate(${f(S(t * 7) * 16 * a - 14 * a)}) translate(-52 58)` } },
        { lop: 'ao', thu: 1, goc: [24, -50], ve: mien(outline([[12, -74, 0.4], [35, -74, 0.4], [41, -56], [32, -42], [18, -45], [9, -56]]), DEN) + mien(outline([[60, -46, 0.5], [60, -26, 0.5], [44, -25], [44, -39]]), DEN) + mien('M-30-8H60V4H-30Z', DEN) },
        { lop: 'mat', thu: 1, goc: [-24, -84], theo: 0.35, duoiMat: 1, ve: mien(outline([[-10, -87, 0.4], [-2, -76, 0.4], [-1, -64], [-9, -57], [-20, -62], [-21, -78]]), DEN) + mien('M-40-84C-50-88-52-100-46-104C-45-96-39-91-32-88ZM-9-86C1-89 5-100-1-105C-2-97-9-92-16-89Z', SUNG) + mien('M-42-78C-54-83-62-79-62-73C-56-68-47-68-42-71Z', DEN) + mien('M-5-79C6-85 14-81 14-75C9-70 0-69-4-72Z', DEN) },
        { lop: 'than', thu: 2, goc: [-22, -34], lac: 1.6, ve: vach('M-34-34Q-22-28-10-34', M.son, 4.6) + cham(-21, -26, 6, M.nghe) },
        { lop: 'mat', thu: 1, goc: [-24, -44], theo: 0.95, ve: E(-24, -45, 19, 11.5, HONG) + E(-31, -47, 2.6, 3.6, '#a35a66') + E(-17, -47, 2.6, 3.6, '#a35a66') + vach('M-10-42C-4-42-2-46 2-50M-10-41C-4-39 0-40 3-38', M.luc, 3), dong: (t) => { const k = khoang(t, 1.4, 6.8); return `translate(${f(S(t * 6) * 2 * k)} ${f(Math.abs(C(t * 6)) * 1.3 * k)})` } }],
      { mau: M.trang, mauMat: M.muc, hong: -22, chan: [[48, 0], [32, PI], [3, PI], [-13, 0]] }),
    conde: con('Dê', [[-24, -88], [-10, -84], [-3, -72], [8, -62], [30, -62], [44, -66, 0.6], [51, -72, 0.5], [51, -54], [47, -32], ...chanThu(-24, [[37, 46], [24, 33], [-1, 8], [-15, -6]]), [-23, -36], [-30, -46], [-40, -54], [-42, -72], [-38, -84]],
      { giua: -24, x: 10.5, y: -70, to: 1.25 }, () => [
        { lop: 'mat', thu: 0, goc: [-24, -86], theo: 0.3, duoiMat: 1, ve: mien('M-21-86C-20-104-6-118 12-114C18-112 17-105 11-105C0-106-6-97-8-84Z', M.dat) + mien('M-28-86C-28-104-44-118-60-112C-65-109-63-103-57-103C-47-105-41-96-40-83Z', M.dat) },
        tai('M-39-78C-50-82-60-76-61-69C-54-65-45-67-39-71Z', '#e3d8c4', [-40, -75]), tai('M-9-78C2-82 12-76 13-69C6-65-3-67-9-71Z', '#e3d8c4', [-8, -75]),
        { lop: 'mat', thu: 2, goc: [-24, -50], lac: 1.3, theo: 0.95, ve: mien('M-32-50C-32-38-27-31-23-26C-20-32-16-38-16-50Z', '#cdbfa6') },
        { lop: 'mat', thu: 1, goc: [-24, -54], theo: 0.95, ve: E(-24, -54, 12, 8, '#f0d9c4') + E(-28, -55.5, 2.2, 3, '#8a6a58') + E(-20, -55.5, 2.2, 3, '#8a6a58') }],
      { mau: M.trang, mauMat: M.muc, hong: -24, chan: [[42, 0], [28, PI], [3, PI], [-11, 0]] }),
    conngua: con('Ngựa', [[-26, -118], [-18, -117], [-11, -131, 0.4], [-7, -113], [-5, -94], [-3, -80], [8, -70], [28, -70], [44, -64], [51, -48], [50, -34], ...chanThu(-32, [[39, 49], [25, 34], [-2, 7], [-16, -7]]), [-23, -42], [-27, -54, 0.6], [-40, -58], [-45, -68], [-42, -82], [-45, -98], [-44, -114], [-39, -131, 0.4], [-33, -117]],
      { giua: -26, x: 12, y: -94, to: 1.35 }, () => [
        { lop: 'sau', thu: 0, goc: [48, -62], lac: 1.3, ve2: (t) => S(t * 2.3) * 6, ve: mien('M42-66C60-74 72-58 70-38C70-26 74-20 78-16C66-14 56-22 56-38C56-48 52-52 44-52Z', BOM) },
        { lop: 'than', thu: 1, goc: [-4, -84], lac: 0.4, ve: mien('M-9-120C4-118 10-106 7-98C14-92 14-82 9-77C12-72 10-64 5-60C-4-64-8-74-6-84C-10-96-10-108-9-120Z', BOM) },
        { lop: 'mat', thu: 1, goc: [-26, -118], lac: 0.6, theo: 0.5, ve: mien('M-20-122C-12-114-15-104-24-99C-24-105-29-107-34-105C-37-113-31-122-20-122Z', BOM) },
        { lop: 'mat', thu: 1, goc: [-26, -68], theo: 0.95, ve: E(-26, -69, 18, 12.5, '#d9a679') + E(-33, -70, 2.8, 4, '#6b3f26') + E(-19, -70, 2.8, 4, '#6b3f26') }],
      { mau: '#9a5a30', hong: -32, chan: [[44, 0], [29, 0.7], [2, PI], [-12, PI + 0.7]] }),
  })

  Object.assign(CANH, {
    狗: {
      lon: 8, dat: 800, vai: { cho: { x: 505 } },
      dien: ['1.4 cho nghengdau 14 0.8', '2.8 cho nghengdau -13 0.7', '3.9 cho nhay 3 17', '4 cho mat vui 1.8', '6 cho nhin phai', '6.8 cho nhin ta'],
    },
    猫: {
      lon: 5.9, dat: 850, vai: { conmeo: { x: 442 } },
      sua: (the, ta) => { const k = khoang(ta, 1.5, 4.7, 0.35); the.conmeo.dau += 11 * k; if (k > 0.6) the.conmeo.mat = 'vui' },
      dien: ['5.1 conmeo nhin phai', '5.9 conmeo nhin ta', '6.2 conmeo nghengdau -10 0.8'],
    },
    鸡: {
      lon: 5.6, dat: 832, vai: { conga: { x: 588 } },
      dung: (x) => { const h = [[196, 0], [240, 1], [290, 2], [216, 3], [264, 4]].map(([X, i]) => el(x.sau, 'ellipse', { cx: X, cy: 838 + (i % 2) * 16, rx: 13, ry: 8, fill: '#d99a1e' })); return (ta, the, { hien }) => h.forEach((e, i) => { const an = [2, 2.75, 3.5, 5.3, 99][i]; e.style.opacity = ta < an && hien > 0.5 ? 1 : 0 }) },
      sua: (the, ta, vai) => { // mổ thóc: cả thân chúi xuống trên đôi chân đứng yên, cổ chỉ vươn thêm một chút
        let g = 0; for (const t of [2, 2.75, 3.5, 5.3]) { const u = ta - t; g = Math.max(g, u < -0.45 || u > 0.5 ? 0 : u < 0 ? muot((u + 0.45) / 0.45) ** 1.6 : 1 - muot((u - 0.06) / 0.4)) }
        const lay = khoang(ta, 1.35, 1.75, 0.15) + khoang(ta, 4.4, 4.95, 0.2); cuDong(vai.conga, { dau: { g: 9 * lay, dx: -7 * g, dy: 17 * g } }); vai.conga.m.mon[0].dong = () => `rotate(${f(40 * g)} 5 -13)`; the.conga.rot += -40 * g; the.conga.gy += 0.7 * g + 3 * lay
      },
      dien: ['4.1 conga nhin ta', '4.3 conga nhay 1 16', '4.3 conga mat vui 0.7', '6.3 conga nhin phai', '7.1 conga nhin ta'],
    },
    鸭: {
      lon: 6.3, dat: 848, vai: { convit: { x: 556 } },
      sua: (the, ta) => { // lạch bạch: người ngả hẳn sang một chân, chân kia nhấc
        const p = the.convit, di = khoang(ta, 1.2, 3.6, 0.25) + khoang(ta, 4.7, 6.9, 0.25), a = ta * 9; p.rot += S(a) * 9 * di; p.dy -= Math.abs(S(a)) * 3 * di; p.dx += -19 * muot((ta - 1.2) / 2.4) + 19 * muot((ta - 4.7) / 2.2); p.buoc = [Math.max(0, S(a)) * di, Math.max(0, -S(a)) * di]
      },
      dung: (x) => { const q = x.vai.convit.m.mon.find((o) => o.lop === 'sau').g; return (ta, the) => the.convit.buoc.forEach((k, i) => q.children[i].setAttribute('transform', `translate(${f(-3 * k)} ${f(-8 * k)})`)) },
      dien: ['1.3 convit nhin trai', '3.7 convit nhin ta', '3.8 convit mat vui 0.8', '4.7 convit nhin phai', '6.9 convit nhin ta'],
    },
    猪: {
      lon: 6.5, dat: 822, vai: { conlon: { x: 486 } },
      dung: (x) => { // vũng bùn: mỗi lần rơi xuống thì bùn bắn lên
        const v = el(x.sau, 'ellipse', { cx: 505, cy: 824, fill: '#8a6242' }), b = Array.from({ length: 8 }, () => el(x.truoc, 'circle', { fill: '#8a6242' }))
        return (ta, the, { hien }) => { v.setAttribute('rx', f(400 * hien)); v.setAttribute('ry', f(50 * hien)); let u = 9; for (const t of [2.24, 2.88, 5.44]) if (ta > t && ta - t < 0.75) u = ta - t; b.forEach((e, i) => { const s = i % 2 ? 1 : -1, V = 400 + ((i * 97) % 190); e.setAttribute('cx', f(505 + s * (190 + ((i * 53) % 90)) + s * u * V * 0.62)); e.setAttribute('cy', f(815 - u * V * 1.75 + 1150 * u * u)); e.setAttribute('r', u < 0.72 ? f(8 + ((i * 7) % 5) * 2.6) : 0) }) }
      },
      sua: (the) => { the.conlon.dat = 0 },
      dien: ['1.3 conlon nhin xuong', '1.6 conlon nhay 2 21', '2 conlon mat vui 1.6', '1.75 conlon nhin ta', '3.9 conlon nghengdau 10 0.7', '4.8 conlon nhay 1 21', '5 conlon mat vui 1.3'],
    },
    牛: {
      lon: 6.2, dat: 826, vai: { conbo: { x: 470 } },
      dien: ['1.5 conbo nhin phai', '3 conbo nhin ta', '3.6 conbo mat vui 1.2', '3.7 conbo nghengdau -8 0.9', '5 conbo nhin phai', '6.4 conbo nhin ta'],
    },
    羊: {
      lon: 4.9, dat: 860, vai: { conde: { x: 384 } },
      dung: (x) => { const g = el(x.sau, 'g'); g.innerHTML = `<ellipse class="dat" cx="0" cy="2" rx="86" ry="9"/>` + mien(outline([[-70, 0, 0.6], [-64, -22], [-44, -40, 0.7], [-10, -45], [30, -43, 0.7], [52, -30], [68, -10], [70, 0, 0.6]]), '#9a9388') + mien(outline([[-44, -40, 0.7], [-10, -45], [30, -43, 0.7], [22, -36], [-14, -36], [-40, -32]]), '#b5aea2'); return (ta, the, { hien }) => { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(676 860) scale(3.8 ${f(262 * hien) / 100})`) } },
      sua: (the, ta) => { const p = the.conde, u = kep((ta - 2) / 0.62), l = S(kep((ta - 1.62) / 0.4) * PI), r = ta - 2.62; p.dx += 57 * u; p.dy += -23 * u - S(u * PI) * 15; p.q += 0.13 * l + (r > 0 ? 0.13 * Math.exp(-r * 8) * C(r * 18) : 0); p.rot += 12 * S(u * PI * 2) * (u < 1 ? 1 : 0); p.dat = ta > 2 ? 0 : 1 },
      dien: ['1.2 conde nhin phai', '2.9 conde nhin ta', '3.2 conde mat vui 1.2', '3.3 conde nhun', '4.8 conde nhin trai', '5.7 conde nhin ta', '6 conde nghengdau 12 0.8'],
    },
    马: {
      lon: 5.3, dat: 836, vai: { conngua: { x: 452 } },
      dung: (x) => { const v = vachDat(x.sau, 890, (t) => 620 * (kep(t - 3.4, 0, 3.2) - 0.1)); return (ta, the, { hien }) => v(ta, hien * khoang(ta, 3.3, 6.9, 0.3)) },
      sua: (the, ta, vai) => { // chồm hai vó trước, rồi phi tại chỗ
        const dung = nay((ta - 1.45) / 0.45) * (1 - muot((ta - 2.5) / 0.35)), k = khoang(ta, 3.4, 6.7, 0.35), da = khoang(ta, 1.4, 2.7), a = ta * 15, r = ta - 2.85, p = the.conngua
        cuDong(vai.conngua, { chan: { pha: k > 0 ? a : ta * 13, A: 13 * k + 5 * da, L: 11 * k + 6 * da } }); quayQuanh(p, 24 * dung, 38, 0); if (r > 0) p.q += 0.07 * Math.exp(-r * 8) * S(r * 20); p.dy -= Math.abs(S(a / 2)) * 7 * k; p.rot += S(a / 2 + 0.6) * 3 * k; p.dat = 1 - 0.5 * dung
      },
      dien: ['1.5 conngua mat tron 0.9', '3.3 conngua nhin trai', '4.4 conngua nhin ta', '4.6 conngua mat vui 1.2'],
    },
  })

  /* ================= Mẻ 2: thú rừng, rắn, rồng ================= */
  /** Thân dài uốn theo đường: P(u) là đường giữa, W(u) là nửa bề dày, u từ đuôi (0) tới đầu (1). Trả về các điểm viền. lech: [a, b] chỉ lấy dải từ a tới b của bề ngang (-1 là mép này, 1 là mép kia). dau: 1 là đầu tròn. */
  const thanDai = (P, W, { u0 = 0, u1 = 1, n = 26, lech = [-1, 1], dau = 0 } = {}) => {
    const A = [], B = []; let x, y, dx, dy, w
    for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, a = P(Math.max(0, u - 0.004)), b = P(Math.min(1, u + 0.004)), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; [x, y] = P(u); dx = (b[0] - a[0]) / d; dy = (b[1] - a[1]) / d; w = W(u); A.push([x - dy * w * lech[0], y + dx * w * lech[0]]); B.unshift([x - dy * w * lech[1], y + dx * w * lech[1]]) }
    return [...A, ...(dau ? [0.9, 0, -0.9].map((k) => [x + (dx * C(k) + dy * S(k)) * w, y + (dy * C(k) - dx * S(k)) * w]) : []), ...B]
  }
  /** Con vật thân dài: duong(t) trả về { P, W }, món nào khai duong: (q) => [[điểm…]] và mau thì vẽ theo thân. Gọi uonMinh(vai, t) trong sua(). */
  const conDai = (ten, duong, rong, cao, mat, mon, them) => { const q = duong(0), v = vat(ten, rong, cao, outline(thanDai(q.P, q.W, { dau: 1 })), mat, () => mon().map((o) => (o.duong ? { ...o, ve: o.duong(q).map((p) => mien(outline(p), o.mau)).join('') } : o)), { ...them, mau: { mau: them.mau } }); v.than.duong = duong; return v }
  const uonMinh = ({ m }, t) => { const q = m.d.than.duong(t); m.than.setAttribute('d', (m.D = outline(thanDai(q.P, q.W, { dau: 1 })))); for (const o of m.mon) o.duong?.(q).forEach((p, i) => o.g.children[i].setAttribute('d', outline(p))) }
  /** Giờ uốn mình: tăng tốc êm lúc đầu, đứng lại êm lúc cuối màn. */
  const tich = (t) => { const a = kep(t - 0.8, 0, 6); return a < 0.6 ? (a * a) / 1.2 : a > 5.4 ? 5.4 - (6 - a) ** 2 / 1.2 : a - 0.3 }
  /** Đường mình rắn: bò sát đất rồi ngóc cổ lên. */
  const minhRan = (t) => ({
    P: (u) => { const x = 66 - 98 * Math.min(1, u / 0.7), y = -18 + 11 * S(u * 15 + t) * doc(u, 0.74, 0.5) * (0.6 + 0.4 * doc(u, 0, 0.2)) + 5 * doc(u, 0.5, 0.72); if (u <= 0.7) return [x, y]; const v = (u - 0.7) / 0.3; return [-32 - 17 * S(v * 2.7), -13 - 66 * v ** 1.15] },
    W: (u) => 1.2 + 8.3 * doc(u, -0.02, 0.4) - 1 * doc(u, 0.66, 0.8) + 10.5 * doc(u, 0.86, 0.96) - 2 * doc(u, 0.97, 1),
  })
  /** Đường mình rồng: ba khúc lượn trên không, đầu ở bên trái. */
  const minhRong = (t) => ({
    P: (u) => { const k = doc(u, 0.98, 0.62); return [62 - 98 * u + 7 * S(u * 7.4 - 0.6 + t) * k, tron(-94, -58 + 27 * S(u * 9.4 + 1.1 + t), k)] },
    W: (u) => 2 + 11 * doc(u, 0, 0.4) + 9 * doc(u, 0.84, 0.95) - 2 * doc(u, 0.97, 1),
  })
  /** Hệ trục tại điểm u trên thân: (dọc thân, ra phía lưng) => điểm. */
  const truc = (q, u) => { const a = q.P(Math.max(0, u - 0.03)), b = q.P(u + 0.03), [x, y] = q.P(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, X = (b[0] - a[0]) / l, Y = (b[1] - a[1]) / l; return (k, h, mem) => [x + X * k - Y * h, y + Y * k + X * h, mem] }
  /** Vòi voi: k từ 0 (thõng xuống) tới 1 (vểnh lên), l: đung đưa. */
  const voiVoi = (k, l) => { const x0 = (x) => doc(-x, 43, 50); return [{ p: [-63, -18], g: 46 * k + l, w: (x, y) => x0(x) * doc(y, -26, -12) }, { p: [-60, -36], g: 50 * k + l, w: (x, y) => x0(x) * doc(y, -48, -30) }, { p: [-56, -56], g: 46 * k + l, w: (x, y) => x0(x) * doc(y, -66, -44) }] }
  /** Tay gấu: 0 là trong hũ mật, 1 là đưa lên miệng. */
  const chamMat = (t) => { let k = 0; for (const a of [1.9, 3.3, 4.9]) k = Math.max(k, khoang(t, a, a + 1.05, 0.32)); return k }
  const CAMHO = '#dd8730', NAUKHI = '#8a5a38', MAT_KHI = '#ecc9a0', NAUGAU = '#7a5236', GAUNHAT = '#d8b083', VOI = '#8397a6', VOIDAM = '#6b7f8f', CHUOT = '#98938e'
  Object.assign(NHAN_VAT, {
    contho: con('Thỏ', [[0, -84], [7, -87], [9, -106], [15, -125], [24, -128], [29, -113], [24, -90], [33, -75], [33, -59], [23, -48, 0.7], [32, -32], [36, -14], [28, 0, 0.7], [0, 0], [-28, 0, 0.7], [-36, -14], [-32, -32], [-23, -48, 0.7], [-34, -59], [-33, -75], [-24, -90], [-30, -112], [-25, -127], [-16, -125], [-10, -106], [-7, -87]],
      { y: -69, x: 14, to: 1.45 }, () => [
        { lop: 'sau', thu: 0, goc: [30, -12], ve: cham(36, -13, 11, '#efe6d6') },
        { lop: 'than', thu: 1, goc: [0, -90], ve: `<path fill="${HONG}"/>`.repeat(2), P: [[[17, -92], [15, -106], [19, -119], [24, -110], [21, -94]], [[-17, -92], [-16, -106], [-20, -118], [-25, -109], [-21, -94]]] },
        { lop: 'mat', thu: 2, goc: [0, -58], theo: 0.9, ve: mien('M-3.500-55H3.500V-49.500H-3.500Z', '#e9dfcc') + mien('M-5-62H5.500L0-56Z', M.hong) + cham(-22, -58, 5, '#f6d5d6') + cham(22, -58, 5, '#f6d5d6') },
        { lop: 'than', thu: 2, goc: [0, -10], ve: E(-16, -4, 13, 6.5, '#efe6d6') + E(16, -4, 13, 6.5, '#efe6d6') + vach('M-9-34Q-10-26-5-24M9-34Q10-26 5-24', '#d9cdb8', 2.6) }],
      { mau: M.trang, mauMat: M.muc }),
    conchuot: con('Chuột', [[0, -84], [13, -87], [18, -103], [34, -110], [48, -99], [46, -82], [32, -74], [30, -61], [19, -50, 0.6], [30, -34], [35, -14], [26, 0, 0.7], [0, 0], [-26, 0, 0.7], [-35, -14], [-30, -34], [-19, -50, 0.6], [-31, -61], [-33, -74], [-47, -82], [-49, -99], [-35, -110], [-19, -103], [-13, -87]],
      { y: -70, x: 12.5, to: 1.45 }, () => [
        { lop: 'sau', thu: 0, goc: [26, -8], ve: netDay('', '#d9929a', 5.4), song: (g, t) => { const a = S(t * 2.1) * 6, b = S(t * 2.1 - 1) * 7; g.firstChild.setAttribute('d', `M24-6C44 2 60-8 ${f(58 + a * 0.4)}-26C${f(56 + a)}-40 ${f(70 + b)}-44 ${f(72 + b)}-58`) } },
        { lop: 'mat', thu: 1, goc: [0, -90], theo: 0.3, duoiMat: 1, ve: cham(33.5, -93, 9.5, HONG) + cham(-34, -93, 9.5, HONG) },
        { lop: 'than', thu: 2, goc: [0, -20], ve: E(0, -20, 20, 18, '#c9c4bd') },
        { lop: 'mat', thu: 2, goc: [0, -58], theo: 1, ve: mien('M-3.500-54H3.500V-47H-3.500Z', M.trang) + E(0, -58, 10.5, 7, '#c9c4bd') + cham(0, -62.5, 4.4, M.hong) + vach('M14-59L31-63M14-55L31-53M-14-59L-31-63M-14-55L-31-53', '#5f5a57', 2) },
        { lop: 'truoc', thu: 3, goc: [0, -26], ve: '<path fill="#f0c43c"/>' + cham(-13, -20, 3.4, '#d99a1e') + cham(-1, -27, 4.2, '#d99a1e') + cham(13, -21, 3.6, '#d99a1e') + netDay('M-28-36Q-32-22-20-18M28-36Q32-22 20-18', CHUOT, 9), song: (g, t) => { const n = [2, 2.9, 3.8, 4.7].filter((a) => t > a).length, x = [25, 17, 7, -4, -15][n], y = (X) => f(-24 - (X + 26) * 0.36); g.children[0].setAttribute('d', `M-26-10V-24L${x} ${y(x)}${n ? `Q${x - 9} ${f((y(x) * 2 - 10) / 3 - 3)} ${x} ${f((y(x) - 10) / 2)}Q${x - 8}-14 ${x}-10Z` : 'V-10Z'}`); [-13, -1, 13].forEach((X, i) => (g.children[i + 1].style.display = X + 5 < x ? '' : 'none')) }, dong: (t) => { const k = khoang(t, 1.5, 5.4); return `translate(0 ${f(-12 * k + S(t * 20) * k)})` } }],
      { mau: CHUOT }),
    conkhi: con('Khỉ', [[0, -117], [17, -112], [26, -100], [36, -101], [41, -90], [36, -80], [26, -79], [18, -67, 0.6], [30, -64], [46, -80], [46, -108], [41, -136], [36, -146], [42, -154], [51, -151], [54, -138], [58, -106], [57, -74], [42, -50], [28, -38], [28, -22], [33, -8], [28, 1], [15, 0], [10, -9], [0, -12], [-10, -9], [-15, 0], [-28, 1], [-33, -8], [-28, -22], [-29, -38], [-25, -54], [-18, -67, 0.6], [-26, -79], [-36, -80], [-41, -90], [-36, -101], [-26, -100], [-17, -112]],
      { y: -92, x: 11, to: 1.35 }, () => [
        { lop: 'sau', thu: 0, goc: [16, -14], ve: netDay('', NAUKHI, 7), song: (g, t) => { const a = S(t * 2.3) * 8; g.firstChild.setAttribute('d', `M14-16C40-6 ${f(60 + a * 0.5)}-10 ${f(58 + a)}-28C${f(56 + a)}-40 ${f(42 + a)}-38 ${f(44 + a)}-28`) } },
        { lop: 'mat', thu: 1, goc: [0, -86], theo: 0.45, duoiMat: 1, ve: mien(outline([[0, -103, 0.6], [12, -108], [22, -98], [19, -86], [20, -76], [8, -69], [-8, -69], [-20, -76], [-19, -86], [-22, -98], [-12, -108]]), MAT_KHI) + cham(33, -90, 5.4, MAT_KHI) + cham(-33, -90, 5.4, MAT_KHI) },
        { lop: 'mat', thu: 1, goc: [0, -78], theo: 0.9, ve: cham(-3, -80, 1.9, '#7a4a2a') + cham(3, -80, 1.9, '#7a4a2a') },
        { lop: 'than', thu: 2, goc: [0, -36], ve: E(0, -34, 16, 18, MAT_KHI) },
        { lop: 'truoc', thu: 2, goc: [-22, -54], ve: mien('M-50-70C-62-78-66-94-58-106L-54-105C-55-92-48-82-38-76C-40-70-45-68-50-70Z', '#f0c43c') + vach('M-57-106L-55-110', '#7a4a2a', 4) + netDay('M-23-54C-38-46-50-54-47-70', NAUKHI, 10), dong: (t) => `translate(-22 -54) rotate(${f(S(t * 5) * 9 * khoang(t, 3.4, 5.4))}) translate(22 54)` }],
      { mau: NAUKHI, mauMat: M.muc }),
    conho: con('Hổ', [[-20, -106], [-6, -105], [0, -114], [10, -113], [14, -103], [10, -93], [14, -78], [13, -66], [27, -68], [45, -64], [54, -50], [54, -32], ...chanThu(-18, [[41, 54], [24, 37], [-3, 12], [-23, -8]]), [-32, -26], [-38, -42], [-50, -55], [-54, -74], [-50, -93], [-54, -103], [-50, -113], [-40, -114], [-34, -105]],
      { giua: -20, x: 14, y: -80, to: 1.45 }, () => [
        { lop: 'sau', thu: 0, goc: [50, -52], ve: netDay('', CAMHO, 11) + `<path fill="none" stroke="${M.muc}" stroke-width="11.200" stroke-dasharray="6 11" stroke-dashoffset="-12"/>`, song: (g, t) => { const a = S(t * 1.9) * 7, d = `M46-54C62-50 70-60 ${f(68 + a * 0.4)}-74C${f(66 + a)}-84 ${f(72 + a)}-92 ${f(76 + a)}-96`; for (const e of g.children) e.setAttribute('d', d) } },
        { lop: 'ao', thu: 1, goc: [30, -60], ve: mien('M16-72L27-72L22-46ZM32-72L43-72L38-44ZM60-58V-46L42-47ZM60-38V-28L45-33Z', M.muc) + mien('M-30-6H60V4H-30Z', M.trang) },
        { lop: 'mat', thu: 1, goc: [-20, -90], theo: 0.45, duoiMat: 1, ve: cham(5, -105, 4.6, HONG) + cham(-45, -105, 4.6, HONG) + vach('M-29-101H-11M-27-95H-13M-29-89H-11M-20-101V-89', M.muc, 3.4) + mien('M-55-84L-40-81L-55-77ZM-54-71L-41-71L-52-64ZM15-84L0-81L15-77ZM14.500-71L1-71L13-64Z', M.muc) },
        { lop: 'mat', thu: 2, goc: [-20, -64], theo: 0.95, ve: E(-20, -62.5, 17, 11.5, M.trang) + mien('M-26-71H-14L-20-63.500Z', '#c9606e') + vach('M-20-64V-58', M.muc, 2.2) }],
      { mau: CAMHO, hong: -18, chan: [[48, 0], [31, PI], [5, PI], [-15, 0]] }),
    congau: con('Gấu', [[0, -112], [14, -110], [19, -121], [32, -121], [38, -108], [32, -97], [37, -82], [32, -66], [26, -58, 0.7], [43, -44], [50, -22], [44, -4], [30, 0], [0, -1], [-30, 0], [-44, -4], [-50, -22], [-43, -44], [-26, -58, 0.7], [-33, -66], [-37, -82], [-33, -97], [-38, -108], [-33, -121], [-20, -121], [-14, -110]],
      { y: -89, x: 14, to: 1.45 }, () => [
        { lop: 'mat', thu: 0, goc: [0, -100], theo: 0.3, duoiMat: 1, ve: cham(27, -110, 5.4, GAUNHAT) + cham(-27, -110, 5.4, GAUNHAT) },
        { lop: 'mat', thu: 1, goc: [0, -76], theo: 0.95, ve: E(0, -75, 16, 11.5, GAUNHAT) + E(0, -80, 6, 4.4, M.muc) },
        { lop: 'than', thu: 1, goc: [0, -10], ve: E(-33, -8, 13, 9.5, GAUNHAT) + E(33, -8, 13, 9.5, GAUNHAT) },
        { lop: 'truoc', thu: 2, goc: [0, -16], ve: mien(outline([[-17, -43, 0.4], [17, -43, 0.4], [24, -26], [18, -7, 0.7], [-18, -7, 0.7], [-24, -26]]), '#b4623a') + mien('M-20-46H20V-39C17-39 17-31 12-31C7-31 8-39 3-39C-2-39-1-24-7-24C-13-24-12-39-20-39Z', '#eab038') + netDay('M-37-48C-44-32-36-22-25-24', '#694427', 14) },
        { lop: 'truoc', thu: 3, goc: [36, -48], ve: netDay('', '#694427', 14) + cham(0, 0, 6, '#eab038'), song: (g, t) => { const k = chamMat(t), x = tron(12, 8, k), y = tron(-47, -68, k); g.children[0].setAttribute('d', `M37-48Q${f(tron(40, 46, k))} ${f(tron(-34, -56, k))} ${f(x)} ${f(y)}`); g.children[1].setAttribute('cx', f(x - 5)); g.children[1].setAttribute('cy', f(y + 1)); g.children[1].setAttribute('r', f(6.4 * khoang(t, 1.7, 6.2, 0.2))) } }],
      { mau: NAUGAU }),
    convoi: con('Voi', [[-30, -100], [-10, -95], [6, -88], [30, -91], [49, -81], [59, -60], [58, -38], ...chanThu(-20, [[40, 58], [19, 37], [-5, 14], [-25, -8]]), [-30, -32], [-41, -43, 0.6], [-50, -38], [-54, -22], [-60, -8], [-73, -4], [-78, -13], [-70, -22], [-67, -42], [-63, -62], [-59, -82], [-47, -96]],
      { giua: -38, x: 12.5, y: -74, to: 1.35 }, () => [
        { lop: 'sau', thu: 0, goc: [57, -62], lac: 1.2, ve2: (t) => S(t * 2.7) * 9, ve: vach('M56-64C66-58 67-46 65-36', VOIDAM, 4.6) + cham(65, -33, 4.6, VOIDAM) },
        { lop: 'mat', thu: 1, goc: [-14, -84], theo: 0.3, lac: 0.6, ve2: (t) => S(t * 1.6) * 3, ve: mien('M-20-94C-2-108 24-92 23-66C22-46 4-38-8-50C-18-60-24-80-20-94Z', VOIDAM) + mien('M-12-88C0-95 14-84 14-66C13-54 3-50-4-58C-11-66-16-78-12-88Z', '#e3a9ac') },
        { lop: 'than', thu: 2, goc: [0, -4], ve: [-25, -5, 19, 40].map((x) => mien(`M${x + 1.5}-1Q${x + 1.5}-7 ${x + 6}-7Q${x + 9.5}-7 ${x + 9.5}-1Z`, '#dfe4e4')).join('') },
        { lop: 'mat', thu: 2, goc: [-40, -52], theo: 0.6, ve: mien('M-46-56C-44-46-38-41-30-42C-34-46-36-51-36-57Z', M.trang) }],
      { mau: VOI, hong: -20, chan: [[49, 0], [28, PI], [4, PI], [-17, 0]] }),
    conran: conDai('Rắn', minhRan, 124, 100, { giua: -40, y: -83, x: 10, to: 1.35 }, () => [
      { lop: 'mat', thu: 1, goc: [-40, -72], theo: 1, ve: vach('M-40-72V-60M-40-60L-44.500-53M-40-60L-35.500-53', M.son, 3.2), dong: (t) => { const k = 0.55 + 0.6 * Math.max(khoang(t, 1.4, 2.1, 0.08), khoang(t, 3.5, 4.2, 0.08), khoang(t, 5.7, 6.4, 0.08)); return `translate(-40 -72) scale(1 ${f(k * 100) / 100}) rotate(${f(k > 0.6 ? S(t * 34) * 9 : 0)}) translate(40 72)` } },
      { lop: 'than', thu: 0, goc: [10, -18], mau: '#5a7c33', duong: (q) => [0.14, 0.24, 0.34, 0.44, 0.54, 0.64, 0.74, 0.83].map((u) => thanDai(q.P, q.W, { u0: u - 0.017, u1: u + 0.017, n: 2, lech: [-1.02, 1.02] })) },
    ], { mau: '#8bab4b' }),
    conrong: conDai('Rồng', minhRong, 150, 118, { giua: -36, y: -99, x: 12.5, to: 1.35 }, () => [
      { lop: 'sau', thu: 1, goc: [10, -60], mau: M.son, duong: (q) => { const d = truc(q, 0.02); return [[d(3, 3), d(-12, 11, 0.3), d(-10, 4, 0.4), d(-24, 0, 0.3), d(-10, -4, 0.4), d(-12, -11, 0.3), d(3, -3)], ...[0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.79].map((u) => { const c = truc(q, u), w = q.W(u); return [c(-7, w - 2), c(-6, w + 9, 0.3), c(7, w - 2)] })] } },
      { lop: 'than', thu: 0, goc: [10, -50], mau: '#e6b75e', duong: (q) => [thanDai(q.P, q.W, { u0: 0.05, u1: 0.86, n: 24, lech: [-0.95, -0.3] })] },
      { lop: 'than', thu: 2, goc: [0, -50], mau: '#2f6b63', duong: (q) => [0.34, 0.66].map((u) => { const [x, y] = q.P(u), w = q.W(u); return [[x + 6, y + w - 7], [x + 5, y + w + 5], [x + 9, y + w + 13, 0.4], [x + 1, y + w + 10, 0.6], [x - 3, y + w + 15, 0.4], [x - 5, y + w + 9, 0.6], [x - 12, y + w + 11, 0.4], [x - 6, y + w + 2], [x - 7, y + w - 7]] }) },
      { lop: 'sau', thu: 2, goc: [-34, -92], lac: 0.7, ve: mien(outline([[-36, -124, 0.6], [-20, -122], [-8, -128, 0.3], [-8, -114, 0.7], [4, -112, 0.3], [-4, -100, 0.7], [8, -92, 0.3], [-4, -84, 0.7], [2, -72, 0.3], [-14, -72], [-36, -70], [-58, -72], [-74, -70, 0.3], [-66, -84, 0.7], [-78, -92, 0.3], [-66, -101, 0.7], [-74, -114, 0.3], [-62, -114, 0.7], [-62, -128, 0.3], [-50, -121]]), M.son) },
      { lop: 'mat', thu: 1, goc: [-36, -112], theo: 0.3, duoiMat: 1, ve: vach('M-24-112C-20-124-12-128-8-138M-18-122C-10-124-6-122-2-126M-48-112C-52-124-60-128-64-138M-54-122C-62-124-66-122-70-126', '#d9b86a', 5) },
      { lop: 'mat', thu: 2, goc: [-36, -82], theo: 0.9, lac: 0.5, ve: vach('', '#e6b75e', 3.4) + mien(outline([[-36, -93], [-22, -91], [-16, -81], [-24, -72], [-36, -70], [-48, -72], [-56, -81], [-50, -91]]), '#7dbcae') + E(-42, -83, 2.8, 3.8, '#24564f') + E(-30, -83, 2.8, 3.8, '#24564f'), song: (g, t) => { const a = S(t * 2.4) * 5; g.firstChild.setAttribute('d', `M-20-80C-8-78-4-66 ${f(4 + a)}-${f(62 - a)}M-52-80C-64-78-68-66-${f(76 + a)}-${f(62 + a)}`) } },
    ], { mau: M.ngoc }),
  })

  Object.assign(CANH, {
    兔: {
      lon: 5.2, dat: 860, vai: { contho: { x: 500 } },
      sua: (the, ta, vai) => { // ba cú nhảy, tai xoè ra lúc bật và chụm lại lúc chạm đất
        const p = the.contho, N = [[1.45, 0, -26], [2.2, -26, 26], [2.95, 26, 0], [5.4, 0, 0]], d = 0.5; let e = 0, dx = 0
        for (const [t, a, b] of N) {
          const u = ta - t, r = u - d; if (u > 0) dx = b
          if (u > 0 && u < d) { const k = u / d; dx = tron(a, b, k); p.dy -= S(k * PI) * 25; p.rot += Math.sign(b - a) * 7 * S(k * PI); p.q -= 0.06 * S(k * PI); p.bong = S(k * PI) }
          if (u > -0.22 && u <= 0) p.q += 0.14 * S(((u + 0.22) / 0.22) * PI * 0.5); if (r > 0 && r < 0.7) p.q += 0.13 * Math.exp(-r * 8) * C(r * 17)
          if (u > 0) e += u < d ? 30 * S(kep(u / d) * PI * 0.8) : 17 * Math.exp(-r * 5) * C(r * 14)
        }
        e = kep(e, -14, 34); p.dx += dx; cuDong(vai.contho, { them: [{ p: [13, -88], g: e, w: (x, y) => (x > 4 ? doc(-y, 86, 112) : 0) }, { p: [-13, -88], g: -e, w: (x, y) => (x < -4 ? doc(-y, 86, 112) : 0) }] })
      },
      dien: ['3.7 contho nhin ta', '3.9 contho mat vui 1.1', '5.2 contho nhin len', '6.1 contho nhin ta', '6.3 contho nghengdau 10 0.7'],
    },
    鼠: {
      lon: 5.8, dat: 846, vai: { conchuot: { x: 434 } },
      dien: ['1.4 conchuot nhin xuong', '2.4 conchuot mat vui 2.6', '2.6 conchuot nhin ta', '5.4 conchuot mat tron 0.9', '5.45 conchuot nhin trai', '6 conchuot nhin phai', '6.6 conchuot nhin ta', '6.8 conchuot mat vui 0.7'],
    },
    猴: {
      lon: 5.1, dat: 900, vai: { conkhi: { x: 440 } },
      dung: (x) => {
        const g = el(x.sau, 'g'), la = (X, Y, r, z) => `<g transform="translate(${X} ${Y}) rotate(${r}) scale(${z})">${mien('M0 0C10-30 50-40 90-20C70 10 30 22 0 0Z', M.luc) + vach('M8-3Q40-18 74-17', '#46703a', 4)}</g>`
        g.innerHTML = mien('M1024 40C860 74 640 78 330 104C316 106 316 126 332 126C560 128 840 142 1024 150Z', M.nau) + la(440, 104, -140, 0.9) + la(400, 116, 150, 0.8) + la(840, 74, -60, 1.1) + la(900, 130, 40, 1); return (ta, the, { hien }) => { g.setAttribute('transform', `translate(${f((1 - hien) * 760)} 0)`); g.style.display = hien > 0.01 ? '' : 'none' }
      },
      sua: (the, ta) => { const k = muot((ta - 1.2) / 0.9) * muot((7.2 - ta) / 0.9); quayQuanh(the.conkhi, S((ta - 1.2) * 3.1) * 15 * k, 45, -149); the.conkhi.dat = 0 },
      dien: ['1.6 conkhi nhin trai', '2.8 conkhi nhin ta', '3.2 conkhi mat vui 1.6', '5.4 conkhi nhin phai', '6.4 conkhi nhin ta'],
    },
    虎: {
      lon: 5.7, dat: 840, vai: { conho: { x: 444 } },
      sua: (the, ta, vai) => { // rình: hạ thấp người, bước chậm, lắc hông, rồi vồ
        const p = the.conho, rinh = khoang(ta, 1.3, 3.75), di = khoang(ta, 1.5, 2.9, 0.25), lac = khoang(ta, 3, 3.6, 0.15), u = kep((ta - 3.75) / 0.55), r = ta - 4.3
        cuDong(vai.conho, { chan: { pha: ta * 6.5, A: 9 * di + 13 * S(u * PI), L: 7 * di } }); p.q += 0.13 * rinh; p.dx += 12 * muot((ta - 1.5) / 1.6) - 24 * u + 12 * muot((ta - 5.8) / 0.8); p.rot += S(ta * 26) * 1.5 * lac - (u < 1 ? 9 * S(u * PI * 2) : 0); p.dy -= S(u * PI) * 27; if (u > 0 && u < 1) p.bong = S(u * PI); if (r > 0) p.q += 0.13 * Math.exp(-r * 7) * C(r * 17)
      },
      dien: ['1.4 conho nhin trai', '4.3 conho nhin ta', '4.4 conho mat tron 0.9', '5.5 conho mat vui 1', '6.6 conho nghengdau 8 0.7'],
    },
    熊: {
      lon: 6.2, dat: 850, vai: { congau: { x: 512 } },
      dien: ['1.5 congau nhin xuong', '2.1 congau nhin ta', '2.2 congau mat vui 0.9', '3 congau nhin xuong', '3.5 congau nhin ta', '3.6 congau mat vui 0.9', '4.5 congau nhin phai', '5.1 congau nhin ta', '5.2 congau mat vui 1.1', '6.5 congau nghieng 5 0.7'],
    },
    象: {
      lon: 5.3, dat: 826, vai: { convoi: { x: 590 } },
      sua: (the, ta, vai) => { const k = nay((ta - 2.2) / 0.55) * (1 - muot((ta - 5.2) / 0.6)), l = S(ta * 2.2) * 7 * (1 - k); the.convoi.B = voiVoi(k, l); cuDong(vai.convoi, { them: the.convoi.B }); the.convoi.rot += -3 * S(kep((ta - 1.7) / 0.5) * PI) + 4 * k },
      dung: (x) => { // vòi phun nước thành vòng cung rơi lên lưng
        const h = Array.from({ length: 14 }, (_, i) => el(x.truoc, 'circle', { fill: i % 3 ? M.lam : '#a9cfe0' })), chu = 0.95
        return (ta, the) => { const [X, Y] = x.vai.convoi.m.raSan(the.convoi, bien([[-77, -8]], the.convoi.B)[0]); h.forEach((e, i) => { const t0 = 2.75 + (i / 14) * chu, n = Math.floor((ta - t0) / chu), u = ta - t0 - n * chu, ok = ta > t0 && t0 + n * chu < 5; e.setAttribute('cx', f(X + u * (330 + ((i * 37) % 90)))); e.setAttribute('cy', f(Y - u * (560 + ((i * 53) % 120)) + 800 * u * u)); e.setAttribute('r', ok ? f((13 + ((i * 5) % 9)) * kep((chu - u) / 0.15) * kep(u / 0.06)) : 0) }) }
      },
      dien: ['1.6 convoi nhin xuong', '2.3 convoi nhin ta', '2.9 convoi mat vui 2.2', '5.8 convoi nhin trai', '6.7 convoi nhin ta'],
    },
    蛇: {
      lon: 6.7, dat: 756, vai: { conran: { x: 510 } },
      sua: (the, ta, vai) => { const a = 6 * tich(ta); uonMinh(vai.conran, a); the.conran.dx += -5 * S(a * 0.5) },
      dien: ['1.3 conran nhin trai', '2.4 conran nhin ta', '3.4 conran nhin phai', '4.4 conran nhin ta', '4.6 conran mat vui 0.9', '6.4 conran nghengdau 10 0.7'],
    },
    龙: {
      lon: 5.3, dat: 870, D: 8.4, vai: { conrong: { x: 530 } },
      dung: (x) => { const M0 = 'M-70 0C-92-2-92-34-64-34C-58-62-14-66-2-44C16-60 46-48 44-26C70-28 76 0 52 0Z', m = [[210, 210, 1], [820, 760, 1.25], [200, 800, 0.9]].map(([X, Y, z]) => [el(x.sau, 'path', { d: M0, fill: M.trang }), X, Y, z]); return (ta, the, { hien }) => m.forEach(([e, X, Y, z], i) => e.setAttribute('transform', `translate(${f(X + S(ta * 0.8 + i * 2) * 26)} ${Y}) scale(${f(z * hien * 100) / 100})`)) },
      sua: (the, ta, vai) => { const p = the.conrong, a = 2.6 * tich(ta); uonMinh(vai.conrong, a); p.dy += -5 * S(a * 0.7); p.dx += -4 * S(a * 0.5); p.dat = 0 },
      dien: ['1.4 conrong nhin trai', '2.4 conrong nhin ta', '3 conrong mat vui 1.1', '4.8 conrong nhin phai', '5.8 conrong nhin ta', '6.2 conrong nghengdau -9 0.8'],
    },
  })

  /* ================= Mẻ 3: cá, chim, sâu, sò và những phần của con vật ================= */
  const TRAU = '#62646b', TRAUDAM = '#4a4c53', MAI = '#8a6238', CASON = '#e07b3c', XANHCHIM = '#4f8fbf', VOSO = '#e8928a'
  const sungTrau = 'M-37-84C-56-82-72-92-72-108C-72-117-67-122-62-125C-63-108-52-100-34-98ZM-11-84C8-82 24-92 24-108C24-117 19-122 14-125C15-108 4-100-14-98Z'
  const maiRua = outline([[-29, -44, 0.6], [-20, -66], [2, -82], [26, -80], [48, -62], [59, -34], [60, -21, 0.6], [16, -15], [-28, -20, 0.6]])
  /** Quạt sò: các múi tròn dọc mép trên. */
  const quatSo = [[20, -9, 0.5], [16, 0, 0.7], [-16, 0, 0.7], [-20, -9, 0.5], ...Array.from({ length: 15 }, (_, i) => { const a = ((-168 + i * (156 / 14)) * PI) / 180, R = i % 2 ? 77 : 70; return [C(a) * R, -10 + S(a) * R, i % 2 ? 1 : 0.4] })]
  /** Cục lông: vòng lông tua tủa, ngọn nào cũng rẽ về một phía, chỏm trên dài hơn. */
  const capLong = Array.from({ length: 40 }, (_, i) => { const n = i >> 1, ngon = i % 2, a = ((n + (ngon ? 0.95 : 0)) / 20) * 2 * PI, c = Math.max(0, C(a - 0.2)) ** 8, R = (ngon ? 55 + ((n * 3) % 4) * 1.4 : 46.5) + c * (ngon ? 19 : 8); return [S(a) * R * 1.04, Math.min(0, -48 - C(a) * R * 0.92), ngon ? 0.35 : 0.8] })
  const khepSo = (t) => 1 - 0.4 * (nay((t - 1.7) / 0.5) * (1 - muot((t - 5.3) / 0.4)))
  const minhSau = (t) => ({
    P: (u) => { const c = 0.5 + 0.5 * S(t), k = doc(u, 1, 0.86); return [58 - (96 - 12 * c) * u - 6 * c, -13 - (7 + 25 * c) * S(kep(u / 0.84) * PI) ** 2 * k - 21 * doc(u, 0.76, 1)] },
    W: (u) => (6 + 7 * doc(u, 0, 0.2) + 6 * doc(u, 0.78, 0.95) - 2 * doc(u, 0.97, 1)) * (u < 0.86 ? 0.88 + 0.12 * Math.abs(S(u * PI * 7)) : 1),
  })
  Object.assign(NHAN_VAT, {
    conca: con('Cá', [[-54, -50], [-44, -68], [-22, -80], [4, -78], [24, -64], [34, -55], [48, -74], [66, -86, 0.5], [66, -66], [60, -50], [67, -34], [68, -14, 0.5], [48, -26], [34, -43], [24, -34], [2, -20], [-24, -19], [-45, -31]],
      { giua: -30, x: 12.5, y: -53, to: 1.45 }, () => [
        { lop: 'sau', thu: 1, goc: [-6, -74], lac: 0.6, ve: mien('M-24-74C-20-94 2-102 20-98C14-90 18-78 24-66Z', '#b9552a') + mien('M-6-24C-4-12 6-4 16-4C14-12 16-20 20-28Z', '#b9552a') },
        { lop: 'ao', thu: 0, goc: [0, -46], ve: mien('M-4-90C6-74 6-32-4-10H9C18-32 18-74 9-90Z', M.trang) + mien('M-60-34C-40-22-14-20-2-24V-6H-60Z', '#f3b489') },
        { lop: 'than', thu: 2, goc: [-8, -44], ve: mien('M-10-48C2-50 12-42 12-32C4-28-8-32-12-40Z', '#b9552a'), dong: (t) => `translate(-10 -46) rotate(${f(S(t * 6) * 16)}) translate(10 46)` }],
      { mau: CASON, khop: [28, -50] }),
    conchim: con('Chim', [[-32, -84], [-16, -93], [2, -86], [11, -70], [24, -56], [44, -48], [66, -47, 0.5], [64, -35, 0.5], [44, -27], [26, -12], [4, -4], [-18, -7], [-35, -22], [-42, -44], [-42, -68]],
      { giua: -19, x: 12, y: -68, to: 1.4 }, () => [
        { lop: 'sau', thu: 0, goc: [0, -6], ve: vach('M-10-8V0M4-7V0', M.cam, 4.6) },
        { lop: 'ao', thu: 0, goc: [-14, -20], ve: E(-18, -16, 25, 27, M.trang) },
        { lop: 'sau', thu: 1, goc: [-30, -46], ve: mien('M-24-56C-44-66-72-54-84-26C-64-18-38-22-26-36Z', '#33698f'), dong: (t) => { const k = bayChim(t); return `translate(-28 -48) rotate(${f(k * (52 + 44 * S(t * 17)))}) scale(${f(k * 100) / 100}) translate(28 48)` } },
        { lop: 'mat', thu: 1, goc: [-19, -58], theo: 1, ve: mien('M-28-60Q-19-66-10-60Q-13-52-19-48Q-25-52-28-60Z', M.nghe) },
        { lop: 'truoc', thu: 1, goc: [8, -46], ve: mien('M2-54C20-64 46-50 56-24C40-14 16-18 4-34Z', '#33698f'), dong: (t) => { const k = bayChim(t); return `translate(8 -48) rotate(${f(-k * (52 + 44 * S(t * 17)))}) scale(${f((1 + 0.3 * k) * 100) / 100}) translate(-8 48)` } }],
      { mau: XANHCHIM }),
    consau: conDai('Con sâu', minhSau, 118, 56, { giua: -37, y: -38, x: 9, to: 1.25 }, () => [
      { lop: 'sau', thu: 1, goc: [10, -8], mau: M.cam, duong: (q) => [0.12, 0.25, 0.38, 0.51, 0.64, 0.76].map((u) => { const [x, y] = q.P(u), w = q.W(u); return [[x + 4, y + w - 5], [x + 3, y + w + 4], [x - 3, y + w + 4], [x - 4, y + w - 5]] }) },
      { lop: 'sau', thu: 2, goc: [-37, -52], lac: 1.6, ve: vach('M-32-52C-31-62-26-66-21-68M-42-52C-43-62-48-66-53-68', '#5f7f2c', 3.4) + cham(-20, -69, 4.4, M.son) + cham(-54, -69, 4.4, M.son) },
      { lop: 'than', thu: 0, goc: [10, -14], mau: '#7c9f38', duong: (q) => [1, 2, 3, 4, 5].map((i) => thanDai(q.P, q.W, { u0: i / 7 - 0.022, u1: i / 7 + 0.022, n: 2, lech: [-1.02, 1.02] })) },
    ], { mau: '#a5c552', mauMat: M.muc }),
    conso: con('Vỏ sò', quatSo, { y: -42, x: 14.5, to: 1.45 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -6], ve: mien(outline(quatSo.map(([x, y, k]) => [x * 0.98, y * 0.98, k])), '#f7dcd3') + mien(outline(quatSo.map(([x, y, k]) => [x * 0.84, y * 0.86, k])), '#efbfb8') },
      { lop: 'sau', thu: 0, goc: [0, -40], ve: cham(0, 0, 14, M.trang) + cham(-4.5, -4.5, 3.6, '#e6e4ea'), dong: (t) => `translate(0 ${f(tron(-42, -61, 1 - (khepSo(t) - 0.6) / 0.4))})` },
      { lop: 'than', thu: 1, goc: [0, -4], ve: vach([-138, -109, -90, -71, -42].map((a) => { const x = C((a * PI) / 180), y = S((a * PI) / 180), r = Math.abs(a + 90) < 5 ? 34 : 50; return `M${f(x * r)} ${f(-10 + y * r)}L${f(x * 63)} ${f(-10 + y * 63)}` }).join('') + 'M-10-14L-7-7M0-15V-7M10-14L7-7', '#c9685f', 4), dong: (t) => `scale(1 ${f(khepSo(t) * 100) / 100})` }],
      { mau: VOSO, khop: [0, 0], wDau: () => 0 }),
    numlong: con('Nhúm lông', capLong, { y: -46, x: 14, to: 1.5 }, () => [
      { lop: 'than', thu: 1, goc: [0, -50], ve: vach('M-30-62Q-28-74-18-80M-8-74Q-2-84 8-86M20-70Q28-74 32-84M-36-34Q-40-44-36-52M30-28Q38-32 40-42M-14-18Q-20-20-24-26M8-14Q16-14 22-20', '#a9774a', 4) }], { mau: '#d8b083', mauMat: M.muc }),
    dongxu: con('Đồng xu', Array.from({ length: 16 }, (_, i) => [S((i * PI) / 8) * 50, -50 - C((i * PI) / 8) * 50]), { y: -58, x: 15, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -50], ve: `<circle cx="0" cy="-50" r="41" fill="none" stroke="#b57c1f" stroke-width="4.5"/>` },
      { lop: 'than', thu: 1, goc: [0, -26], ve: mien('M-8-38L2-43H5V-19H-3V-33L-8-31Z', '#b57c1f', 'stroke="#b57c1f" stroke-width="2" stroke-linejoin="round"') }], { mau: '#e6b23a' }),
    longvu: con('Lông vũ', [[-5, 0, 0.6], [2, -1, 0.6], [3, -20], [16, -30], [27, -46, 0.5], [22, -50, 0.6], [33, -66], [35, -84, 0.5], [30, -86, 0.6], [35, -108], [28, -132], [12, -150, 0.5], [-8, -138], [-22, -116], [-27, -94], [-20, -88, 0.6], [-29, -78, 0.5], [-28, -56], [-18, -36], [-5, -24]],
      { giua: 3, y: -82, x: 13, to: 1.45 }, () => [
        { lop: 'than', thu: 0, goc: [0, -20], ve: mien('M-15-34C-22-46-24-56-22-64L20-50C18-40 10-28 3-22L-4-23C-8-27-12-30-15-34Z', M.trang) },
        { lop: 'than', thu: 1, goc: [0, -20], ve: vach('M-1-4C0-24 2-44 2.500-62M3.500-100C5-114 7-126 10-138', '#e9f0f2', 3.6) }],
      { mau: XANHCHIM }),
    contrau: con('Trâu', [[-24, -92], [-8, -89], [2, -76], [16, -74], [38, -74], [54, -62], [59, -42], [57, -24], ...chanThu(-20, [[44, 57], [27, 39], [-1, 12], [-19, -7]]), [-28, -30], [-40, -34], [-46, -46], [-44, -64], [-41, -85]],
      { giua: -24, x: 12.5, y: -70, to: 1.4 }, () => [
        { lop: 'sau', thu: 0, goc: [57, -58], ve2: (t) => S(t * 2.4) * 10, ve: vach('M54-60C66-56 66-44 64-34', TRAUDAM, 5) + mien('M64-38C70-32 69-22 63-18C58-23 58-32 64-38Z', '#33343a') },
        { lop: 'mat', thu: 1, goc: [-24, -88], theo: 0.3, duoiMat: 1, ve: mien(sungTrau, '#d8c9a4') },
        tai('M-42-78C-54-80-62-75-62-69C-56-64-47-65-42-69Z', TRAUDAM, [-42, -74]), tai('M-6-78C6-80 14-75 14-69C8-64-1-65-6-69Z', TRAUDAM, [-6, -74]),
        { lop: 'mat', thu: 1, goc: [-24, -47], theo: 0.95, ve: E(-24, -46, 18, 11.5, '#a7a5a6') + E(-31, -47, 2.8, 3.6, '#3d3e44') + E(-17, -47, 2.8, 3.6, '#3d3e44') }],
      { mau: TRAU, hong: -20, chan: [[50, 0], [33, PI], [5, PI], [-13, 0]], khop: [0, -50], wDau: (x, y) => doc(-x, -20, 6) * doc(-y, 26, 48) }),
    conrua: con('Rùa', [[-54, -67], [-40, -62], [-34, -50, 0.6], [-24, -62], [0, -79], [24, -78], [46, -62], [57, -34], [70, -20, 0.5], [56, -16], ...chanThu(-15, [[32, 50], [-22, -4]]), [-36, -21], [-54, -29], [-69, -36], [-73, -52], [-66, -63]],
      { giua: -54, x: 10, y: -50, to: 1.3 }, () => [
        { lop: 'than', thu: 0, goc: [16, -20], ve: mien(maiRua, MAI) + vach('M-28-24Q16-15 59-25', '#c99b5f', 6) + vach('M4-66L28-65L36-46L18-36L-4-46ZM4-66L-2-76M28-65L35-73M36-46L52-44M18-36V-24M-4-46L-22-46', '#6a4826', 3.4) }],
      { mau: '#7da352', hong: -15, chan: [[41, 0], [-13, PI]] }),
  })
  /** Chim đang bay tới đâu: 0 là đậu, 1 là bay hẳn. */
  function bayChim(t) { return khoang(t, 1.5, 5.6, 0.25) }

  Object.assign(DO_THEM, {
    /** duoido a b: đuôi con Chó nháy đỏ từ giây a tới giây b, vẫy cùng nhịp với đuôi thật. */
    duoido: (k, a, b) => [{ lop: 'sau', thu: 0, goc: [33, -36], ve2: (t) => S(t * 11) * 15, sang: nhapDo(+a, +b), ve: mien('M28-34C38-33 44-40 45-50C46-58 53-61 55-55C57-44 49-26 34-26Z', M.son, `stroke="${M.son}" stroke-width="1.500"`) }],
    /** vongxanh: vòng cổ xanh đè lên vòng cổ đỏ của con Chó, để màu đỏ nhường cho chỗ đang nháy. */
    vongxanh: () => [{ lop: 'than', thu: 2, goc: [-10, -30], ve: vach('M-21.500-29.500Q-7-22 6.500-34', M.cham, 6) + cham(-8, -22.500, 3.6, M.nghe, `stroke="${M.cham}" stroke-width="1.800"`) }],
    /** sungdo a b: sừng Trâu nháy đỏ. */
    sungdo: (k, a, b) => [{ lop: 'mat', thu: 1, goc: [-24, -88], theo: 0.3, duoiMat: 1, sang: nhapDo(+a, +b), ve: mien(sungTrau, M.son) }],
    /** maido a b: mai Rùa nháy đỏ. */
    maido: (k, a, b) => [{ lop: 'than', thu: 1, goc: [16, -20], sang: nhapDo(+a, +b), ve: mien(maiRua, M.son) + vach('M4-66L28-65L36-46L18-36L-4-46ZM4-66L-2-76M28-65L35-73M36-46L52-44M18-36V-24M-4-46L-22-46', '#9c2b21', 3.4) }],
  })

  const co = (x, y, z) => `<g transform="translate(${x} ${y}) scale(${z})">${mien('M-30 0C-34-20-42-32-50-40C-34-36-24-26-20-12C-20-32-14-48-4-60C-4-42-4-26-2-12C4-30 14-42 28-48C20-34 16-18 16 0Z', M.luc)}</g>`
  Object.assign(CANH, {
    鱼: {
      lon: 6.2, dat: 800, vai: { conca: { x: 478 } },
      dung: (x) => {
        const r = [[120, 250, 0], [196, 170, 1.4], [880, 220, 2.6]].map(([X, H, k]) => [el(x.sau, 'path', { fill: 'none', stroke: k === 1.4 ? '#79a566' : M.luc, 'stroke-width': 26, 'stroke-linecap': 'round' }), X, H, k]), b = Array.from({ length: 5 }, () => el(x.truoc, 'circle', { fill: 'none', stroke: M.trang, 'stroke-width': 7 }))
        return (ta, the, { hien }) => {
          r.forEach(([e, X, H, k]) => { const q = (v) => `${f(X + S(v * 4 - ta * 1.8 + k) * 20 * v)} ${f(946 - H * v * hien)}`; e.style.display = hien > 0.02 ? '' : 'none'; e.setAttribute('d', `M${q(0)}L${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => q(i / 8)).join('L')}`) })
          b.forEach((e, i) => { const T = 2.6, u = (((ta + i * 0.52) % T) + T) % T / T; e.setAttribute('cx', f(150 + S(u * 9 + i) * 14 + (i % 2) * 26)); e.setAttribute('cy', f(430 - u * 340)); e.setAttribute('r', f((13 + (i % 3) * 7) * kep(u * 5) * kep((1 - u) * 6) * kep(hien))) })
        }
      },
      sua: (the, ta, vai) => { const k = muot((ta - 0.9) / 0.5) * muot((7.6 - ta) / 0.5), nhanh = 6, a = S(ta * nhanh) * 17 * k; cuDong(vai.conca, { them: [{ p: [28, -50], f: (X, Y) => { const w = doc(X, 14, 50), g = 1 - 0.16 * Math.abs(a / 17) * w; return [28 + (X - 28) * g, Y + a * 0.55 * w * ((X - 28) / 38)] } }] }); const p = the.conca; p.dx += S(ta * 1.1) * 5 * k; p.dy += S(ta * 1.7) * 5 * k - 4; p.rot += C(ta * 1.7) * 4 * k; p.dat = 0 },
      dien: ['1.4 conca nhin trai', '2.4 conca nhin ta', '3 conca mat vui 1.1', '5 conca nhin len', '5.9 conca nhin ta', '6.3 conca mat vui 0.7'],
    },
    鸟: {
      lon: 5.1, dat: 822, vai: { conchim: { x: 530 } },
      dung: (x) => { const g = el(x.sau, 'g'); g.innerHTML = mien('M0 838C220 812 520 812 850 832C862 836 860 850 846 851C520 846 240 862 0 896Z', M.nau) + `<g transform="translate(800 830) rotate(-34)">${mien('M0 0C16-40 70-52 116-22C88 16 36 28 0 0Z', M.luc)}</g><g transform="translate(180 850) rotate(28)">${mien('M0 0C16-36 60-46 100-20C76 14 32 24 0 0Z', M.luc)}</g>`; return (ta, the, { hien }) => { g.setAttribute('transform', `translate(${f((hien - 1) * 900)} ${f(6 * Math.exp(-Math.max(0, ta - 5.75) * 5) * S(Math.max(0, ta - 5.75) * 16))})`); g.style.display = hien > 0.01 ? '' : 'none' } },
      sua: (the, ta) => { const k = muot((ta - 1.6) / 0.7) * (1 - muot((ta - 5) / 0.7)), p = the.conchim, r = ta - 5.7; p.dy -= k * 24 + k * 4 * S(ta * 17 + 1.4); p.dx += k * 7 * S((ta - 1.6) * 1.9); p.rot += k * 5 * S((ta - 1.6) * 1.9 + 1); p.q += 0.12 * S(kep((ta - 1.35) / 0.3) * PI) + (r > 0 ? 0.1 * Math.exp(-r * 8) * C(r * 17) : 0); p.dat = 0 },
      dien: ['1.2 conchim nhin len', '2 conchim nhin ta', '2.6 conchim mat vui 1.6', '4.9 conchim nhin xuong', '5.9 conchim nhin ta', '6.5 conchim nghengdau 14 0.8'],
    },
    虫: {
      lon: 5.7, dat: 694, vai: { consau: { x: 640 } },
      dung: (x) => { // chiếc lá to làm mặt đất, mỗi miếng cắn là một chỗ khuyết ở mép lá
        const g = el(x.sau, 'g'); g.innerHTML = '<g transform="translate(134 0) scale(0.86 1)">' + mien('M84 700C240 620 620 640 800 700C850 716 900 728 960 720C930 760 880 768 830 768C640 890 260 880 84 700Z', M.luc) + vach('M150 716C360 736 620 742 880 742M330 730L280 676M330 731L300 800M500 738L450 680M500 739L470 836M660 742L620 690M660 742L650 822', '#46703a', 7) + '</g>' + [[212, 692, 46], [262, 664, 46], [288, 716, 40]].map((q) => cham(...q, 'var(--giay)')).join('')
        const c = [...g.querySelectorAll('circle')]; return (ta, the, { hien }) => { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(520 740) scale(${f(hien * 100) / 100}) translate(-520 -740)`); c.forEach((e, i) => (e.style.display = ta > [4.35, 4.95, 5.55][i] ? '' : 'none')) }
      },
      sua: (the, ta, vai) => { // bò kiểu sâu đo: co lưng lên, duỗi ra, mỗi nhịp tiến một đoạn
        const n = kep((ta - 1.2) / 0.85, 0, 3), p = the.consau, i = Math.floor(n), u = n - i; uonMinh(vai.consau, -PI / 2 + (n < 3 ? n * 2 * PI : 0)); const an = khoang(ta, 4.05, 5.75, 0.2)
        p.dx += -9 * Math.min(3, i + muot(u * 1.6 - 0.5)); p.rot += -9 * an * (0.5 + 0.5 * Math.abs(S((ta - 4.05) * 5.2))); p.dat = 0
      },
      dien: ['4 consau nhin xuong', '4.3 consau mat vui 1.6', '5.9 consau nhin ta', '6.4 consau nghengdau 9 0.7'],
    },
    贝: {
      lon: 5.7, dat: 760, vai: { conso: { x: 512 } },
      dung: (x) => { const s = [[404, 300, 30], [640, 268, 40], [700, 372, 22]].map(([X, Y, r]) => [el(x.truoc, 'path', { fill: M.trang, d: 'M0-1C.12-.2 .2-.12 1 0C.2 .12 .12 .2 0 1C-.12 .2-.2 .12-1 0C-.2-.12-.12-.2 0-1Z' }), X, Y, r]); return (ta) => s.forEach(([e, X, Y, r], i) => { const u = (ta - 2.3 - i * 0.28) / 0.95, k = ta > 2.2 && ta < 5.2 ? Math.max(0, S((((u % 1) + 1) % 1) * PI)) : 0; e.setAttribute('transform', `translate(${X} ${Y}) scale(${f(k * r)})`) }) },
      sua: (the, ta, vai) => { const k = khepSo(ta); cuDong(vai.conso, { dau: { dy: 42 * (1 - k) }, them: [{ f: (X, Y) => [X, Y * k] }] }); the.conso.dy += 0 },
      dien: ['1.35 conso nhun', '1.9 conso nhin len', '2.8 conso nhin ta', '3.1 conso mat vui 1.7', '5.7 conso nhun', '6 conso nhin trai', '6.8 conso nhin ta'],
    },
    毛: {
      lon: 5.9, dat: 810, D: 8.6, vai: { numlong: { x: 512, hoa: { ai: 'dongxu', t: 3.9, giay: 0.95 } } },
      sua: (the, ta, vai) => { // gió thổi lông rạp rồi bật lại, sau đó cuộn tròn thành đồng xu lăn một vòng
        const v = vai.numlong, k = khoang(ta, 1.3, 3.7, 0.4), g = (12 * S(ta * 3.6) + 9) * k, p = the.numlong; cuDong(v, { them: [{ p: [0, 0], g, w: (x, y) => doc(-y, 8, 100) }] })
        const u = muot((ta - 5.3) / 0.8), w = muot((ta - 6.4) / 0.8), a = (w - u) * 26; if (ta > 4.4) { p.dx += -a; p.xoay = (-a / 50) * (180 / PI); p.gx = p.gy = 0 }
      },
      dien: ['1.2 numlong nhin trai', '2.2 numlong nhin ta', '2.5 numlong mat vui 0.9', '3.7 numlong nhun', '5 numlong nhun', '7.3 numlong mat vui 0.8'],
    },
    羽: {
      lon: 4.6, dat: 900, D: 8.4, vai: { longvu: { x: 512 } },
      sua: (the, ta) => { // một làn gió nâng lên, rồi chao qua chao lại mà rơi xuống
        const p = the.longvu, len = nay((ta - 1.2) / 0.7) * 33, r = kep((ta - 1.9) / 4.7), xuong = 33 * (r - 0.06 * S(r * PI * 6)), a = r * PI * 3, k = khoang(ta, 1.2, 6.8, 0.5); p.dy -= len - xuong; p.dx += 42 * S(a) * k; p.rot += (26 * C(a) * (r > 0 ? 1 : 0) * k); p.dat = 1 - 0.75 * kep((len - xuong) / 33)
      },
      dien: ['1.2 longvu mat tron 0.7', '1.9 longvu nhin xuong', '2.8 longvu nhin ta', '3.2 longvu mat vui 1.8', '6.7 longvu nhun', '7 longvu nhin ta', '7.3 longvu mat vui 0.6'],
    },
    尾: {
      lon: 8.4, dat: 800, vai: { cho: { x: 478, them: ['duoido 1.6 7', 'vongxanh'] } },
      dien: ['1.4 cho nhin phai', '2.9 cho nhin ta', '3.1 cho mat vui 1.2', '4.6 cho nhin phai', '4.8 cho nghengdau 12 0.9', '6.1 cho nhin ta', '6.3 cho nhay 1 12'],
    },
    角: {
      lon: 5.6, dat: 826, vai: { contrau: { x: 588, them: ['sungdo 1.6 7'] } },
      dung: (x) => { const g = el(x.sau, 'g'), h = el(x.truoc, 'g'); g.innerHTML = co(250, 826, 1.5) + co(410, 822, 1.3); h.innerHTML = co(330, 856, 1.6) + co(180, 858, 1.2); return (ta, the, { hien }) => { const l = S(ta * 13) * 3 * khoang(ta, 1.8, 6.2); for (const e of [g, h]) { e.style.display = hien > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(300 860) skewX(${f(l)}) scale(${f(hien * 100) / 100}) translate(-300 -860)`) } } },
      sua: (the, ta, vai) => { const k = muot((ta - 1.3) / 0.6) * (1 - muot((ta - 6.2) / 0.6)), n = S(ta * 9) * 1.6 * k; cuDong(vai.contrau, { dau: { g: -7 * k, dx: -12 * k + n, dy: 25 * k + Math.abs(n) } }) },
      dien: ['1.4 contrau nhin xuong', '3.2 contrau nhin ta', '3.6 contrau mat vui 1', '5 contrau nhin xuong', '6.6 contrau nhin ta'],
    },
    甲: {
      lon: 6.2, dat: 850, D: 10.8, vai: { conrua: { x: 540, them: ['maido 1.3 3.7'] }, contho: { x: 202, y: 690, lon: 0.42, rieng: 1 }, muc: { x: 822, y: 742, lon: 0.48, rieng: 1 } },
      dung: (x) => { // bục nhất nhì ba trồi lên, giấy màu bay
        const g = el(x.sau, 'g'), b = (X, Y, w, m, d, n) => mien(`M${X - w} 905L${X - w + 3} ${Y}H${X + w - 3}L${X + w} 905Z`, m, `stroke="${m}" stroke-width="8" stroke-linejoin="round"`) + vach(`M${X - w + 6} ${Y + 4}H${X + w - 6}`, d, 12) + `<text x="${X}" y="${Y + (n === 1 ? 190 : 128)}" text-anchor="middle" font-size="${n === 1 ? 170 : 116}" fill="${M.trang}">${n}</text>`
        g.innerHTML = `<ellipse class="dat" cx="512" cy="908" rx="450" ry="26"/>` + b(202, 690, 126, '#a9a59d', '#c9c5bc', 2) + b(822, 742, 126, '#b0713f', '#cf925f', 3) + b(512, 590, 176, M.nghe, '#f0c765', 1)
        const c = Array.from({ length: 12 }, (_, i) => el(x.truoc, 'rect', { width: 30, height: 17, rx: 4, fill: [M.nghe, M.lam, M.hong, M.luc][i % 4] }))
        return (ta) => {
          const k = nay((ta - 5) / 0.55) * (1 - muot((ta - 10.35) / 0.4)); g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(0 ${f(905 * (1 - k))}) scale(1 ${f(k * 100) / 100})`)
          c.forEach((e, i) => { const u = (ta - 6.6 - (i % 4) * 0.13) / 2.9, ok = u > 0 && u < 1; e.style.display = ok ? '' : 'none'; if (ok) { e.setAttribute('transform', `translate(${f(90 + i * 76 + S(u * 8 + i) * 26)} ${f(-20 + u * 640)}) rotate(${f(u * 500 + i * 40)})`); e.style.opacity = f(kep((1 - u) * 5) * 10) / 10 } })
        }
      },
      sua: (the, ta, vai) => {
        const p = the.conrua, di = khoang(ta, 1.2, 5, 0.2), q = 14 * muot((ta - 1.2) / 2.2) + 150 * kep((ta - 3.1) / 1.75) ** 1.7, a = ta * 9
        cuDong(vai.conrua, { chan: { pha: a, A: 9 * di, L: 7 * di } })
        if (ta < 5) { p.dx -= q; p.dy -= Math.abs(S(a)) * 1.6 * di; p.rot += S(a) * 1.6 * di }
        else { const u = kep((ta - 6) / 0.45), r = ta - 6.45; p.hien = 0.42; p.dx = -26 / 6.2; p.dy = (590 - 850 - 700 * (1 - u * u)) / 6.2 + p.dy * 0.43; p.dat = 0; if (r > 0) p.q += 0.16 * Math.exp(-r * 7) * C(r * 17) }
        for (const [k, t] of [['contho', 5.55], ['muc', 5.7]]) { const e = the[k]; e.hien = nay((ta - t) / 0.4) * (1 - muot((ta - 10.2) / 0.35)); e.dat = 0 } cuDong(vai.contho)
      },
      dien: ['1.3 conrua nhin trai', '1.9 conrua nhin ta', '2.9 conrua nhin trai', '6.5 conrua nhin ta', '6.8 conrua mat vui 1.3', '7 conrua nhay 2 16', '6.1 contho nhin conrua', '6.1 muc nhin conrua', '7.2 muc vay P 3', '7.4 muc nhin ta', '7.5 muc mat vui 1', '7.3 contho nhin ta', '7.4 contho mat vui 1.3', '8.4 contho nhay 1 14', '9 conrua mat vui 1', '9.2 muc nhin conrua'],
    },
  })
}
