/* BỘ NHÂN VẬT. Mỗi người định nghĩa đúng một lần ở đây, mọi cảnh chỉ gọi tên.
   cao:  chiều cao so với Mực bố.   than: dáng (w ngang, h dài, seed hạt giống, n số chân).   mat: chỗ đặt mắt, to là cỡ mắt.
   vai:  chỗ tay mọc ra.            tay:  tay áo của từng bản (ngan là tay cộc, không ghi là tay dài).   tayTruoc: tay vẽ đè lên váy.   xien: lưng còng (độ).
   mon(kieu, dáng): các món đồ, kieu là 'do' (Một món đỏ) hoặc 'mau' (Khối màu). Mỗi món:
     lop   sau | ao (cắt theo thân) | than | mat (theo mặt) | truoc | cam (nằm trong tay)
     thu   thứ tự bung ra        goc   điểm bung ra và điểm lắc        lac, xien, dai   mức lắc theo khi người chuyển động
     vien  có viền giấy tách khỏi người đứng cạnh
   Người có dáng khác hẳn: than.D là đường viền thân riêng (chuỗi SVG, chỉ dùng M L Q C Z viết hoa), than.n = 0 là không chân, tay: false là không tay.
   mau: màu thân riêng, một chuỗi hoặc { do, mau }. */
const MAU_SAC = { cham: '#2f5784', chamDam: '#23446a', nghe: '#dda033', tia: '#8a4a7c', son: '#c93a2e', trang: '#fffdf6', kem: '#f8edd6', xam: '#8f8a80', bac: '#bfbab0', bacDam: '#98928a', dat: '#7d6249', ngoc: '#3b8279', luc: '#5b8a4c', cam: '#d0703a', hong: '#d4607f', hongNhat: '#eba0ae', lam: '#5a8fb8', nau: '#7c4326', de: '#a8673a', muc: '#1d1a16' }
const M = MAU_SAC
const mien = (d, m, them = '') => `<path d="${d}" fill="${m}" ${them}/>`
const vach = (d, m, w = 2.4, them = '') => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${them}/>`
const cham = (x, y, r, m, them = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" ${them}/>`
const doi = (fn) => [-1, 1].map((s) => `<g transform="scale(${s} 1)">${fn(s)}</g>`).join('')
const GIAY = 'var(--giay)', MUC = 'var(--muc)', SON = 'var(--son)'
const vienGiay = (w = 3) => `stroke="${GIAY}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`

/* ---------- Món dùng chung ---------- */
const caVat = (y, m, vien) => mien(`M-5.6 ${y}Q0 ${y + 1.6} 5.6 ${y}L3.7 ${y + 7.6}L8 ${y + 23.500}L0 ${y + 32}L-8 ${y + 23.500}L-3.7 ${y + 7.6}Z`, m, `stroke="${vien}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"`) + vach(`M-3 ${y + 7.4}Q0 ${y + 8.6} 3 ${y + 7.4}`, vien, 1.3)
const coAo = (y, m, them = '') => doi(() => mien(`M0.6 ${y}L14 ${y - 7}L19 ${y + 1.5}L8 ${y + 9.5}Z`, m, `stroke="${m}" stroke-width="1.6" stroke-linejoin="round" ${them}`))
const ria = (y, m) => mien(`M0 ${y}C-3.500 ${y - 5}-12 ${y - 6}-17.500 ${y - 1}C-20.500 ${y + 2}-24 ${y + 2.500}-27 ${y}C-26 ${y + 8}-17 ${y + 11.500}-9.500 ${y + 8.500}C-5 ${y + 6.800}-1.500 ${y + 4.500} 0 ${y + 3.200}C1.500 ${y + 4.500} 5 ${y + 6.800} 9.500 ${y + 8.500}C17 ${y + 11.500} 26 ${y + 8} 27 ${y}C24 ${y + 2.500} 20.500 ${y + 2} 17.500 ${y - 1}C12 ${y - 6} 3.500 ${y - 5} 0 ${y}Z`, m)
/** Váy chữ A, gấu lượn ba múi. */
const vay = (y, r0, r1, day = -8) => `M${-r0} ${y}Q0 ${y + 11} ${r0} ${y}L${r0 + 0.5} ${y + 9}C${r0 + 3} ${y + 17} ${r1 - 3} ${day - 13} ${r1} ${day - 2}Q${r1 * 0.68} ${day + 5.500} ${r1 * 0.34} ${day + 1.500}Q0 ${day + 6.500} ${-r1 * 0.34} ${day + 1.500}Q${-r1 * 0.68} ${day + 5.500} ${-r1} ${day - 2}C${-r1 + 3} ${day - 13} ${-r0 - 3} ${y + 17} ${-r0 - 0.5} ${y + 9}Z`
/** Đường eo của váy. */
const eo = (y, r0, m, w = 2.4) => vach(`M${-r0 - 0.3} ${y + 10}Q0 ${y + 20} ${r0 + 0.3} ${y + 10}`, m, w)
const chamBi = (m, l) => l.map(([x, y, r = 2.7]) => cham(x, y, r, m)).join('')
/** Nơ hai cánh, tâm ở 0,0. */
const no = (z, m, nut, vien = '') => `<g transform="scale(${z})">${mien('M-1 0C-7-13.500-23-15.500-24.500-4C-25.500 7.500-20 13-12 10.500C-7 9-3 4.500-1 0Z', m, vien)}${mien('M1 0C7-13.500 23-15.500 24.500-4C25.500 7.500 20 13 12 10.500C7 9 3 4.500 1 0Z', m, vien)}${cham(0, 0, 5.2, m, `stroke="${nut}" stroke-width="2"`)}</g>`
const kinh = (x, y, r, m) => [-1, 1].map((s) => `<circle cx="${s * x + 0.3}" cy="${y}" r="${r}" fill="none" stroke="${m}" stroke-width="2.3"/>`).join('') + vach(`M${r - x + 0.6} ${y - 1}Q0 ${y - 3} ${x - r} ${y - 1}`, m, 2.3)
const matCuoi = (x, y, r, m, net) => cham(x, y, r, m) + cham(x - r * 0.34, y - r * 0.2, r * 0.13, net) + cham(x + r * 0.34, y - r * 0.2, r * 0.13, net) + vach(`M${x - r * 0.48} ${y + r * 0.2}Q${x} ${y + r * 0.78} ${x + r * 0.48} ${y + r * 0.2}`, net, r * 0.18)
const chuAo = (c, y, co, m) => `<text x="0" y="${y}" text-anchor="middle" font-size="${co}" fill="${m}" class="ao">${c}</text>`
/** Kẹo mút: cán nằm trong tay, viên kẹo có một đường xoáy. */
const keoMut = (m, xoay, can) => vach('M0 7L0-21', can, 2.8) + cham(0, -30, 11.5, m) + vach('M0-30C2-33.500 6-31 4.500-27.500C2.500-23-5-24.500-5.500-30.500C-6-37 3-39.500 7.500-35', xoay, 2.3)
const ao = (y, m) => mien(`M-70 ${y}Q0 ${y + 8} 70 ${y}V12H-70Z`, m)

