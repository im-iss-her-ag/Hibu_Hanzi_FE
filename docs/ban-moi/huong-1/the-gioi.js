/* THẾ GIỚI: chữ nào đã thuộc thì thứ ấy sống trong cảnh. Mọi thứ đứng yên là ảnh vẽ sẵn (hinh.js),
   chỉ dời và phóng bằng transform, nên không phải vẽ lại mỗi khung hình. */
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)]
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild }
const cho = (ms) => new Promise((r) => setTimeout(r, ms))
const HOI = new URLSearchParams(location.search)
const TINH = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Chia bài: vùng đất này gồm 5 điểm dừng, mỗi điểm 3 chữ ---------- */
const BAI = [
  { ten: 'Bầu trời', chu: ['日', '月', '云'] },
  { ten: 'Non nước', chu: ['山', '水', '草'] },
  { ten: 'Khu vườn', chu: ['树', '花', '猫'] },
  { ten: 'Bạn nhỏ', chu: ['鱼', '狗', '鸟'] },
  { ten: 'Đổi trời', chu: ['雨', '星', '马'] },
]
/** Âm Hán Việt, nghĩa và tên tệp âm đọc (đối chiếu với từ điển của app). */
const TU = {
  日: ['rì', 'nhật', 'mặt trời', 'ri4'], 月: ['yuè', 'nguyệt', 'mặt trăng', 'yue4'], 云: ['yún', 'vân', 'mây', 'yun2'],
  山: ['shān', 'sơn', 'núi', 'shan1'], 水: ['shuǐ', 'thuỷ', 'nước', 'shui3'], 草: ['cǎo', 'thảo', 'cỏ', 'cao3'],
  树: ['shù', 'thụ', 'cây', 'shu4'], 花: ['huā', 'hoa', 'bông hoa', 'hua1'], 猫: ['māo', 'miêu', 'con mèo', 'mao1'],
  鱼: ['yú', 'ngư', 'con cá', 'yu2'], 狗: ['gǒu', 'cẩu', 'con chó', 'gou3'], 鸟: ['niǎo', 'điểu', 'con chim', 'niao3'],
  雨: ['yǔ', 'vũ', 'mưa', 'yu3'], 星: ['xīng', 'tinh', 'ngôi sao', 'xing1'], 马: ['mǎ', 'mã', 'con ngựa', 'ma3'],
}
const docAm = (c) => { try { new Audio(`huong-1/am/${TU[c][3]}.mp3`).play().catch(() => {}) } catch { /* trình duyệt chưa cho phát */ } }
const baiCua = (c) => BAI.findIndex((b) => b.chu.includes(c))

