/* 4. NGHỀ NGHIỆP: nhân vật, đồ vật và cảnh của nhóm.
   Vẫn là con Mực ấy (cao 0,9), đổi một bộ đồ và một món cầm tay.
   Cho nhóm khác dùng:
     NHAN_VAT.vua                                             Mực vua: vương miện, áo choàng đỏ, quyền trượng tay trái, vẫy bằng tay P
     DO_CANH.ngai(kieu)                                       chuỗi SVG ngai vàng, rộng 184 cao 198, mặt bục cao 15 (người đứng trên bục thì y = đất - 15 * lon)
     DO_CANH.datNgai(cha, kieu, { x, y, lon })  -> (hien)     dựng ngai vào một lớp
     DO_CANH.co(cha, kieu, { x, y, lon, can }) -> (hien, t)   cờ đỏ sao vàng bay, chân cán ở (x, y), can là chiều dài cán, lá cờ 150 x 100 bay sang phải
     DO_THEM.tuitiencam T                                     túi tiền cầm tay
     DO_THEM.co P                                             cờ đỏ sao vàng nhỏ cầm tay */
{
  const VANG = M.nghe, VANG_DAM = '#b57c1f', LINH = '#66824a', LINH_DAM = '#4b6336', KIM = '#3b3a38', BLU = '#ece3d0'
  const saoNam = (x, y, R) => 'M' + Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? R * 0.382 : R, a = (i * PI) / 5; return `${f(x + S(a) * r)} ${f(y - C(a) * r)}` }).join('L') + 'Z'

  /* ---------- Cờ và ngai ---------- */
  /** Lá cờ w x h (2:3), góc trên sát cán ở (0, 0), giờ t: sóng chạy từ cán ra mép, càng xa cán càng rộng. */
  const laCo = (w, h, t) => {
    const q = (u, v) => [w * (u - 0.02 * u * S(u * 5 - t * 4.2)), h * v + h * 0.1 * Math.min(1, u * 1.6) * (S(u * 5.4 - t * 4.2 - v * 0.5) + 0.25 * u)], N = 14, d = (p) => p.map(([x, y]) => `${f(x * 10) / 10} ${f(y * 10) / 10}`).join('L')
    const vien = [...Array.from({ length: N + 1 }, (_, i) => q(i / N, 0)), ...Array.from({ length: N + 1 }, (_, i) => q(1 - i / N, 1))], R = w / 5
    const sao = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? R * 0.382 : R, a = (i * PI) / 5; return q(0.5 + (S(a) * r) / w, 0.5 - (C(a) * r) / h) })
    return [`M${d(vien)}Z`, `M${d(sao)}Z`]
  }
  const VCO = '#ffd23c'
  Object.assign(DO_CANH, {
    ngai(kieu) {
      const xanh = '#f3d3c8', G = '#c8902f'
      return `<ellipse class="dat" cx="0" cy="1" rx="104" ry="9"/>`
        + mien('M-92 0L-89-14Q0-17 89-14.500L92 0Z', '#a8412f') + vach('M-88-12Q0-15 88-12', '#c96a50', 3)
        + mien('M-58-14L-62-142C-63-161-52-168-38-169C-24-170-13-176 0-188C13-176 24-170 39-169C53-168 63-160 62-142L58-14Z', G)
        + mien('M-47-40L-51-139C-51-152-44-157-34-158C-21-159-9-164 0-172C9-164 21-159 35-158C45-157 51-151 51-139L47-40Z', xanh)
        + cham(0, -190, 7.5, G) + cham(-61, -160, 6.5, G) + cham(61, -160.500, 6.5, G) + mien('M-56-46Q0-41 56-46V-14H-56Z', G)
        + doi(() => mien('M54-15L56-62C53-74 60-82 70-81C81-80 85-70 79-62L77-15Z', G) + cham(69, -70, 5, VANG_DAM))
    },
    datNgai(cha, kieu, { x = 512, y = 884, lon = 4 } = {}) {
      const g = el(cha, 'g'); g.innerHTML = DO_CANH.ngai(kieu)
      return (hien) => { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${x} ${y}) scale(${f(lon * (0.6 + 0.4 * hien) * 100) / 100} ${f(lon * hien * 100) / 100})`) }
    },
    co(cha, kieu, { x = 512, y = 884, lon = 4, can = 190 } = {}) {
      const g = el(cha, 'g'); g.innerHTML = `<ellipse class="dat" cx="0" cy="1" rx="17" ry="4"/>` + vach(`M0 0V${-can}`, M.nau, 5) + cham(0, -can - 4, 5, VANG) + `<g transform="translate(2 ${-can + 5})">${mien('', M.son)}${mien('', VCO)}</g>`
      const [la, sao] = g.lastChild.children
      return (hien, t = 0) => { g.style.display = hien > 0.01 ? '' : 'none'; if (hien <= 0.01) return; g.setAttribute('transform', `translate(${x} ${y}) scale(${f(lon * hien * 100) / 100})`); const [a, b] = laCo(150, 100, t); la.setAttribute('d', a); sao.setAttribute('d', b) }
    },
  })
  DO_THEM.co = (k, tay = 'P') => [{ lop: 'cam', thu: 3, tay, vien: 1, ve: vach('M0 9V-46', M.nau, 2.8) + `<g transform="translate(1 -45)">${mien('', M.son)}${mien('', VCO)}</g>`, song: (g, t) => { const [a, b] = laCo(39, 26, t), q = g.lastChild.children; q[0].setAttribute('d', a); q[1].setAttribute('d', b) } }]

  /* ---------- Tư thế tay ---------- */
  Object.assign(THE_TAY, {
    chaomu: (s) => ({ c: [s * 33, -80], k: 1.15, dai: 66, tr: 1 }),
    camgay: (s) => ({ c: [s * 47, -36], k: 0.9 }),
    gaycao: (s) => ({ c: [s * 47, -48], k: 0.9 }),
    ongnghe: (s) => ({ c: [s * 13, -19], k: 1.2, dai: 50, tr: 1 }),
    ngam: (s) => ({ c: [s * 40, -60], k: 1 }),
    khieng: (s) => ({ c: [s * 42, -45], k: 1.1 }),
    camcao: (s) => ({ c: [s * 50, -56], k: 1 }),
  })

  /* ---------- Áo mũ ---------- */
  const nut = (x, l, m, r = 1.9) => l.map((y) => cham(x, y, r, m)).join('')
  /** Áo blouse mở cổ, hai vạt gặp nhau ở giữa, dài tới y = day, xoè ra r. */
  const blouse = (r, day) => doi((s) => mien(`M8-50L27-50L31-43C34-32 ${r - 3} ${day - 12} ${r} ${day}Q${r * 0.55} ${day + 5.500} ${s < 0 ? -1.5 : 1} ${day + 3}V-25Z`, M.trang)) + vach(`M0.500-24V${day + 2.500}`, '#d8cfbd', 1.8) + doi(() => mien('M8-51L0.800-24L14-34L11.500-38L19-41L17-51Z', BLU))
  const nguoi = (ten, seed, them) => ({ ten, cao: 0.9, than: { w: 1, h: 1, seed }, mat: { y: -63, x: 12 }, vai: [22, -42], ...them })

  /** tuitiencam T: túi tiền trong tay, dùng lại hình túi tiền của nhóm đồ trong nhà. */
  DO_THEM.tuitiencam = (k, tay = 'T') => [{ lop: 'cam', thu: 3, tay, lac: 0.9, vien: 1, ve: `<g transform="translate(0 6) rotate(${tay === 'T' ? -6 : 6}) scale(0.42) translate(0 80)">${mien(NHAN_VAT.tuitien.than.D, M.tia) + NHAN_VAT.tuitien.mon('mau').map((q) => q.ve).join('')}</g>` }]
  /** Bài kiếm: [giây, bàn tay x, y, góc kiếm]. Vung thì nhanh, giữ thế thì lâu. */
  const KIEM = [[1.2, 53, -36, 18], [1.6, 40, -98, -50], [1.95, 40, -98, -58], [2.15, 56, -44, 118], [2.6, 56, -44, 112], [3, 50, -66, -8], [3.55, 52, -72, 352], [3.9, 52, -72, 360], [4.15, 48, -44, 440], [4.3, 48, -44, 442], [4.45, 62, -68, 410], [5.2, 62, -68, 410], [5.7, 50, -78, 366], [6.3, 53, -36, 378]]
  const mua = (t) => { let i = 0; while (i < KIEM.length - 1 && KIEM[i + 1][0] < t) i++; const a = KIEM[i], b = KIEM[i + 1] ?? a, u = muot((t - a[0]) / (b[0] - a[0] || 1)); return [tron(a[1], b[1], u), tron(a[2], b[2], u), tron(a[3], b[3], u)] }

  Object.assign(NHAN_VAT, {
    vua: nguoi('Mực vua', 101, {
      mat: { y: -66, x: 12 }, tuThe: { T: 'camgay' }, tay: { mau: { ao: M.trang, cuon: VANG } },
      mon: () => [
        { lop: 'sau', thu: 0, goc: [0, -48], xien: 0.8, vien: 1, ve: mien('M-22-54C-34-46-48-22-56-4Q-28 3 0 1Q28 3 56-4C48-22 34-46 22-54Z', M.son) + vach('M-55-6Q-28 1.500 0 0Q28 1.500 55-6', M.trang, 6) },
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.trang) + vach('M0-34V-8', VANG, 4.4) },
        { lop: 'than', thu: 1, goc: [0, -45], vien: 1, ve: mien(outline([[-28, -55, 0.6], [0, -47], [28, -55, 0.6], [35, -45], [20, -35], [0, -31], [-20, -35], [-35, -45]]), M.trang, `stroke="${VANG}" stroke-width="2.400"`) + [[-25, -46], [-10, -40], [6, -39], [21, -44]].map(([x, y]) => vach(`M${x} ${y}l1 3`, M.muc, 2.6)).join('') },
        { lop: 'truoc', thu: 2, goc: [0, -100], lac: 0.5, vien: 1, ve: mien('M-31-93L-37-125L-19-112L0-137L19-112.500L37-125.500L31-93Q0-84-31-93Z', VANG, `stroke="${VANG}" stroke-width="3" stroke-linejoin="round"`) + vach('M-30-98.500Q0-89.500 30-98.500', VANG_DAM, 2.6) + cham(0, -106.500, 4.4, M.son) + cham(-18.500, -104.500, 2.8, M.lam) + cham(18.500, -104.500, 2.8, M.lam) + cham(0, -138, 3.6, M.trang) + cham(-37, -126, 3, M.trang) + cham(37, -126.500, 3, M.trang) },
        { lop: 'cam', thu: 3, tay: 'T', vien: 1, ve: vach('M0 34V-30', VANG_DAM, 4) + cham(0, -36, 8, VANG) + cham(0, -36, 3.6, M.son) }],
    }),
    linh: nguoi('Mực lính', 102, {
      tuThe: { P: 'camgay' }, tay: { mau: { ao: LINH } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, LINH) + mien('M-70-24Q0-16 70-24V-17Q0-9-70-17Z', M.nau) + mien('M-5-22.500H5V-11H-5Z', VANG) },
        { lop: 'than', thu: 1, goc: [0, -42], ve: coAo(-43, LINH_DAM) },
        { lop: 'truoc', thu: 2, goc: [0, -84], lac: 0.4, vien: 1, ve: mien('M-32-84C-35-112-19-131 0-131.500C19-131 35-112 32-84Z', LINH) + mien(outline([[-50, -78, 0.4], [-34, -91], [0, -95], [34, -91.5], [50, -78.5, 0.4], [30, -80.5], [0, -84], [-30, -80]]), LINH_DAM) + cham(0, -106, 8.6, M.son, `stroke="${VANG}" stroke-width="1.800"`) + mien(saoNam(0, -105.5, 6), VCO) },
        { lop: 'cam', thu: 3, tay: 'P', vien: 1, ve: `<g transform="rotate(5)">${mien('M-4-10H5L9 24Q2 28-6 25Z', M.de)}${mien('M-4.500-44H4.500V-6H-4.500Z', KIM)}${mien('M4-34C13-32 19-26 21-17L14-14C12-20 9-23 4-23Z', KIM)}${mien('M-4.500-66H4.500V-42H-4.500Z', M.de)}${vach('M0-66V-90M-4-84H4', KIM, 4.2)}</g>` }],
    }),
    bacsi: nguoi('Mực bác sĩ', 103, {
      tayTruoc: 1, vai: [25, -44], tay: { mau: { ao: '#f1e9d9' } }, vayGoc: [56, -84], tuThe: { T: 'xoe', P: 'xoe' },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-47, M.lam) },
        { lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: blouse(42, -5) + mien('M14-21H27L26-11Q20-9 15-11Z', BLU) + vach('M20-24V-18', M.son, 2.6) },
        { lop: 'than', thu: 1, goc: [0, -48], lac: 0.7, ve: vach('M-14-52C-16-32 11-31 14-52M-1.500-37C-2-28-12-29-13-22', '#31414f', 3) + cham(-13, -18.500, 5.4, '#31414f') + cham(-13, -18.500, 3, M.bac) },
        { lop: 'mat', thu: 2, goc: [0, -90], theo: 0.3, ve: vach('M-25-84Q0-75 25-84', '#31414f', 3) + cham(0, -84, 8.4, M.bac, `stroke="${M.trang}" stroke-width="2.400"`) + cham(0, -84, 2.4, '#31414f') }],
    }),
    canhsat: nguoi('Mực cảnh sát', 104, {
      tuThe: { P: 'camgay' }, tay: { mau: { ao: M.chamDam } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.chamDam) + mien('M-9-47L0-30L9-47Z', M.lam) + mien('M-70-20.500Q0-12.500 70-20.500V-14.500Q0-6.500-70-14.500Z', M.muc) + mien('M-5-18.500H5V-9H-5Z', VANG) + nut(3.6, [-25], VANG) + mien(saoNam(16, -32, 6.4), VANG) },
        { lop: 'than', thu: 1, goc: [0, -42], ve: coAo(-43, '#3a679a') + mien('M-2.600-37H2.600L4-24L0-19.500L-4-24Z', M.muc) },
        { lop: 'truoc', thu: 2, goc: [0, -84], lac: 0.4, vien: 1, ve: mien(outline([[-33, -92, 0.5], [-47, -110], [-38, -124], [0, -134], [38, -124.5], [47, -110.5], [33, -92, 0.5], [0, -88]]), M.chamDam) + mien('M-33-95Q0-88 33-95L32-82Q0-74-32-82Z', '#3a679a') + mien('M-30-83Q0-75 30-83C26-71 12-68 0-68C-12-68-26-71-30-83Z', M.muc) + mien(saoNam(0, -107, 10.5), VANG) },
        { lop: 'cam', thu: 3, tay: 'P', vien: 1, ve: `<g transform="rotate(14)">${vach('M0 8V-36', M.muc, 7.4)}${vach('M-8-7H8', M.muc, 4.6)}${vach('M0-26V-20', M.trang, 7.4, 'style="stroke-linecap:butt"')}</g>` }],
    }),
    nongdan: nguoi('Mực nông dân', 105, {
      tuThe: { P: 'camgay', T: 'camcao' }, tay: { mau: { ao: '#8a5a3a' } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, '#8a5a3a') + mien('M-9-47Q0-28 9-47Z', M.muc) + vach('M0-34V0', '#6a4128', 2) + nut(0, [-27, -18], M.kem) },
        { lop: 'than', thu: 1, goc: [0, -42], lac: 0.8, ve: mien('M-29-49Q0-36 29-49L29-41Q14-33 4-32L9-17L-1-21L-9-16L-5-32Q-15-34-29-41Z', M.kem) },
        { lop: 'truoc', thu: 2, goc: [0, -90], lac: 0.4, vien: 1, ve: mien('M0-140C4-138 30-106 57-84Q30-74 0-74Q-30-74-57-83C-30-106-4-138 0-140Z', '#e6c67c') + vach('M-36-98Q0-88 37-98.500M-19-117Q0-111 20-117.500', '#c39a4a', 2.2) },
        { lop: 'cam', thu: 3, tay: 'P', vien: 1, ve: `<g transform="rotate(5)">${vach('M0 34V-68', M.de, 4.6)}${mien('M-4-69L15-78L47-51L28-37Z', '#8d8a84', 'stroke="#8d8a84" stroke-width="3" stroke-linejoin="round"')}${vach('M28-37L47-51', '#c9c5bc', 5)}${vach('M-1-70L10-74', '#6f6c66', 7)}</g>` },
        { lop: 'cam', thu: 4, tay: 'T', lac: 1, vien: 1, ve: `<g transform="rotate(-10)">${vach('M0 14C1 0 0-14-1-26M-3 13C-7-2-10-14-14-22M3 13C7 0 9-12 12-22', M.luc, 2.8)}${[[-1, -26, 2], [-14, -22, -34], [12, -22, 32]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g})">${[[0, -24], [-3.6, -17], [3.6, -14], [-3.6, -8], [3.6, -5], [0, 0]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3.200" ry="5" fill="${VANG}"/>`).join('')}</g>`).join('')}</g>` }],
    }),
    congnhan: nguoi('Mực công nhân', 106, {
      tuThe: { T: 'camcao' }, tay: { mau: { ao: M.lam } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.lam) + doi(() => mien('M9-49H17V-20H9Z', M.cham)) + mien('M-20-34Q0-29 20-34L22-20H70V12H-70V-20H-22Z', M.cham) + mien('M-8-25H8V-16Q0-12-8-16Z', M.chamDam) },
        { lop: 'than', thu: 1, goc: [0, -34], ve: cham(-13, -34, 3, VANG) + cham(13, -34, 3, VANG) },
        { lop: 'truoc', thu: 2, goc: [0, -84], lac: 0.4, vien: 1, ve: mien('M-33-86C-35-114-19-130 0-130.500C19-130 35-114 33-86Q0-80-33-86Z', VANG) + mien(outline([[-47, -80, 0.5], [-33, -91], [0, -92], [33, -91.5], [47, -80.5, 0.5], [28, -80], [0, -82], [-28, -80]]), VANG_DAM) + vach('M0-131V-97M-15-124Q-19-112-18-99M15-124Q19-112 18-99', '#f0c765', 4.4) },
        { lop: 'cam', thu: 3, tay: 'T', lac: 0.8, vien: 1, ve: `<g transform="rotate(-16)">${vach('M0 15V-24', '#8d9299', 7.4)}${mien('M-4-20C-14-24-15-38-7-43L-6-32L0-28L6-32L7-43C15-38 14-24 4-20Z', '#8d9299', 'stroke="#8d9299" stroke-width="2" stroke-linejoin="round"')}</g>` }],
    }),
    yta: nguoi('Mực y tá', 107, {
      tayTruoc: 1, vai: [25, -45], tay: { mau: { ao: '#f1e9d9', ngan: 22, rong: [6, 6.4] } }, vayGoc: [56, -84], tuThe: { T: 'camgay', P: 'xoe' },
      mon: () => [
        { lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-49, 32, 44, -15), M.trang) + eo(-46, 32, M.hongNhat, 5) + doi(() => mien('M0.600-43L13-51L18-45L6-35Z', M.hongNhat)) },
        { lop: 'truoc', thu: 1, goc: [0, -100], lac: 0.4, vien: 1, ve: mien(outline([[-27, -97, 0.4], [-36, -121, 0.5], [-17, -129], [0, -134], [17, -129.500], [36, -121.500, 0.5], [27, -97, 0.4], [0, -91]]), M.trang) + vach('M0-123V-104M-9.500-113.500H9.500', M.son, 6, 'style="stroke-linecap:butt"') },
        { lop: 'cam', thu: 2, tay: 'T', lac: 0.6, vien: 1, ve: `<g transform="rotate(-12)">${vach('M0-42V-28', '#77818b', 2.4)}${mien('M-7-28H7V3H-7Z', M.trang, 'stroke="#cfc4ae" stroke-width="2" stroke-linejoin="round"')}${mien('M-6-16H6V2H-6Z', M.lam)}${vach('M-10 4H10M0 4V14M-6 15H6', '#5d6a76', 3.2)}</g>` }],
    }),
    nhanvien: nguoi('Mực nhân viên', 108, {
      tuThe: { P: 'cam' }, tay: { mau: { ao: M.trang } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.trang) + mien('M-70-17Q0-9 70-17V12H-70Z', '#46505c') },
        { lop: 'than', thu: 1, goc: [0, -42], ve: mien('M-9-44L0-31L9-44Z', M.muc) + coAo(-43, M.trang, 'style="stroke:#d8cfbd"') },
        { lop: 'than', thu: 2, goc: [0, -44], lac: 1.4, ve: vach('M-13-46L-0.500-25L13-46', M.ngoc, 3.2) + mien('M-8-25H7V-8H-8Z', M.kem, `stroke="${M.ngoc}" stroke-width="3" stroke-linejoin="round"`) + cham(-0.500, -16.500, 3.4, M.muc) },
        { lop: 'cam', thu: 3, tay: 'P', lac: 0.5, vien: 1, ve: `<g transform="translate(2 4) rotate(7)">${mien('M-13-31H15V4H-13Z', M.trang)}${mien('M-17-26H-3L1-22H17V9H-17Z', VANG, `stroke="${VANG}" stroke-width="2" stroke-linejoin="round"`)}${vach('M-8-7H8', VANG_DAM, 3)}</g>` }],
    }),
    nhabao: nguoi('Mực nhà báo', 109, {
      tuThe: { P: 'cam' }, tay: { mau: { ao: M.kem } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.kem) + doi(() => mien('M9-60H70V12H5V-26Z', '#a5814f')) },
        { lop: 'than', thu: 1, goc: [0, -42], ve: mien('M-9-44L0-31L9-44Z', M.muc) + coAo(-43, M.kem, 'style="stroke:#d8c8a6"') },
        { lop: 'cam', thu: 3, tay: 'P', vien: 1, ve: `<g transform="translate(3 -7) scale(1.150)">${mien('M-15-13H-9L-6-19H5L8-13H15V11H-15Z', KIM, `stroke="${KIM}" stroke-width="3" stroke-linejoin="round"`)}${mien('M15-9H25L27-11V9L25 7H15Z', '#77746e')}${mien('M27-11Q32-1 27 9Z', M.lam)}${cham(-8, -5, 3, M.son)}</g>` }],
    }),
    quan: nguoi('Mực quan', 110, {
      tuThe: { P: 'cam' }, tay: { mau: { ao: M.cham, rong: [6, 9.5] } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-48, M.cham) + mien('M-13-36H13V-14H-13Z', VANG) + cham(0, -23.500, 5.4, M.son) },
        { lop: 'mat', thu: 2, goc: [0, -50], lac: 0.9, theo: 0.7, ve: vach('M-3-51Q-13-51-16-41M3-51Q13-51 16-41', M.bac, 3.2) + mien('M-4-47Q0-49 4-47Q3-33 0-27Q-4-33-4-47Z', M.bac) },
        { lop: 'sau', thu: 2, goc: [0, -92], lac: 0.7, vien: 1, ve: doi(() => mien('M22-92C40-99 66-101 73-95C77-89 70-84 58-85C44-86 32-86 22-86Z', KIM)) },
        { lop: 'truoc', thu: 1, goc: [0, -90], lac: 0.3, vien: 1, ve: mien('M-22-100C-24-124-14-134 0-134C14-134 24-124 22-100Z', KIM) + mien('M-34-81C-37-98-26-109 0-109C26-109 37-98 34-81Q0-73-34-81Z', KIM) + vach('M-34-83Q0-75 34-83', VANG, 4) + cham(0, -95, 6, M.son, `stroke="${VANG}" stroke-width="3"`) }],
    }),
    supu: nguoi('Mực sư phụ', 112, {
      mat: { y: -66, x: 12 }, tay: { mau: { ao: M.ngoc, rong: [5.6, 10] } }, tayTruoc: 1, vai: [25, -46], tuThe: { T: 'xoe', P: 'keo' },
      mon: () => [
        { lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-50, 32, 47, -7), M.ngoc) + mien('M-35-31Q0-22 35-31L36-22Q0-13-36-22Z', '#2b655e') },
        { lop: 'truoc', thu: 1, goc: [0, -110], lac: 0.3, vien: 1, ve: cham(0, -130, 9, M.trang) + mien('M-24-105C-17-117-9-126 0-127C9-126 17-117 24-105Q12-112 0-111Q-12-112-24-105Z', M.trang) + vach('M-17-122L17-128', M.nau, 3.6) },
        { lop: 'mat', thu: 2, goc: [0, -52], lac: 1.1, theo: 0.7, ve: mien('M0-53C-9-58-19-55-21-46C-16-48-13-46-12-40C-11-24-7-12 1-3C8-13 11-25 12-40C13-46 16-48 21-46C19-55 9-58 0-53Z', M.trang) + vach('M-3-38Q-3-24 0-15M5-37Q5-28 3-21', '#d3ccbd', 2.2) + vach('M-19-73Q-13-79-6-75M7-75.500Q13-79 20-73', M.trang, 3.6) },
        { lop: 'cam', thu: 3, tay: 'P', vien: 1, ve: `<g transform="scale(0.86)">${mien('M-4.500-14L-4.200-74L0.500-85L4.600-73L4.500-14Z', M.son)}${mien('M0.400-14V-84L4.600-73L4.500-14Z', '#a32c22')}${vach('M0 8V-9', M.nau, 6.4)}${vach('M-11-13Q0-10 11-13', M.nghe, 5)}${cham(0, 11, 3.6, M.nghe)}</g>`, dong: (t) => `rotate(${f(mua(t)[2])})` }],
    }),
    laiban: nguoi('Mực bán hàng', 113, {
      tuThe: { T: 'camcao' }, tay: { mau: { ao: M.trang } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.trang) + mien('M-15-36H15L22-22H70V12H-70V-22H-22Z', M.ngoc) },
        { lop: 'than', thu: 1, goc: [0, -42], ve: mien('M-9-44L0-31L9-44Z', M.muc) + coAo(-43, M.trang, 'style="stroke:#d8cfbd"') }],
    }),
    phukieu: nguoi('Mực khiêng kiệu', 111, {
      tay: { mau: { ao: '#8a5a3a', ngan: 24, rong: [5.8, 6.2] } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, '#8a5a3a') + mien('M-9-47Q0-28 9-47Z', M.muc) + mien('M-70-20Q0-12 70-20V-13Q0-5-70-13Z', M.kem) },
        { lop: 'than', thu: 1, goc: [28, -84], lac: 0.8, ve: mien('M-26-84.500Q0-76 26-84.500L25-76Q0-68-25-76Z', M.kem) }],
    }),
  })

  /* ---------- Kiệu ---------- */
  DO_CANH.kieu = () => ({
    sau: vach('M-138-40H138', M.nau, 6.4) + doi(() => cham(138, -40, 4.6, VANG) + vach('M50-36V-142', M.nau, 5.4)) + mien('M-47-128H47V-30H-47Z', '#eed3a0')
      + '<g transform="translate(0 -9)">' + mien('M-74-141C-52-146-30-160-20-179H20C30-160 52-146 74-141Q78-134 70-134Q0-140-70-134Q-78-134-74-141Z', M.son) + mien('M-22-178H22L17-186H-17Z', VANG) + cham(0, -190, 5.4, VANG)
      + mien('M-58-137Q0-142 58-137L58-128Q48-120 38.700-128.500Q29-121 19.300-129Q9.700-121.500 0-129Q-9.700-121.500-19.300-129Q-29-121-38.700-128.500Q-48-120-58-128Z', VANG) + '</g>',
    truoc: mien('M-54-38H54L49-10Q0-6-49-10Z', M.son) + vach('M-54-37H54', VANG, 5),
  })

  /* ---------- Gian hàng ---------- */
  /** Gian hàng rộng 236, cao 212: mái bạt sọc đỏ trắng, quầy gỗ bày táo, cam, dưa. */
  DO_CANH.gianhang = () => {
    const R = 118, n = 8, w = (2 * R) / n, soc = Array.from({ length: n }, (_, i) => { const x = -R + i * w, k = 0.84; return mien(`M${f(x * k)}-212L${f((x + w) * k)}-212L${f(x + w)}-168V-160Q${f(x + w)}-147 ${f(x + w / 2)}-147Q${f(x)}-147 ${f(x)}-160V-168Z`, i % 2 ? M.trang : M.son) }).join('')
    const qua = (x, y, r, m, la) => cham(x, y, r, m) + vach(`M${x} ${y - r + 1}q1-4 4-5`, la, 3)
    return `<ellipse class="dat" cx="0" cy="1" rx="128" ry="8"/>` + vach('M-104 0V-160M104 0V-160', M.nau, 8) + mien('M-100-150H100V-60H-100Z', '#efdcb4')
      + [[-84, -87, 13], [-58, -87, 13], [-71, -108, 13]].map((q) => qua(...q, M.son, '#46703a')).join('') + [[62, -86, 12], [86, -86, 12], [74, -106, 12]].map((q) => qua(...q, M.cam, '#46703a')).join('')
      + mien('M-114-74H114V-60H-114Z', '#a4663f') + mien('M-108-60H108V0H-108Z', M.nau) + vach('M-54-52V-8M0-52V-8M54-52V-8', '#63361f', 3) + soc
  }

  /* ---------- Cảnh ---------- */
  const LOE = [2.3, 5.25], NHIP = 9.5, quang = (t) => { const a = kep(t - 1.1, 0, 6.1); return a - 0.25 * (1 - Math.exp(-a * 4)) } // quãng đường kiệu đã đi
  Object.assign(CANH, {
    王: {
      lon: 5.1, dat: 950, vai: { vua: { x: 512, y: 894 } },
      dung: (x) => { const n = DO_CANH.datNgai(x.sau, x.kieu, { x: 512, y: 950, lon: 4.35 }); return (ta, the, { hien }) => n(hien) },
      dien: ['1.4 vua nhin trai', '2.1 vua nhin phai', '2.8 vua nhin ta', '3.1 vua vay P 3', '3.5 vua mat vui 1', '5.6 vua tay T gaycao 0.3', '6 vua tay T camgay 0.16', '6.12 vua nhun', '6.2 vua gat'],
    },
    兵: {
      lon: 4.9, dat: 918, vai: { linh: { x: 678 } },
      dung: (x) => { const c = DO_CANH.co(x.sau, x.kieu, { x: 118, y: 912, lon: 4.35, can: 190 }); return (ta, the, { hien }) => c(hien, ta) },
      dien: ['1.5 linh tay T chaomu 0.3', '1.6 linh nhun', '4.8 linh tay T nghi 0.4', '5.5 linh nhin phai', '6.3 linh nhin ta', '6.6 linh gat'],
    },
    医: {
      lon: 6.3, dat: 880, vai: { bacsi: { x: 512 } },
      dien: ['1.35 bacsi vay P 3', '1.8 bacsi mat vui 1', '3.9 bacsi tay T ongnghe 0.4', '4.3 bacsi nhin xuong', '5.2 bacsi nhin ta', '5.4 bacsi gat', '6.2 bacsi tay T xoe 0.4', '6.6 bacsi mat vui 0.8'],
    },
    警: {
      lon: 6.1, dat: 894, vai: { canhsat: { x: 500 } },
      dien: ['1.4 canhsat tay T chaomu 0.3', '1.5 canhsat nhun', '3.6 canhsat tay T nghi 0.4', '4.2 canhsat nhin trai', '5 canhsat nhin phai', '5.8 canhsat nhin ta', '6 canhsat mat vui 1'],
    },
    农: {
      lon: 5.3, dat: 884, vai: { nongdan: { x: 490 } },
      dien: ['1.5 nongdan nhin trai', '2.4 nongdan nhin ta', '2.6 nongdan tay T gio 0.35', '2.8 nongdan mat vui 1.4', '3 nongdan nhay 2 16', '4.8 nongdan tay T camcao 0.4', '5.6 nongdan nhin phai', '6.4 nongdan nhin ta', '6.7 nongdan gat'],
    },
    工: {
      lon: 6.1, dat: 890, vai: { congnhan: { x: 520 } },
      dien: ['1.35 congnhan vay P 3', '1.8 congnhan mat vui 1', '4 congnhan nhin trai', '4.2 congnhan tay T gio 0.35', '5 congnhan nhin ta', '5.6 congnhan tay T camcao 0.35', '6.2 congnhan gat'],
    },
    师: {
      lon: 4.5, dat: 884, vai: { cogiao: { x: 708 } },
      dung: (x) => { const b = DO_CANH.datBang(x.sau, x.kieu, { x: 302, y: 866, lon: 3.2, rong: 154, cao: 112, chan: 52 }); return (ta, the, { hien }) => b(hien) },
      dien: ['1.35 cogiao vay T 3', '1.8 cogiao mat vui 1', '3.6 cogiao nhin trai', '3.8 cogiao tay T chitay 0.35', '4.3 cogiao nhun 0.8', '4.9 cogiao nhin ta', '5.3 cogiao gat', '6 cogiao tay T xoe 0.4', '6.4 cogiao mat vui 0.8'],
    },
    傅: {
      lon: 5.1, dat: 886, vai: { supu: { x: 312 } },
      dung: (x) => { // vệt kiếm: quãng lưỡi kiếm vừa quét qua trong một phần mười giây
        const v = el(x.sau, 'path', { fill: M.trang }); return (ta, the) => {
          const m = x.vai.supu.m, q = (t, r) => { const [a, b, g] = mua(t), z = (g * PI) / 180; return m.raSan(the.supu, [a + S(z) * r, b - C(z) * r]) }, L = Array.from({ length: 9 }, (_, i) => ta - 0.13 + i * 0.01625), nhanh = Math.abs(mua(ta)[2] - mua(ta - 0.1)[2])
          v.style.display = nhanh > 14 ? '' : 'none'; v.style.opacity = f(kep(nhanh / 70) * 8) / 10; if (nhanh > 14) v.setAttribute('d', 'M' + [...L.map((t) => q(t, 72)), ...L.map((t, i) => q(t, 72 - i * 4.7)).reverse()].map((p) => p.map(f).join(' ')).join('L') + 'Z')
        }
      },
      sua: (the, ta) => { const [a, b, g] = mua(ta), p = the.supu; p.tay.P = { c: [a, b], k: 0.7, dai: 50, nghi: false }; const n = muot((ta - 1.95) / 0.2) - muot((ta - 2.6) / 0.4) + 1.2 * (muot((ta - 4.3) / 0.15) - muot((ta - 5.2) / 0.5)); p.rot += n * 7 - 5 * (muot((ta - 1.3) / 0.3) - muot((ta - 1.95) / 0.2)); p.dx += n * 7 },
      dien: ['1.3 supu nhin phai', '1.4 supu tay T chong 0.35', '2.7 supu nhin ta', '3 supu nhay 1 26', '4.2 supu nhin phai', '5.4 supu nhin ta', '6.2 supu tay T xoe 0.4', '6.3 supu gat', '6.7 supu mat vui 0.7'],
    },
    商: {
      lon: 4.9, dat: 926, vai: { laiban: { x: 512, them: ['tuitiencam T'] } },
      dung: (x) => { const g = el(x.sau, 'g'); g.innerHTML = DO_CANH.gianhang(); return (ta, the, { hien }) => { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(512 886) scale(${f(375 * (0.6 + 0.4 * hien)) / 100} ${f(375 * hien) / 100})`) } },
      dien: ['1.35 laiban vay P 3', '1.8 laiban mat vui 1', '3.8 laiban nhin trai', '4 laiban tay T gio 0.3', '4.4 laiban nhun', '4.8 laiban mat vui 1', '5.4 laiban tay T camcao 0.35', '5.8 laiban nhin ta', '6.2 laiban nhin phai', '6.9 laiban nhin ta'],
    },
    士: {
      lon: 6.2, dat: 886, vai: { yta: { x: 520 } },
      dien: ['1.35 yta vay P 3', '1.8 yta mat vui 1', '3.9 yta tay T camcao 0.35', '4 yta nhin trai', '5 yta nhin ta', '5.3 yta tay T camgay 0.35', '5.9 yta nghieng 6 0.7', '6 yta mat vui 0.9'],
    },
    员: {
      lon: 4.7, dat: 866, vai: { ngai: { x: 782 }, nhanvien: { x: 286 } },
      dien: ['1.35 nhanvien vay T 3', '1.8 nhanvien mat vui 1', '2.2 ngai nhin nhanvien', '3.7 nhanvien nhin ngai', '4.1 nhanvien tay P keo 0.3', '4.2 nhanvien cui P 9 0.5', '4.9 ngai gat', '5.6 nhanvien tay P cam 0.35', '6 nhanvien nhin ta', '6.1 ngai nhin ta'],
    },
    者: {
      lon: 4.7, dat: 892, vai: { d1: { x: 636, y: 796, ai: 'anhay', lon: 0.6 }, d2: { x: 838, y: 796, ai: 'coay', lon: 0.6 }, d3: { x: 690, y: 904, ai: 'bantrai', lon: 0.64 }, d4: { x: 850, y: 908, ai: 'bangai', lon: 0.64 }, nhabao: { x: 236 } },
      dung: (x) => { // đèn loé: ngôi sao trắng ở đầu ống kính và một chớp sáng cả khung
        const s = el(x.truoc, 'path', { fill: M.trang, d: 'M' + Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 34 : i % 4 ? 74 : 104, a = (i * PI) / 8; return `${f(S(a) * r)} ${f(-C(a) * r)}` }).join('L') + 'Z' }), n = el(x.truoc, 'path', { d: 'M0 0H1024V1024H0Z', fill: M.trang })
        return (ta, the) => { let k = 0; for (const t of LOE) if (ta > t && ta < t + 0.45) k = 1 - (ta - t) / 0.45; const m = x.vai.nhabao.m, c = the.nhabao.tay.P.c, [X, Y] = m.raSan(the.nhabao, [c[0] + 38, c[1] - 8]); s.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(k * 30)}) scale(${f(muot(k * 1.6) * 100) / 100})`); n.style.opacity = f(k * k * 60) / 100 }
      },
      dien: ['1.2 nhabao nhin phai', '1.3 d1 vay T 5', '1.45 d2 vay P 5', '1.6 d3 vay T 5', '1.75 d4 vay P 5', '2.4 d3 mat vui 1.2', '2.6 d2 mat vui 1.2', '3 d4 mat vui 1', '1.6 nhabao tay P ngam 0.35', '2.2 nhabao nhun', '2.4 nhabao nghieng 5 0.8', '3.9 nhabao nhin ta', '4.8 nhabao nhin phai', '5.2 nhabao nhun', '5 d3 nhay 2 16', '5.2 d4 nhay 2 16', '5.1 d1 mat vui 1.2', '5.2 d2 mat vui 1', '6.3 nhabao tay P cam 0.4', '6.5 nhabao nhin ta', '6.7 nhabao mat vui 0.8'],
    },
    官: {
      lon: 3.35, dat: 904, vai: { quan: { x: 512, y: 795, lon: 1.02, them: ['sach P ngoc co'] }, truoc: { x: 190, ai: 'phukieu', the: { P: 'khieng' } }, sau: { x: 834, ai: 'phukieu', the: { T: 'khieng' } } },
      dung: (x) => {
        const q = DO_CANH.kieu(), v = Array.from({ length: 5 }, () => el(x.sau, 'path', { stroke: '#c9b893', 'stroke-width': 7, 'stroke-linecap': 'round' })), g = el(x.sau, 'g'), h = el(x.truoc, 'g'); g.innerHTML = q.sau; h.innerHTML = q.truoc
        return (ta, the, { hien }) => {
          g.style.display = h.style.display = hien > 0.01 ? '' : 'none'; const T = `translate(512 ${f(878 + the.quan.dy * x.vai.quan.m.s + (1 - hien) * 60)}) rotate(${f(S((ta * NHIP) / 2) * 7 * the.quan.di) / 10}) scale(${f(315 * hien) / 100})`; g.setAttribute('transform', T); h.setAttribute('transform', T)
          v.forEach((e, i) => { const X = ((((i * 251 + quang(ta) * 150) % 1255) + 1255) % 1255) - 110; e.setAttribute('d', `M${f(X)} ${952 + (i % 2) * 22}h${60 + (i % 3) * 26}`); e.style.opacity = f(kep(hien) * 10) / 10 })
        }
      },
      sua: (the, ta) => { // cả đoàn bước đều: hai người khiêng nhún trước, kiệu nhún theo chậm hơn một chút
        const di = muot((ta - 1.1) / 0.5) * muot((7.2 - ta) / 0.5), n = (d) => -Math.abs(S((ta * NHIP) / 2 - d)) * di
        for (const k of ['truoc', 'sau']) { const p = the[k], l = k === 'sau' ? 0.35 : 0; p.dy += n(l) * 6; p.rot += S((ta * NHIP) / 2 - l) * 1.6 * di; p.chan = (i, c) => { const a = (ta * NHIP) / 2 - l + (i % 2) * PI; return [c[0] + C(a) * 6 * di, c[1] - Math.max(0, S(a)) * 7 * di] } }
        the.quan.dy += n(0.5) * 7; the.quan.di = di; the.quan.dat = 0
      },
      dien: ['1.3 quan nhin keo', '2.8 quan nhin ta', '3.1 quan tay T gio 0.35', '3.2 quan mat vui 1', '4.5 quan tay T nghi 0.4', '5 quan nhin keo', '1.2 truoc nhin trai', '4 truoc nhin ta', '4.8 truoc nhin trai', '1.4 sau nhin trai', '3.6 sau nhin quan', '5 sau nhin trai', '6.4 quan nhin ta', '7 truoc nhin ta', '7.1 sau nhin ta'],
    },
  })
  CHUNG.军 = '兵'
}