/* ---------- Bộ nhân vật ---------- */
const NHAN_VAT = {
  bo: {
    ten: 'Mực bố', cao: 1, than: { w: 1.08, h: 1, seed: 31 }, mat: { y: -63 }, vai: [24, -42],
    tay: { mau: { ao: M.cham, cuon: M.trang } },
    mon: (k) => k === 'do'
      ? [{ lop: 'than', thu: 1, goc: [0, -38], lac: 1.6, ve: caVat(-37, SON, MUC) }, { lop: 'mat', thu: 0, goc: [0, -50], ve: ria(-52, GIAY) }]
      : [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-46, M.cham) + mien('M-13-43L0-10L13-43Z', M.trang) + vach('M-15-44L-0.500-9L15-44', M.chamDam, 2.6) }, { lop: 'than', thu: 1, goc: [0, -40], ve: coAo(-38.5, M.trang) }, { lop: 'than', thu: 1, goc: [0, -38], lac: 1.6, ve: caVat(-37, M.son, M.trang) }, { lop: 'mat', thu: 2, goc: [0, -50], ve: ria(-53, M.de) }],
  },
  me: {
    ten: 'Mực mẹ', cao: 0.93, than: { w: 1, h: 0.98, seed: 35 }, mat: { y: -62 }, vayGoc: [59, -92], vai: [26, -47], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => {
      const mau = k === 'mau', toc = mau ? M.nau : MUC, tocVe = 'M-1-129C-15-127-28-116-37-103C-44-92-42-82-40-73C-38-62-40-54-44-49C-47-46-50-45.500-53-46.500C-50-38-40-34-33-38C-26-43-25-52-25-62C-25-70-26-76-22-82C-15-88-5-92 5-100C9-91 17-86 22-81C26-76 25-70 25-62C25-52 26-43 33-38C40-34 50-38 53-46.500C50-45.500 47-46 44-49C40-54 38-62 40-73C42-82 44-92 37-103C28-116 14-128-1-129Z'
      return [{ lop: 'than', thu: 0, goc: [0, -44], dai: 0.01, vien: 1, ve: mien(vay(-48, 32, 49), mau ? M.tia : SON) + eo(-48, 32, mau ? '#6b3660' : GIAY) }, { lop: 'truoc', thu: 1, goc: [0, -110], xien: 0.7, vien: 1, ve: mien(tocVe, toc, mau ? '' : vienGiay(3.4)) + vach('M-34-86C-35-74-31-60-37-47M34-86C35-74 31-60 37-47M-20-96C-13-101-4-104 3-111', mau ? '#5c301a' : GIAY, 1.6) }]
    },
  },
  ong: {
    ten: 'Mực ông', cao: 0.92, than: { w: 1.02, h: 0.95, seed: 39 }, mat: { y: -63, x: 12 }, vai: [22, -40], xien: -5, tuThe: { P: 'chong' },
    tay: { mau: { ao: M.dat } },
    mon: (k) => {
      const mau = k === 'mau', rau = mau ? M.bac : GIAY
      return [...(mau ? [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-44, M.dat) }, { lop: 'truoc', thu: 1, goc: [0, -90], vien: 1, ve: doi(() => mien('M20-108C27-107 34-101 37-94C41-91 41-86 37-85C40-81 37-77 33-78C32-73 26-73 23.500-78C26-88 25-99 20-108Z', M.bac)) }] : []),
        { lop: 'mat', thu: 2, goc: [0, -50], lac: 0.5, theo: 0.7, ve: mien('M0-52C-6-56-16-55-22-51C-27-43-24-30-17-22C-13-17-10-15-8-9C-6-10-4-9-1-4C2-9 5-10 7-9C10-15 13-17 17-22C24-30 27-43 22-51C16-55 6-56 0-52Z', rau) + vach('M-9-38Q-9-27-4-20M8-39Q9-28 4-19M0-44Q-1-38 0-32', mau ? M.bacDam : MUC, 1.7) },
        { lop: 'mat', thu: 1, goc: [0, -63], theo: 0.75, ve: kinh(12, -63, 9, mau ? M.nghe : GIAY) + vach('M-13-79Q-7-82.500-1-80M3-80Q8-82.500 14-79M-8-87Q1-90.500 9-87', mau ? '#8b8375' : GIAY, 1.8) },
        { lop: 'cam', thu: 3, goc: [46, -34], ve: vach('M46-1V-38C46-50 60-50 60-40', mau ? M.nghe : SON, 5) }]
    },
  },
  ba: {
    ten: 'Mực bà', cao: 0.82, than: { w: 1.2, h: 0.84, fin: 0.86, seed: 41 }, mat: { y: -55, x: 12 }, vayGoc: [52, -88], vai: [21, -36],
    tay: { mau: { ao: M.ngoc } },
    mon: (k) => {
      const mau = k === 'mau'
      return [...(mau ? [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-41, M.ngoc) + mien('M-11-46Q0-24 11-46Z', M.muc) + vach('M0-31V0', '#2b655e', 2) + [-26, -19.5].map((y) => cham(0, y, 2.1, M.trang)).join('') + vach('M-27-21H-14V-12M27-21H14V-12', '#2b655e', 2) }, { lop: 'sau', thu: 1, goc: [0, -100], lac: 0.5, vien: 1, ve: cham(1, -110.5, 9, M.bac) + vach('M-4-113Q1-108.500 6-113', M.bacDam, 1.6) }, { lop: 'truoc', thu: 1, goc: [0, -96], vien: 1, ve: doi(() => mien('M0-105.500C13-105 25-97 33-86C38-78 38-70 34-63C32-58 32-53 29.500-50C27.500-49 26.500-52 27-56C27.500-64 26-69 20-74C12-80 3-86 0-97Z', M.bac) + vach('M5-99C14-95 24-87 29-76M4-92C11-86 19-81 25-75', M.bacDam, 1.5)) + vach('M0-104.500V-97.500', M.bacDam, 1.8) + vach('M-5-104H6', M.nghe, 2.8) }]
        : [{ lop: 'than', thu: 0, goc: [0, -28], ve: [-31, -22].map((y) => cham(0, y, 2.4, GIAY)).join('') + vach('M-26-24Q-19-22.500-12-24M26-24Q19-22.500 12-24', GIAY, 2.2) }, { lop: 'truoc', thu: 1, goc: [0, -102], lac: 0.8, vien: 1, ve: cham(0, -110, 12, SON) }]),
        { lop: 'mat', thu: 2, goc: [0, -55], theo: 0.75, ve: kinh(12, -55, 9.4, mau ? M.nghe : GIAY) + vach('M-9-71Q0-75 9-71M-5.500-77.500Q0-80 5.500-77.500', mau ? '#8b8375' : GIAY, 1.7) }]
    },
  },
  anh: {
    ten: 'Mực anh', cao: 0.8, than: { w: 1, h: 0.93, seed: 43 }, mat: { y: -65, to: 1.05 }, vai: [21, -40],
    tay: { do: { ao: SON, ngan: 25, rong: [5.6, 5.8] }, mau: { ao: M.luc, ngan: 25, rong: [5.6, 5.8] } },
    mon: (k) => [{ lop: 'ao', thu: 0, goc: [0, -24], ve: ao(-53, k === 'mau' ? M.luc : SON) + mien('M-10-55Q0-42 10-55Z', MUC) }, { lop: 'than', thu: 1, goc: [0, -28], ve: chuAo('brother', -34.5, 13, k === 'mau' ? M.kem : GIAY) + matCuoi(0, -23.5, 7, k === 'mau' ? M.nghe : GIAY, k === 'mau' ? M.muc : SON) }],
  },
  chi: {
    ten: 'Mực chị', cao: 0.78, than: { w: 0.97, h: 0.92, seed: 45 }, mat: { y: -63, to: 1.05 }, vai: [25, -49], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => {
      const mau = k === 'mau'
      return [{ lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-52, 31, 50), mau ? M.hong : SON) }, { lop: 'than', thu: 1, goc: [0, -28], ve: chuAo('sister', -30.5, 14, mau ? M.trang : GIAY) + matCuoi(0, -18.5, 7.2, mau ? M.nghe : GIAY, mau ? M.muc : SON) },
        { lop: 'truoc', thu: 2, goc: [15, -99], lac: 1, vien: 1, ve: `<g transform="translate(14 -102) rotate(18)">${no(1.02, mau ? M.hongNhat : MUC, mau ? M.hong : GIAY, mau ? '' : vienGiay(3.6))}</g>` }]
    },
  },
  emtrai: {
    ten: 'Mực em trai', cao: 0.56, than: { w: 1.06, h: 0.82, seed: 47, n: 4 }, mat: { y: -51, x: 12.5, to: 1.35 }, vayGoc: [62, -66], vai: [21, -33],
    tay: { mau: { ao: M.nghe, ngan: 21, rong: [5.4, 5.6] } },
    mon: (k) => {
      const mau = k === 'mau', mu = (m, n) => mien('M-30-74C-30-98-14-112 3-112C19-112 31-99 30-75C12-68-14-68-30-74Z', m, n) + mien('M27-84C42-85 55-78 59-70C59-66 55-65 50-66C40-69 22-68 8-69C6-76 14-84 27-84Z', m, n)
      return [...(mau ? [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-38, M.nghe) + matCuoi(0, -25, 7.8, M.trang, M.muc) }] : [{ lop: 'than', thu: 0, goc: [0, -23], ve: matCuoi(0, -23, 9, GIAY, MUC) }]),
        { lop: 'truoc', thu: 1, goc: [0, -80], lac: 0.7, vien: 1, ve: mu(mau ? M.cham : SON, '') + vach('M9-70C20-74 36-74 50-67', mau ? M.chamDam : GIAY, 1.8) + cham(2, -112, 3.4, mau ? M.chamDam : SON) }]
    },
  },
  emgai: {
    ten: 'Mực em gái', cao: 0.54, than: { w: 1.02, h: 0.8, seed: 49, n: 4 }, mat: { y: -50, x: 12, to: 1.35 }, vayGoc: [67, -62], vai: [21, -33], tayTruoc: 1, tuThe: { T: 'xoe', P: 'keo' },
    mon: (k) => {
      const mau = k === 'mau', bim = 'M24-74C32-79 43-74 46-63C48-54 47-44 41-37C36-35 34-41 34-47C33-55 27-62 24-74Z'
      return [{ lop: 'sau', thu: 1, goc: [0, -76], xien: 0.8, vien: 1, ve: doi(() => `<g transform="translate(${mau ? -3.5 : 0} 0)">${mien(bim, mau ? M.nau : MUC)}</g>`) }, ...(mau ? [{ lop: 'than', thu: 0, goc: [0, -34], vien: 1, ve: mien(vay(-38, 33.6, 46, -7), M.kem) + eo(-38, 33.6, M.hongNhat, 3) }, { lop: 'truoc', thu: 1, goc: [0, -80], vien: 1, ve: mien('M0-103C-14-102-26-90-33-80C-37-74-33-68-27-68C-20-72-12-76-2-84C8-76 20-72 27-68C33-68 37-74 33-80C26-90 14-102 0-103Z', M.nau) }] : []),
        { lop: 'truoc', thu: 2, goc: [0, -98], lac: 1.1, vien: 1, ve: `<g transform="translate(0 -101) rotate(-4)">${no(1.3, mau ? M.hong : SON, mau ? M.trang : GIAY)}</g>` },
        { lop: 'cam', thu: 3, tay: 'P', lac: 1.1, vien: 1, ve: `<g transform="rotate(8)">${keoMut(mau ? M.hongNhat : MUC, mau ? M.trang : GIAY, mau ? M.trang : MUC)}</g>` }]
    },
  },
  chu: {
    ten: 'Mực chú', cao: 0.97, than: { w: 0.92, h: 1.03, seed: 51 }, mat: { y: -66, x: 11 }, vai: [22, -44],
    tay: { mau: { ao: M.trang } },
    mon: (k) => k === 'do'
      ? [{ lop: 'than', thu: 0, goc: [0, -42], ve: coAo(-43, GIAY) + vach('M12-29H22V-20Q17-16 12-20Z', GIAY, 2) }, { lop: 'than', thu: 1, goc: [0, -42], lac: 1.6, ve: caVat(-42, SON, MUC) }]
      : [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-49, M.trang) + mien('M-70-25.500Q0-18.500 70-25.500V12H-70Z', M.cham) + vach('M13-39H22V-31Q17.500-28 13-31Z', '#cfc6b4', 1.8) }, { lop: 'than', thu: 1, goc: [0, -42], ve: coAo(-44, M.trang, 'style="stroke:#d8cfbd"') }, { lop: 'than', thu: 1, goc: [0, -42], lac: 1.6, ve: caVat(-43, M.son, M.trang) }],
  },
  co: {
    ten: 'Mực cô', cao: 0.9, than: { w: 0.98, h: 0.98, seed: 53 }, mat: { y: -64 }, vai: [26, -48], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => {
      const mau = k === 'mau'
      return [{ lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-50, 32, 50), mau ? M.cam : MUC) + eo(-50, 32, mau ? '#a94f22' : GIAY) + chamBi(mau ? M.kem : GIAY, [[-33, -17], [-18, -23], [-3, -18], [12, -23.5], [27, -17], [-25, -11.500, 2.2], [-11, -12.500, 2.2], [4, -11.500, 2.2], [19, -12.500, 2.2], [37, -12, 2.2]]) },
        { lop: 'truoc', thu: 1, goc: [0, -115], lac: 1, vien: 1, ve: `<g transform="translate(2 -116) rotate(6)">${no(1.02, mau ? M.son : SON, mau ? M.trang : GIAY)}</g>` }]
    },
  },
  di: {
    ten: 'Mực dì', cao: 0.84, than: { w: 1, h: 0.94, seed: 55 }, mat: { y: -61 }, vayGoc: [60, -84], vai: [26, -47], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => {
      const mau = k === 'mau', toc = 'M0-123C-16-122-29-112-37-98C-43-86-44-70-40-60C-37-53-28-53-25-60C-24-67-25-73-24-79C-10-77 8-82 16-92C18-86 21-82 24-79C25-73 24-67 25-60C28-53 37-53 40-60C44-70 43-86 37-98C29-112 16-122 0-123Z'
      return [{ lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-48, 32, 49), mau ? M.lam : SON) + eo(-48, 32, mau ? '#41729a' : GIAY) }, { lop: 'truoc', thu: 1, goc: [0, -104], xien: 0.4, vien: 1, ve: mien(toc, mau ? M.de : MUC, mau ? '' : vienGiay(3.4)) + vach('M-35-86C-38-78-38-71-35-65M35-86C38-78 38-71 35-65M-17-90C-6-91 6-96 13-104', mau ? '#8a5029' : GIAY, 1.5) }]
    },
  },
  bantrai: {
    ten: 'Bạn nhỏ trai', cao: 0.56, than: { w: 1, h: 0.84, seed: 57, n: 4 }, mat: { y: -52, x: 12, to: 1.35 }, vayGoc: [60, -70], vai: [21, -33],
    tay: { mau: { ao: M.trang, ngan: 21, rong: [5.4, 5.6] } },
    mon: (k) => {
      const mau = k === 'mau', toc = 'M-31-78C-34-88-26-94-28-104C-18-101-16-108-10-117C-5-109 4-109 11-118C14-108 20-104 29-106C26-97 34-89 31-78C22-84 12-80 4-85C-6-79-20-84-31-78Z'
      return [...(mau ? [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-38, M.trang) }] : []), { lop: 'truoc', thu: 1, goc: [0, -84], vien: 1, ve: mien(toc, mau ? '#5a3a24' : MUC, mau ? '' : vienGiay(3.2)) },
        { lop: 'than', thu: 2, goc: [0, -36], lac: 1, ve: mien('M-29-40Q0-27 29-40L30-34Q16-26 5-26L12-11L1-19L-10-11L-5-26Q-17-26-30-34Z', mau ? M.son : SON, `stroke="${mau ? M.son : SON}" stroke-width="2" stroke-linejoin="round"`) + cham(0, -28, 3.6, mau ? M.son : SON, `stroke="${mau ? M.trang : GIAY}" stroke-width="1.7"`) }]
    },
  },
  bangai: {
    ten: 'Bạn nhỏ gái', cao: 0.56, than: { w: 1.04, h: 0.82, seed: 59, n: 4 }, mat: { y: -51, x: 12, to: 1.35 }, vayGoc: [62, -70], vai: [22, -34], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => {
      const mau = k === 'mau', bui = mau ? '#5a3a24' : MUC
      return [{ lop: 'sau', thu: 1, goc: [0, -96], lac: 1, vien: 1, ve: mien('M-4-94C-6-104-20-108-27-105C-25-114-12-119-5-114C-6-122-2-129 1-132C4-129 8-122 6-114C13-119 26-114 28-105C21-108 7-104 5-94Z', bui) }, { lop: 'than', thu: 0, goc: [0, -34], vien: 1, ve: mien(vay(-39, 34, 47, -7), mau ? M.ngoc : SON) + eo(-39, 34, mau ? M.kem : GIAY) }, { lop: 'truoc', thu: 2, goc: [0, -96], vien: 0, ve: vach('M-5-96H6', mau ? M.ngoc : GIAY, 4.4) },
        ...(mau ? [{ lop: 'truoc', thu: 1, goc: [0, -84], vien: 1, ve: mien('M0-105C-15-104-27-91-34-80C-36-74-32-70-27-71C-16-78 16-78 27-71C32-70 36-74 34-80C27-91 15-104 0-105Z', bui) }] : [])]
    },
  },
  muc: { ten: 'Mực', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -52, x: 12.5 }, mon: () => [] },
  anhay: {
    ten: 'Mực anh ấy', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -62, x: 12 }, vai: [21, -41],
    tay: { do: { ao: SON }, mau: { ao: M.lam } },
    mon: (k) => { const n = k === 'mau' ? M.trang : GIAY, a = k === 'mau' ? M.lam : SON; return [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-47, a) }, { lop: 'than', thu: 1, goc: [0, -42], ve: mien('M-9-44L0-31L9-44Z', MUC) + coAo(-43, n) + vach('M0-31V-19.500', n, 1.8) + [-28, -21.5].map((y) => cham(4.6, y, 1.7, n)).join('') }] },
  },
  coay: {
    ten: 'Mực cô ấy', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -62, x: 12 }, vai: [26, -47], tayTruoc: 1, tuThe: { T: 'xoe', P: 'xoe' },
    mon: (k) => [{ lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien(vay(-49, 32.5, 51), k === 'mau' ? M.hong : SON) + eo(-49, 32.5, k === 'mau' ? M.trang : GIAY) }],
  },
  ngai: {
    ten: 'Mực ngài', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -63, x: 12 }, vai: [22, -42],
    tay: { mau: { ao: '#46505c', cuon: M.trang } },
    mon: (k) => k === 'do'
      ? [{ lop: 'than', thu: 0, goc: [0, -40], ve: vach('M-22-44L-2-9L-6-3M22-44L2-9L6-3', GIAY, 2.2) + vach('M15-31L23-33', GIAY, 2.2) }, { lop: 'than', thu: 0, goc: [0, -40], ve: coAo(-41, GIAY) }, { lop: 'than', thu: 1, goc: [0, -40], lac: 1.4, ve: caVat(-40, SON, MUC) }]
      : [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-47, '#46505c') + mien('M-13-43L0-10L13-43Z', M.trang) + vach('M-15-44L-0.500-9L15-44', '#323a44', 2.8) + mien('M17-34L25-36L25-31L18-30Z', M.trang) }, { lop: 'than', thu: 1, goc: [0, -40], ve: coAo(-42, M.trang) }, { lop: 'than', thu: 1, goc: [0, -40], lac: 1.4, ve: caVat(-41, M.son, M.trang) }],
  },
  /* Chó có viền thân riêng, không tay, không chân tua. Đuôi tự vẫy. */
  cho: {
    ten: 'Chó', cao: 0.52, tay: false, mau: { mau: '#c07f35' }, mat: { giua: -18, x: 9.5, y: -54, to: 1.1 },
    than: { w: 1, h: 0.58, seed: 61, n: 0, D: outline([[-18, -73], [-4, -70], [4, -60], [6, -48], [16, -44], [28, -43], [37, -34], [38, -18], [37, -5], [34.5, 0, 0.7], [28, 0, 0.7], [26.5, -5], [25.5, -11], [23.5, -5], [22, 0, 0.7], [15.5, 0, 0.7], [14, -6], [11, -15], [4, -15], [3.5, -5], [1.5, 0, 0.7], [-5, 0, 0.7], [-6.5, -5], [-7.5, -11], [-9, -5], [-10.5, 0, 0.7], [-17, 0, 0.7], [-18.5, -6], [-19, -20], [-22, -30], [-32, -33], [-40, -42], [-41, -54], [-34, -68]]) },
    mon: (k) => {
      const mau = k === 'mau', tai = mau ? '#8a4f22' : MUC, vt = mau ? '' : vienGiay(3.2)
      return [{ lop: 'sau', thu: 0, goc: [33, -36], vien: 1, ve2: (t) => S(t * 11) * 15, ve: mien('M28-34C38-33 44-40 45-50C46-58 53-61 55-55C57-44 49-26 34-26Z', MUC) },
        { lop: 'mat', thu: 1, goc: [-18, -42], theo: 0.9, ve: `<ellipse cx="-18" cy="-41.500" rx="11.500" ry="7.800" fill="${mau ? M.kem : GIAY}"/><ellipse cx="-18" cy="-45.500" rx="4.200" ry="3.100" fill="${M.muc}"/>` + vach('M-18-42.500V-38.500', M.muc, 1.6) },
        { lop: 'mat', thu: 1, goc: [-36, -66], theo: 0.35, lac: 0.9, vien: 1, ve: mien('M-30-71C-41-75-51-64-52-53C-53-43-46-37-41-41C-36-45-38-54-32-60C-28-64-26-69-30-71Z', tai, vt) }, { lop: 'mat', thu: 1, goc: [0, -66], theo: 0.35, lac: 0.9, vien: 1, ve: mien('M-6-71C5-75 15-64 16-53C17-43 10-37 5-41C0-45 2-54-4-60C-8-64-10-69-6-71Z', tai, vt) },
        { lop: 'than', thu: 2, goc: [-10, -30], ve: vach('M-21.500-29.500Q-7-22 6.500-34', mau ? M.son : SON, 5.4) + cham(-8, -22.500, 3.6, mau ? M.nghe : GIAY, `stroke="${mau ? M.son : SON}" stroke-width="1.6"`) }]
    },
  },
}