/* ---------- Ai đứng đâu: [hình, x, chân y, cao] cho màn dọc (cao theo bề ngang) và màn ngang (cao theo bề cao) ---------- */
const CHO = {
  日: [{ hinh: 'mattroi', doc: [.82, .212, .19], ngang: [.815, .255, .165], lop: 'troi', loai: 'troi' }],
  月: [{ hinh: 'mattrang', doc: [.575, .183, .078], ngang: [.585, .165, .07], lop: 'troi', loai: 'trang' }],
  云: [{ hinh: 'dammay', doc: [.2, .252, .1], ngang: [.345, .2, .09], lop: 'troi', loai: 'may' }, { hinh: 'dammay', doc: [.86, .292, .065], ngang: [.93, .33, .06], lop: 'troi', loai: 'may' }],
  山: [{ hinh: 'nuitrai', doc: [.13, .435, .13], ngang: [.105, .49, .125], lop: 'xa' }, { hinh: 'nuiphai', doc: [.44, .43, .24], ngang: [.315, .49, .23], lop: 'xa' }, { hinh: 'nuigiua', doc: [.285, .44, .44], ngang: [.225, .50, .38], lop: 'xa' }],
  水: [{ hinh: 'giotnuoc', doc: [.875, .536, .095], ngang: [.315, .605, .08], loai: 'noi' }],
  草: [{ hinh: 'khomco', doc: [.08, .632, .095], ngang: [.355, .665, .08] }, { hinh: 'khomco', doc: [.93, .585, .08], ngang: [.06, .93, .115] }, { hinh: 'khomco', doc: [.09, .862, .12], ngang: [.755, .93, .095] }, { hinh: 'khomco', doc: [.93, .77, .1], ngang: [.945, .80, .09] }],
  树: [{ hinh: 'caytao', doc: [.215, .737, .43], ngang: [.42, .77, .37] }],
  花: [{ hinh: 'hoatrang', doc: [.665, .70, .125], ngang: [.548, .748, .115] }, { hinh: 'hoahong', doc: [.775, .708, .19], ngang: [.59, .754, .165] }, { hinh: 'hoatim', doc: [.89, .722, .14], ngang: [.63, .768, .12] }],
  猫: [{ hinh: 'conmeo', doc: [.70, .787, .21], ngang: [.675, .875, .17] }],
  鱼: [{ hinh: 'conca', doc: [.53, .556, .09], ngang: [.115, .755, .07], loai: 'ca' }],
  狗: [{ hinh: 'cho', doc: [.635, .875, .11], ngang: [.79, .815, .10] }],
  鸟: [{ hinh: 'conchim', doc: [.165, .845, .135], ngang: [.815, .60, .1] }],
  雨: [{ hinh: 'mayxam', doc: [.57, .262, .09], ngang: [.69, .2, .09], lop: 'troi', loai: 'mua' }],
  星: [{ hinh: 'saovang', doc: [.66, .128, .06], ngang: [.47, .12, .06], lop: 'troi' }],
  马: [{ hinh: 'conngua', doc: [.87, .625, .15], ngang: [.925, .655, .15] }],
}
/** Mực đứng ở điểm dừng đang học: lệch so với điểm dừng một chút cho chân đặt trên bệ đá. */
const chuMuc = () => { const [x, y] = BO_CUC[KIEU].moc[Math.min(TT.xong, 4)]; return KIEU === 'doc' ? [Math.min(x + .02, .865), y + .03, .2] : [x + .01, y + .035, .19] }
/** Mảng giấy trắng: chỗ chưa ai vẽ. [x, y, bán kính ngang (theo bề ngang), bán kính dọc (theo bề cao)] cho từng bài. */
const GIAY_TRANG = {
  doc: [null, null, [.5, .745, .52, .085], [.5, .838, .5, .04], null],
  ngang: [null, null, [.525, .805, .19, .11], [.79, .755, .11, .075], null],
}

/* ---------- Trạng thái ---------- */
const KHOA = 'hibu-huong1'
const docTT = () => { let t = {}; try { t = JSON.parse(localStorage.getItem(KHOA)) ?? {} } catch { /* file:// có thể chặn */ } return { xong: 2, ngu: ['山'], ...t } }
const TT = docTT(); if (HOI.has('xong')) { TT.xong = +HOI.get('xong'); TT.ngu = TT.xong ? ['山'] : [] }
const ghiTT = () => { try { localStorage.setItem(KHOA, JSON.stringify(TT)) } catch { /* không lưu được thì thôi */ } }
const thuoc = (c) => baiCua(c) < TT.xong

/* ---------- Ảnh ---------- */
const URI = {}
const anh = (svg) => (URI[svg] ??= 'data:image/svg+xml,' + encodeURIComponent(svg))