/* ---------- Đồ mặc thêm, cầm thêm theo cảnh: phủ lên đúng nhân vật ấy, món nhận diện vẫn giữ nguyên ---------- */
const DO_THEM = {
  /** sach P son: quyển sách đóng, bìa quay ra ngoài, cầm trong tay phải. Màu là tên trong MAU_SAC (bỏ trống là son). Thêm chữ co ở cuối là sách cổ đóng chỉ. Hợp với tư thế tay cam hoặc keo. */
  sach: (k, tay = 'P', mau = 'son', co) => {
    const bia = k === 'mau' ? M[mau] : SON, giay = k === 'mau' ? M.trang : GIAY, s = tay === 'P' ? 1 : -1
    return [{ lop: 'cam', thu: 3, tay, lac: 0.35, vien: 1, ve: `<g transform="rotate(${s * 7}) translate(${s * 2} -5)">`
      + mien('M-13.500-20L16.500-20.500L16.800 17.500L-13 18Z', giay, `stroke="${giay}" stroke-width="2" stroke-linejoin="round"`) + vach('M15.800-17V14.500', k === 'mau' ? '#cfc6b4' : MUC, 1.3)
      + mien('M-15-21.500Q-1-22.600 13-21.800L13.600 15Q0 14.300-14.600 15.400Z', bia, `stroke="${bia}" stroke-width="2.4" stroke-linejoin="round"`)
      + (co ? mien('M1.500-18.500L9.500-18.800L9.700 0L1.700 .3Z', giay) + vach('M-10.500-21.500V15M-15.500-14H-10.500M-15.500-3H-10.500M-15.500 8H-10.500', giay, 1.5) : vach('M-10.300-21V14.500', giay, 1.6) + vach('M-4.500-11.500H8M-2-5.500H5.500', giay, 2.4))
      + `</g>` + mien(`M${-s * 6} 8C${-s * 9} 3 ${-s * 5}-2 ${s * 1}-2.500C${s * 4.500}-2.500 ${s * 4.500} 1.500 ${s * 1.500} 2.800C${-s * 1} 4 ${-s * 2} 6 ${-s * 3} 9Z`, 'var(--muc)') }]
  },
  /** keoholo P: xiên kẹo hồ lô trong tay phải. */
  keoholo: (k, tay = 'P') => [{ lop: 'cam', thu: 3, tay, lac: 1.1, vien: 1, ve: `<g transform="rotate(${tay === 'P' ? 8 : -8})">` + vach('M0 8V-52', k === 'mau' ? M.nghe : MUC, 2.6) + [-15, -28.5, -42].map((y, i) => cham(i % 2 ? 0.5 : -0.3, y, 7.6, k === 'mau' ? M.son : SON) + vach(`M-3.800 ${y - 1.5}Q-3 ${y - 4.500} 0 ${y - 4.800}`, k === 'mau' ? '#f0a08c' : GIAY, 1.8)).join('') + '</g>' }],
  /** keomut P: kẹo mút trong tay phải. */
  keomut: (k, tay) => [{ lop: 'cam', thu: 3, tay, lac: 1.1, vien: 1, ve: `<g transform="rotate(${tay === 'P' ? 8 : -8})">${k === 'mau' ? keoMut(M.hongNhat, M.trang, M.trang) : keoMut(MUC, GIAY, MUC)}</g>` }],
}

/* ---------- Người nhà mặc đồ khác: vẫn dáng ấy, mắt ấy, tóc và màu áo ấy, chỉ thay bộ đồ ---------- */
{
  /** Vạt áo chéo kiểu cổ, bên này đè bên kia. y: mép trên của áo, r: nửa bề rộng cổ, day: chỗ vạt trên chạm đai lưng. */
  const vatCheo = (y, r, day, m, w) => mien(`M${-r} ${y}L${r} ${y}L0 ${day - 3}Z`, M.muc) + vach(`M${-r} ${y}Q${-r * 0.55} ${(y + day) / 2 - 1} 1 ${day - 3}`, m, w) + vach(`M${r} ${y}Q${r * 0.5} ${(y + day) / 2 - 1}${f(-r * 0.62)} ${day + 4}`, m, w)
  Object.assign(NHAN_VAT, {
    meco: { ...NHAN_VAT.me, ten: 'Mực mẹ cổ trang', tay: { mau: { ao: M.hongNhat, rong: [5.4, 9.6] } },
      mon: (k) => {
        const [vayMe, ...toc] = NHAN_VAT.me.mon(k)
        return [vayMe, { lop: 'than', thu: 0, goc: [0, -44], ve: mien('M-30-49Q0-38 30-49L34-29Q0-19-34-29Z', M.hongNhat) + vatCheo(-44.500, 15.500, -27, M.trang, 4.2) },
          { lop: 'than', thu: 1, goc: [0, -27], ve: mien('M-34.500-31Q0-20 34.500-31L36.500-22.500Q0-11-36.500-22.500Z', M.nghe) + mien('M-3-21L-9 1L-2.500-1L1 2.500L5-21Z', M.nghe, 'stroke="#b57f1f" stroke-width="1.2" stroke-linejoin="round"') + cham(1, -21.5, 4.2, M.trang, 'stroke="#b57f1f" stroke-width="1.600"') }, ...toc,
          { lop: 'truoc', thu: 2, goc: [0, -120], lac: 0.5, vien: 1, ve: vach('M-31-137L30-125', M.nghe, 3) + mien('M-17-124C-24-138-14-151 1-150C16-149 23-136 16-124C6-119-7-119-17-124Z', M.nau) + vach('M-9-143C-1-147 8-143 10-134', '#5c301a', 1.6) + mien('M-30-137C-37-143-44-138-41-132C-46-128-40-121-35-125C-30-121-25-127-28-131C-24-135-27-139-30-137Z', M.son) + cham(-34.5, -131, 2.8, M.nghe) },
          { lop: 'truoc', thu: 2, goc: [30, -125], lac: 1.8, vien: 1, ve: vach('M30-125V-111', M.nghe, 1.6) + cham(30, -124.500, 3.4, M.nghe) + cham(30, -109, 3.2, M.son) }]
      } },
    emtraico: { ...NHAN_VAT.emtrai, ten: 'Mực em trai cổ trang', tay: { mau: { ao: M.nghe, rong: [5.4, 8.4] } },
      mon: () => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-41, M.nghe) + vatCheo(-37.500, 13, -21.500, M.trang, 3.8) + mien('M-70-23.500Q0-17.500 70-23.500V-16Q0-10-70-16Z', M.cham) }, { lop: 'than', thu: 1, goc: [0, -16], ve: mien('M-2-17L-6-1L0-3L4-0.500L4-17Z', M.cham) + cham(1, -17, 3, M.trang) },
        { lop: 'truoc', thu: 1, goc: [0, -88], lac: 0.9, vien: 1, ve: mien('M-14-97C-19-109-11-119 1-119C13-119 20-109 14-97Z', '#5a3a24') + mien('M12-99C22-107 32-104 35-96C28-97 24-93 14-94Z', M.cham) + mien('M13-97C24-98 30-91 30-83C24-88 19-88 12-92Z', M.cham) + vach('M-14-96.500Q0-92.500 14-96.500', M.cham, 6) },
        { lop: 'truoc', thu: 1, goc: [0, -84], vien: 1, ve: mien('M0-101C-14-100-25-90-32-79C-34-73-30-70-26-72C-20-79-10-83 0-83C10-83 20-79 26-72C30-70 34-73 32-79C25-90 14-100 0-101Z', '#5a3a24') }] },
    anhco: { ...NHAN_VAT.anh, ten: 'Mực anh thư sinh', tay: { mau: { ao: M.luc, rong: [5.6, 9.4] } },
      mon: () => [{ lop: 'ao', thu: 0, goc: [0, -24], ve: ao(-53, M.luc) + vatCheo(-47.500, 15, -30, M.trang, 4.4) + mien('M-70-29Q0-22 70-29V-20Q0-13-70-20Z', '#3f6a35') }, { lop: 'than', thu: 1, goc: [0, -22], ve: mien('M-3-21L-8 2L-2-0.500L2 3L4-21Z', '#3f6a35') + cham(1, -21.5, 3.6, M.nghe) },
        { lop: 'sau', thu: 2, goc: [0, -108], lac: 1.4, xien: 0.8, vien: 1, ve: mien('M20-112C36-112 45-101 47-86C48-78 44-74 40-78C36-88 30-95 18-99Z', M.cham) + mien('M14-112C32-106 36-94 35-76C34-69 29-68 27-73C27-86 22-94 12-99Z', M.chamDam) },
        { lop: 'truoc', thu: 2, goc: [0, -96], lac: 0.4, vien: 1, ve: mien('M-25-93C-27-108-20-124-15-131Q0-137 16-131C21-122 27-107 25-93Q0-84-25-93Z', M.cham) + mien('M-26.500-99Q0-90 26.500-99L26-90Q0-81-26-90Z', M.chamDam) + mien('M0-101L6-93.500L0-86L-6-93.500Z', M.ngoc, `stroke="${M.trang}" stroke-width="1.600" stroke-linejoin="round"`) }] },
  })
}