/* Mực đồng hành: đúng dáng Khối màu trong app (src/companion), một con, khăn đỏ, tay là xúc tu trơn. */
const MUC_SVG = (() => {
  const than = mantle({ w: 1, h: 1, fin: 1, seed: 7 }), tua = (a, b, c, w0, w1) => khucTua(a, b, c, (t) => w0 + (w1 - w0) * t)
  const chan = [-2, -1, 0, 1, 2].map((k) => { const x = k * 8.4; return tua([x, -30], [x * 1.06, -14], [x * 1.3, -4.4 - Math.abs(k) * .8], 5.3, 3.9) }).join('')
  const TAY = { dung: (s) => [[s * 21, -35], [s * 38, -32], [s * 41, -15]], vui: (s) => [[s * 23, -40], [s * 58, -48], [s * 47, -88]], chao: (s) => (s > 0 ? [[23, -42], [55, -42], [58, -82]] : [[-21, -35], [-38, -32], [-41, -15]]), lo: (s) => [[s * 21, -34], [s * 37, -24], [s * 26, -10]] }
  const MATM = { mo: '<circle r="4.3"/>', nham: '<path d="M-5 0Q0 4 5 0" fill="none"/>', vui: '<path d="M-5.2 2Q0-5 5.2 2" fill="none"/>', lo: '<circle r="5.6"/><circle r="2" fill="#1d1a16" stroke="none"/>' }
  const ve = (tay, mat) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -140 140 148" width="560" height="592"><g fill="#1d1a16">${[-1, 1].map((s) => `<path d="${tua(...TAY[tay](s), 4.2, 2.9)}"/>`).join('')}${chan.split('Z').filter(Boolean).map((d) => `<path d="${d}Z"/>`).join('')}<path d="${than}"/></g>
    <clipPath id="c"><path d="${than}" transform="translate(0 -66) scale(1.022 1.012) translate(0 66)"/></clipPath><path clip-path="url(#c)" d="M-60-52Q0-42 60-52V-40Q0-30-60-40Z" fill="#c93a2e"/><path d="M25-48 47-44 41.5-39.5 44.5-32.5 26-39Z" fill="#c93a2e" stroke="#c93a2e" stroke-width="2" stroke-linejoin="round"/>
    <g fill="#fffdf6" stroke="#fffdf6" stroke-width="3" stroke-linecap="round">${[[-11, -63], [11.6, -63.6]].map(([x, y]) => `<g transform="translate(${x} ${y})">${MATM[mat]}</g>`).join('')}</g></svg>`
  return { dung: ve('dung', 'mo'), nham: ve('dung', 'nham'), vui: ve('vui', 'vui'), chao: ve('chao', 'vui'), lo: ve('lo', 'lo') }
})()
const taoMuc = (lop = '') => h(`<div class="muc ${lop}" data-mat="dung"><i class="bong"></i><span class="tho">${Object.entries(MUC_SVG).map(([k, s]) => `<img class="m-${k}" src="${anh(s)}" alt="">`).join('')}</span></div>`)
function camMuc(m, mat, ms) { m.dataset.mat = mat; clearTimeout(m._t); if (ms) m._t = setTimeout(() => { m.dataset.mat = 'dung' }, ms) }

/** Một thứ trong cảnh: hộp đặt theo điểm chân, có bóng, thở và chớp mắt. */
function taoVat(ten, cx, cy, cao, { lop = 'button', nhan = '' } = {}) {
  const H_ = HINH[ten], s = cao / H_.h, w = H_.w * s
  const e = h(`<${lop} class="vat" ${lop === 'button' ? `type="button" aria-label="${nhan}"` : ''}><i class="bong"></i><span class="nhun"><span class="tho"><img class="mo" src="${anh(H_.mo)}" alt="" draggable="false"><img class="nham" src="${anh(H_.nham)}" alt="" draggable="false"></span></span></${lop}>`)
  e.style.cssText = `left:${(cx - H_.ax * s).toFixed(1)}px;top:${(cy - H_.ay * s).toFixed(1)}px;width:${w.toFixed(1)}px;height:${cao.toFixed(1)}px;--goc:${(H_.ax * s).toFixed(1)}px ${(H_.ay * s).toFixed(1)}px;--cx:${(H_.ax * s).toFixed(1)}px;--cy:${(H_.ay * s).toFixed(1)}px;--rong:${w.toFixed(1)}px`
  const tre = Math.random(); e.style.setProperty('--tre', `${(-tre * 6).toFixed(2)}s`); e.style.setProperty('--nhip', `${(2.8 + tre * 1.4).toFixed(2)}s`)
  return e
}
function nhay(e, cao = 26) {
  if (TINH) return
  ;($('.nhun', e) ?? $('.tho', e)).animate([{ transform: 'none' }, { transform: 'scale(1.14,.84)', offset: .16 }, { transform: `translateY(${-cao}px) scale(.9,1.12)`, offset: .45 }, { transform: 'translateY(0) scale(1.1,.9)', offset: .75 }, { transform: 'scale(.97,1.03)', offset: .88 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' })
}

/* ---------- Dựng thế giới ---------- */
let W = 0, H = 0, KIEU = 'doc', U = 0
const sang = $('#the-gioi'), may = $('#may-quay')
const GIO_NGAY = ['sang', 'trua', 'chieu', 'dem'], TEN_GIO = { sang: 'Buổi sáng', trua: 'Buổi trưa', chieu: 'Buổi chiều', dem: 'Ban đêm' }
let gioHienTai = HOI.get('gio') ?? (() => { const g = new Date().getHours(); return g >= 5 && g < 10 ? 'sang' : g >= 10 && g < 16 ? 'trua' : g >= 16 && g < 19 ? 'chieu' : 'dem' })()
const diem = ([x, y, c]) => [x * W, y * H, c * U]

function dungTheGioi({ moi = -1 } = {}) {
  W = sang.clientWidth; H = sang.clientHeight; KIEU = W / H > 1.05 ? 'ngang' : 'doc'; U = KIEU === 'doc' ? Math.min(W, H * .52) : Math.min(H, W * .66)
  document.documentElement.dataset.kieu = KIEU; document.documentElement.dataset.gio = gioHienTai
  const nen = veNen(W, H, KIEU)
  may.innerHTML = `<div class="tang" data-sau=".12"><div class="mat-troi-nen"></div>${nen.troi}</div><div class="tang" data-sau=".25">${nen.xa}</div><div class="tang" data-sau=".4">${nen.giua}</div><div class="tang t-dat" data-sau=".55">${nen.dat}</div><div class="tang t-truoc" data-sau="1">${nen.truoc}</div>`
  const [tTroi, tXa, , tDat] = $$('.tang', may), TANG = { troi: tTroi, xa: tXa, dat: tDat }
  may.classList.toggle('co-nuoc', thuoc('水'))

  /* Mảng giấy chưa vẽ */
  GIAY_TRANG[KIEU].forEach((g, i) => { if (!g || i < TT.xong && i !== moi) return; const [x, y, rx, ry] = g
    const e = h(`<svg class="giay-trang ${i === TT.xong || i === moi ? 'dang' : 'sau'}" data-bai="${i}" viewBox="-110 -110 220 220" preserveAspectRatio="none" aria-hidden="true"><path d="M-96-14C-100-66-62-90-20-84C6-108 58-100 72-70C104-62 108-20 92 8C108 46 78 88 36 82C10 104-40 100-58 76C-96 74-108 24-96-14Z"/></svg>`)
    e.style.cssText = `left:${(x - rx) * W}px;top:${(y - ry) * H}px;width:${rx * 2 * W}px;height:${ry * 2 * H}px`; tDat.append(e) })

  /* Sinh vật: xa trước gần sau */
  const ds = []
  for (const [c, l] of Object.entries(CHO)) for (const o of l) ds.push({ c, ...o })
  ds.sort((a, b) => a[KIEU][1] - b[KIEU][1])
  for (const o of ds) {
    const b = baiCua(o.c), da = b < TT.xong || b === moi, [x, y, cao] = diem(o[KIEU])
    if (!da && b !== TT.xong && o.lop === 'troi') continue // trời chỉ hiện thứ đã thuộc hoặc sắp học
    const e = taoVat(o.hinh, x, y, cao, { nhan: da ? `${o.c}, ${TU[o.c][2]}. Bấm để xem diễn` : `Chỗ trống của chữ học ở bài ${b + 1}` })
    e.dataset.c = o.c; if (o.loai) e.classList.add(o.loai)
    if (!da) e.classList.add('bong-ma', b === TT.xong ? 'sap' : 'xa-xoi')
    if (b === moi) e.classList.add('moc-chua')
    if (da && TT.ngu.includes(o.c) && moi < 0) { e.classList.add('ngu'); if (o.hinh === 'nuigiua') e.append(h('<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>')) }
    if (da && o.loai === 'mua') e.append(h(`<span class="mua-roi" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<i style="--x:${8 + i * 10.5}%;--t:${-(i * .37 % 1)}s"></i>`).join('')}</span>`))
    e.addEventListener('click', () => chamVat(e, o.c, da))
    ;(TANG[o.lop ?? 'dat']).append(e)
  }
  datTrang()

  /* Nước lấp lánh */
  if (thuoc('水')) { const q = layMau(BO_CUC[KIEU].song.p, 6)
    for (let i = 2; i < q.length - 2; i += 3) { const k = i / q.length, e = h('<i class="lap-lanh"></i>'); e.style.cssText = `left:${q[i][0] * W}px;top:${q[i][1] * H + (i % 2 ? 4 : -5) * (.4 + k)}px;width:${U * (.02 + k * .045)}px;--t:${-(i * .53 % 3)}s`; tDat.insertBefore(e, $('.vat', tDat)) } }

  /* Điểm dừng */
  BO_CUC[KIEU].moc.forEach(([x, y], i) => {
    const kieu = i < TT.xong ? 'roi' : i === TT.xong ? 'nay' : 'chua'
    const e = h(`<button type="button" class="moc ${kieu}" data-bai="${i}" aria-label="Bài ${i + 1}: ${BAI[i].ten}"><i></i><b>${kieu === 'roi' ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : i + 1}</b></button>`)
    e.style.cssText = `left:${x * W}px;top:${y * H}px;--co:${KIEU === 'doc' ? .55 + y * .6 : .5 + y * .7}`
    e.addEventListener('click', () => (i === TT.xong ? moBai() : bao(i < TT.xong ? `Bài ${i + 1} · ${BAI[i].ten}: ${BAI[i].chu.join(' ')} đã mọc` : `Bài ${i + 1} · ${BAI[i].ten}: học xong bài trước thì tới`, x * W, y * H)))
    tDat.append(e)
  })

  /* Mực */
  const m = taoMuc('o-canh'); datMuc(m); tDat.append(m)
  $('button', may) && m.addEventListener('click', () => { camMuc(m, 'chao', 1400); nhay(m, 22) })

  veHat(); veHud()
}
function datMuc(m, [x, y, c] = diem(chuMuc())) { const cao = c, s = cao / 148; m.style.cssText = `left:${x - 70 * s}px;top:${y - 140 * s}px;width:${140 * s}px;height:${cao}px;--goc:${70 * s}px ${140 * s}px` }

/** Mặt trời và mặt trăng đổi chỗ theo giờ. */
function datTrang() {
  const t = $('.vat.trang', may); if (!t) return
  const dem = gioHienTai === 'dem', [x, y, c] = diem(CHO.月[0][KIEU]), [sx, sy] = diem(CHO.日[0][KIEU])
  t.style.setProperty('--dx', dem ? `${sx - x - (KIEU === 'doc' ? 4 : 10)}px` : '0px'); t.style.setProperty('--dy', dem ? `${sy - y - U * .02}px` : '0px'); t.style.setProperty('--to', dem ? 1.75 : 1)
}

/* Hạt bay: ngày là cánh hoa và lá, đêm là đom đóm */
function veHat() {
  const k = $('#hat'); k.innerHTML = ''; if (TINH) return
  const dem = gioHienTai === 'dem', r = rand(7)
  for (let i = 0; i < (dem ? 18 : 9); i++) k.append(h(`<i class="${dem ? 'dom' : 'canh-hoa c' + (i % 3)}" style="left:${(r() * 100).toFixed(1)}%;top:${(dem ? 46 + r() * 42 : -4 - r() * 6).toFixed(1)}%;--t:${(-r() * 14).toFixed(1)}s;--d:${(dem ? 5 + r() * 5 : 12 + r() * 8).toFixed(1)}s;--x:${((r() - .5) * (dem ? 70 : 30)).toFixed(0)}${dem ? 'px' : 'vw'}"></i>`))
}