/* ---------- Vật có mắt: đồ vật, cây cối do mực hoá thành ---------- */
/** Khai một vật vào NHAN_VAT. rong, cao tính theo đơn vị của mực (Mực bố cao 124, gốc toạ độ ở giữa chân, y âm là lên trên). D: viền thân, dùng outline([[x, y, độ mềm], …]).
    mat: { giua, x, y, to } chỗ đặt mắt. mon(kieu): các mảng và nét bung ra sau, cùng cú pháp với quần áo. them: mau, mauMat, tuThe… */
const vat = (ten, rong, cao, D, mat, mon, them = {}) => ({ ten, loai: 'vat', cao: cao / 124, tay: false, than: { D, n: 0, w: rong / 74, h: cao / 124, tam: -cao / 2 }, mat, mon, ...them })
/** Hơi nóng: n sợi lượn bay lên từ (x0…x1, y). Trả về một món đồ để đặt vào mon(). */
const hoiNong = (k, { x0 = -20, x1 = 20, y = -100, n = 3, cao = 30, thu = 3, w = 3.4, mau } = {}) => ({
  lop: 'sau', thu, goc: [(x0 + x1) / 2, y], ve: '<path/>'.repeat(n).replaceAll('<path', `<path fill="none" stroke="${mau ?? (k === 'mau' ? '#fffdf6' : MUC)}" stroke-width="${w}" stroke-linecap="round"`),
  song: (g, t) => [...g.children].forEach((e, i) => {
    // Sợi hơi đứng một chỗ, sóng chạy dọc lên, dài ngắn thay phiên nhau.
    const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1), l = cao * (0.78 + 0.22 * S(t * 1.5 + i * 2.1)) * (i % 2 ? 1 : 0.82), P = (j) => `${f(x + S(j * 0.66 - t * 2.6 + i * 1.7) * (0.8 + j * 0.42))} ${f(y - (l * j) / 8)}`
    let d = 'M' + P(0); for (let j = 1; j < 8; j++) { const [ax, ay] = P(j).split(' '), [bx, by] = P(j + 1).split(' '); d += `Q${ax} ${ay} ${f((+ax + +bx) / 2)} ${f((+ay + +by) / 2)}` } e.setAttribute('d', d)
  }),
})