/* ---------- Bảng trên màn ---------- */
const SVG_GIO = {
  sang: '<circle cx="16" cy="19" r="7" fill="#f4b731"/><path d="M16 5v4M5 12l3 3M27 12l-3 3" stroke="#f4b731" stroke-width="3" stroke-linecap="round"/><path d="M3 24h26" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  trua: '<circle cx="16" cy="16" r="7" fill="#f4b731"/><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" stroke="#f4b731" stroke-width="3" stroke-linecap="round"/>',
  chieu: '<path d="M7 22a9 9 0 0 1 18 0z" fill="#e8622c"/><path d="M3 22h26M9 28h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  dem: '<path d="M21 4a13 13 0 1 0 7 19A11 11 0 0 1 21 4z" fill="#f7d774"/>',
}
function veHud() {
  const hud = $('#hud'), bai = BAI[TT.xong], so = BAI.slice(0, TT.xong).reduce((a, b) => a + b.chu.length, 0), tong = BAI.reduce((a, b) => a + b.chu.length, 0)
  hud.innerHTML = `
  <header class="ten-vung"><h1>Thung lũng <span>Sông Xanh</span></h1>
    <div class="vach" role="img" aria-label="${so} trên ${tong} chữ đang sống">${BAI.map((b, i) => `<i class="${i < TT.xong ? 'du' : i === TT.xong ? 'nay' : ''}"></i>`).join('')}</div>
    <p><b>${so}</b> chữ đang sống ở đây</p></header>
  <div class="goc-phai">
    <button type="button" class="tron" id="nut-gio" aria-label="${TEN_GIO[gioHienTai]}. Bấm để đổi giờ"><svg viewBox="0 0 32 32">${SVG_GIO[gioHienTai]}</svg></button>
    <button type="button" class="tron" id="nut-ban-do" aria-label="Bản đồ các vùng đất"><svg viewBox="0 0 32 32"><path d="M3 7l8-3 10 4 8-3v20l-8 3-10-4-8 3z" fill="#7fb24a"/><path d="M11 4v20l10 4V8z" fill="#f2c14e"/><circle cx="21" cy="13" r="3.4" fill="#c93a2e"/></svg></button>
  </div>
  ${TT.ngu.length && TT.ngu.every(thuoc) ? `<button type="button" class="nhac" id="nut-on"><b lang="zh">${TT.ngu[0]}</b><span>đang ngủ gật<em>Đánh thức</em></span></button>` : ''}
  <div class="day">
    ${bai ? `<button type="button" class="bang-hoc" id="nut-hoc"><span class="bang-ten"><small>Bài ${TT.xong + 1}</small><strong>${bai.ten}</strong></span><span class="bang-chu" lang="zh">${bai.chu.map((c) => `<i>${c}</i>`).join('')}</span><span class="bang-di">Học<svg viewBox="0 0 24 24"><path d="M8 5l8 7-8 7"/></svg></span></button>`
      : `<div class="bang-hoc het"><span class="bang-ten"><small>Vùng đất này</small><strong>Đã sống trọn</strong></span><button type="button" id="nut-lai" class="bang-di">Làm lại</button></div>`}
    <div class="so-chu"><h2>Đã mọc</h2><div>${BAI.slice(0, TT.xong).flatMap((b) => b.chu).map((c) => `<button type="button" data-c="${c}"><b lang="zh">${c}</b><small>${TU[c][1]}</small></button>`).join('')}</div></div>
  </div>
`
  $('#nut-gio').onclick = () => { gioHienTai = GIO_NGAY[(GIO_NGAY.indexOf(gioHienTai) + 1) % 4]; document.documentElement.dataset.gio = gioHienTai; datTrang(); veHat(); veHud(); bao(TEN_GIO[gioHienTai], W - 70, 90) }
  $('#nut-ban-do').onclick = moBanDo
  if ($('#nut-on')) $('#nut-on').onclick = (e) => moOn(TT.ngu[0], e)
  if ($('#nut-hoc')) $('#nut-hoc').onclick = (e) => moBai(e)
  if ($('#nut-lai')) $('#nut-lai').onclick = datLai
  $$('.so-chu button').forEach((b) => (b.onclick = (e) => moXem(b.dataset.c, e)))
}
function datLai() { TT.xong = 2; TT.ngu = ['山']; ghiTT(); dungTheGioi() }

let tBao
function bao(chu, x, y) {
  $$('.bao').forEach((e) => e.remove()); const e = h(`<p class="bao" role="status">${chu}</p>`); $('#app').append(e)
  const w = e.offsetWidth; e.style.left = `${Math.max(12, Math.min(W - w - 12, x - w / 2))}px`; e.style.top = `${Math.max(12, y - e.offsetHeight - 16)}px`
  clearTimeout(tBao); tBao = setTimeout(() => e.remove(), 2200)
}
function chamVat(e, c, da) {
  const r = e.getBoundingClientRect(), x = r.left + r.width / 2
  if (!da) { bao(`Chỗ này còn trống. Bài ${baiCua(c) + 1} thì có`, x, r.top + r.height * .3); return }
  nhay(e); docAm(c); if (TT.ngu.includes(c)) return void moOn(c, { clientX: x, clientY: r.top + r.height / 2 })
  setTimeout(() => moXem(c, { clientX: x, clientY: r.top + r.height / 2 }), TINH ? 0 : 140)
}

/* ---------- Bản đồ: 53 nhóm nghĩa gom thành 12 vùng đất ---------- */
/* [tên, mô tả, các nhóm nghĩa (số thứ tự trong nhom-chu.md), số chữ, hình đại diện]. Cộng lại đủ 53 nhóm, 1500 chữ. */
const VUNG = [
  ['Thung lũng Sông Xanh', 'cây, con vật, trời đất', '5 7 18', 90, 'nuigiua caytao'],
  ['Nhà Mái Đỏ', 'gia đình, bạn bè, con người', '1 2 3 27', 88, 'ngoinha'],
  ['Góc Bếp Ấm', 'đồ ăn, bếp, ăn nói, việc nhà', '8 9 33 34', 97, 'noi'],
  ['Phòng Đầy Đồ', 'đồ đạc, quần áo, tiền của', '10 11 12 14 49', 109, 'ghe'],
  ['Phố Đông Vui', 'phố xá, xe, nghề, mua bán', '4 15 17 37 47', 90, 'xeoto'],
  ['Sân Trường', 'học hành, sách vở, đếm, đo', '6 13 36 45 52', 123, 'quyensach'],
  ['Đồi Chạy Nhảy', 'đi, đứng, tay làm', '28 29 30 31 32', 138, 'contho'],
  ['Suối Cảm Xúc', 'cơ thể, cảm giác, suy nghĩ', '16 24 26 35 43', 139, 'traitim'],
  ['Tháp Đồng Hồ', 'ngày tháng, thời gian, số lượng', '19 41 42', 89, 'dongho'],
  ['Cầu Bốn Hướng', 'phương hướng, màu, to nhỏ, tính chất', '20 21 22 23 25 48', 156, 'cauvom'],
  ['Rừng Đổi Thay', 'đổi thay, đối xử, quan hệ', '38 39 44 46 50', 184, 'caythong'],
  ['Trời Chữ Nối', 'trợ từ, từ nối, khái niệm', '40 51 53', 197, 'saovang'],
]
function moBanDo(ev) {
  const o = $('#ban-do')
  const hinh = (ds) => ds.split(' ').map((t) => { const q = HINH[t], k = Math.min(66 / q.h, (ds.includes(' ') ? 54 : 84) / q.w); return `<img src="${anh(q.mo)}" alt="" style="width:${(q.w * k).toFixed(0)}%;height:auto">` }).join('')
  o.innerHTML = `<button type="button" class="dong" aria-label="Đóng bản đồ">${DAU_X}</button><h2>12 vùng đất, 1500 chữ</h2><ol>${VUNG.map(([t, mo, , n, ds], i) => `<li class="${i ? 'khoa' : 'mo'}" style="--i:${i}"><span class="dao-o"><i class="dao"></i><span class="dao-hinh">${hinh(ds)}</span></span><strong>${t}</strong><small>${mo}</small><em>${i ? n + ' chữ' : `Đang ở đây · ${n} chữ`}</em></li>`).join('')}</ol><button type="button" class="lam-lai">Bản xem thử: làm lại từ đầu</button>`
  moLop(o, ev, 'var(--bien)'); $('.dong', o).onclick = () => dongLop(o)
  $('.lam-lai', o).onclick = () => dongLop(o, null, datLai)
}
const DAU_X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'

/* ---------- Chuyển cảnh: một vòng màu loang ra từ chỗ bấm, rồi màn mới hiện trong đó ---------- */
async function loang(x, y, mau, giua) {
  if (TINH) { giua(); return }
  const man = $('#man'), R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 8
  man.style.cssText = `display:block;left:${x - R}px;top:${y - R}px;width:${R * 2}px;height:${R * 2}px;background:${mau}`
  await man.animate([{ transform: 'scale(.02)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' }).finished
  giua(); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  await man.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished
  man.style.display = 'none'; man.getAnimations().forEach((a) => a.cancel())
}
const choBam = (ev) => (ev && ev.clientX ? [ev.clientX, ev.clientY] : [W / 2, H / 2])
const moLop = (o, ev, mau) => loang(...choBam(ev), mau, () => { o.hidden = false; capNhatNghi() })
const dongLop = (o, ev, truoc) => loang(...choBam(ev), 'var(--troi)', () => { truoc?.(); o.hidden = true; capNhatNghi() })
/** Thế giới bị che thì ngừng hoạt hoạ. */
const capNhatNghi = () => sang.classList.toggle('nghi', $$('.lop-phu:not([hidden])').some((e) => e.id !== 'ket'))

/* ---------- Thị sai theo chuột, ngón tay ---------- */
let pxCho = 0
addEventListener('pointermove', (e) => {
  if (TINH || pxCho || sang.classList.contains('nghi')) return
  pxCho = requestAnimationFrame(() => { pxCho = 0; const x = e.clientX / W - .5, y = e.clientY / H - .5
    for (const t of $$('.tang', may)) t.style.transform = `translate3d(${(-x * 30 * t.dataset.sau).toFixed(1)}px,${(-y * 10 * t.dataset.sau).toFixed(1)}px,0)` })
}, { passive: true })
let tDoi; addEventListener('resize', () => { clearTimeout(tDoi); tDoi = setTimeout(() => { if (sang.clientWidth !== W || Math.abs(sang.clientHeight - H) > 60) { dungTheGioi(); window.doiCo?.() } }, 180) })
