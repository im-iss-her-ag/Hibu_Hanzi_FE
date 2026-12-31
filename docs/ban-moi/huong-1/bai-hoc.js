/* BÀI HỌC: xem diễn → đố bằng cảnh và chữ → thứ vừa học mọc ra trong thế giới. */

/* Nền rạp của từng chữ: [màu giấy (hoặc đúng màu trời cảnh tự vẽ), ba màu lá trang trí, nền tối?] */
const RAP = {
  日: ['#a9d0e4', '#f2b632', '#f7d37a', '#e8803a'], 月: ['#54708f', '#2c4568', '#f4dc96', '#7f8fc4', 1], 云: ['#a9d0e4', '#fffdf6', '#7fb6d9', '#5a8fb8'],
  山: ['#e4ddc6', '#47656e', '#7ea0a0', '#8fb06a'], 水: ['#d3e9e6', '#3b86b8', '#5aa0d0', '#3b8279'], 草: ['#e3ebc6', '#47713a', '#80a765', '#b4c95a'],
  树: ['#e0eabd', '#3f7a3f', '#7fb04c', '#c9502f'], 花: ['#f8ddd6', '#d4607f', '#8a4a7c', '#f0a23a'], 猫: ['#f5e1b6', '#d0703a', '#3b8279', '#c93a2e'],
  鱼: ['#d2eaee', '#e27a35', '#3b8279', '#5aa0d0'], 狗: ['#f2e2c2', '#c28039', '#5b8a4c', '#c93a2e'], 鸟: ['#dcecf1', '#4d8cbf', '#f0a23a', '#3b8279'],
  雨: ['#c6d3d8', '#5a7a8c', '#8aa0a8', '#3b8279', 0], 星: ['#54708f', '#2c4568', '#f4c23a', '#7f8fc4', 1], 马: ['#efe4b9', '#9a5a30', '#b4a13f', '#c93a2e'],
}
const DAI_DIEN = { 日: 'mattroi', 月: 'mattrang', 云: 'dammay', 山: 'nuigiua', 水: 'giotnuoc', 草: 'khomco', 树: 'caytao', 花: 'hoahong', 猫: 'conmeo', 鱼: 'conca', 狗: 'cho', 鸟: 'conchim', 雨: 'mayxam', 星: 'saovang', 马: 'conngua' }
/** Chữ dễ nhầm để trộn vào ô chọn: [chữ, cách đọc, nghĩa]. */
const DE_NHAM = {
  日: [['目', 'mù', 'mắt'], ['白', 'bái', 'trắng']], 云: [['去', 'qù', 'đi'], ['会', 'huì', 'biết, sẽ']], 草: [['早', 'zǎo', 'sớm'], ['花', 'huā', 'hoa']],
  猫: [['苗', 'miáo', 'mạ non'], ['狗', 'gǒu', 'con chó']], 鸟: [['马', 'mǎ', 'con ngựa'], ['乌', 'wū', 'màu đen, quạ']], 马: [['鸟', 'niǎo', 'con chim'], ['妈', 'mā', 'mẹ']],
  树: [['村', 'cūn', 'làng'], ['对', 'duì', 'đúng']], 花: [['化', 'huà', 'biến hoá'], ['草', 'cǎo', 'cỏ']],
}
const CAI = { 日: 'mặt trời', 月: 'mặt trăng', 云: 'đám mây', 山: 'ngọn núi', 水: 'nước', 草: 'đám cỏ', 树: 'cái cây', 花: 'bông hoa', 猫: 'con mèo', 鱼: 'con cá', 狗: 'con chó', 鸟: 'con chim', 雨: 'đám mưa', 星: 'ngôi sao', 马: 'con ngựa' }
const LOA = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" fill="none"/></svg>'
const hatGiong = (n, xong, nay = -1) => `<div class="hat-giong" role="img" aria-label="${xong} trên ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < xong ? 'du' : i === nay ? 'nay' : ''}"><svg viewBox="0 0 28 28"><ellipse cx="14" cy="21" rx="9" ry="6" class="vo"/><path class="mam" d="M14 20V10M14 13C9 13 6 10 6 6C11 6 14 8 14 13ZM14 11C14 6 17 3 22 3C22 8 19 11 14 11Z"/></svg></i>`).join('')}</div>`

/* ================= 1. DIỄN ================= */
const manDien = $('#dien'), khau = $('.san-khau', manDien)
const SAN = {}
function taoSan(c) {
  if (SAN[c]) return SAN[c]
  const d = h(`<div class="san-cho" data-c="${c}"></div>`); khau.append(d)
  // Sân đo bề ngang bóng thoại nên phải nằm trong trang (ẩn bằng visibility, không phải display).
  const an = manDien.hidden; if (an) { manDien.hidden = false; manDien.style.visibility = 'hidden' }
  const san = new San(d, 'mau'); san.vao(c); san.ve({ u: 0, ta: 0 })
  if (an) { manDien.hidden = true; manDien.style.visibility = '' }
  return (SAN[c] = { d, san })
}
/** Dựng sẵn khi máy rảnh, để bấm là diễn ngay. */
function dungSan(ds) { const q = [...ds]; const tiep = () => { const c = q.shift(); if (!c) return; taoSan(c); (window.requestIdleCallback ?? setTimeout)(tiep, { timeout: 600 }) }; (window.requestIdleCallback ?? setTimeout)(tiep, { timeout: 900 }) }

let raf = 0, BD = null // buổi diễn đang mở
const laCanh = (x, y, goc, dai, mau) => `<path transform="translate(${x} ${y}) rotate(${goc}) scale(${dai / 100})" d="M0 0C30 -22 26 -76 0 -100C-26 -76 -30 -22 0 0Z" fill="${mau}"/>`
function trangTri(m1, m2, m3) {
  const goc = (lat) => `<svg class="goc ${lat}" viewBox="0 0 220 220" aria-hidden="true"><g>${laCanh(-6, 226, 14, 190, m1)}${laCanh(0, 228, 48, 205, m2)}${laCanh(-4, 222, 80, 150, m1)}${laCanh(16, 226, 30, 112, m3)}</g></svg>`
  const bay = Array.from({ length: 12 }, (_, i) => `<i style="left:${(i * 37 + 7) % 100}%;--t:${-(i * 1.13 % 7).toFixed(2)}s;--d:${7 + (i % 4) * 1.4}s;--m:${[m1, m2, m3][i % 3]};--co:${.6 + (i % 3) * .35}"></i>`).join('')
  const doi = `<svg class="doi-rap" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46C70 6 150 16 215 40C285 66 340 20 400 26V100H0Z" fill="${m2}" opacity=".26"/><path d="M0 72C90 40 170 82 260 66C320 54 370 50 400 62V100H0Z" fill="${m2}" opacity=".36"/></svg>`
  return `${doi}<div class="bay">${bay}</div>${goc('trai')}${goc('phai')}${goc('tren')}`
}
function chonChu(c) {
  const [nen, m1, m2, m3, toi] = RAP[c], w = CHU[c]
  manDien.style.setProperty('--rap', nen); manDien.toggleAttribute('data-toi', !!toi); manDien.toggleAttribute('data-troi', '日月云雨星'.includes(c))
  $('.trang-tri', manDien).innerHTML = trangTri(m1, m2, m3)
  for (const k in SAN) SAN[k].d.classList.remove('hien')
  const { d, san } = taoSan(c); d.classList.add('hien')
  const [py, hv, nghia] = TU[c] ?? [w.py, w.hv, w.n]
  $('.loi-dien', manDien).innerHTML = `<p class="am"><span class="py">${py}</span><span class="hv">${hv}</span><button type="button" class="loa" aria-label="Nghe đọc">${LOA}</button></p><h2>${[...nghia].map((k, i) => `<i style="--i:${i}">${k === ' ' ? '&nbsp;' : k}</i>`).join('')}</h2>`
  $('.loa', manDien).onclick = () => docAm(c)
  manDien.classList.remove('lo-nghia', 'het')
  BD.c = c; BD.san = san; BD.K = san.K; BD.T = 0; BD.doc = false; BD.truoc = 0
  cancelAnimationFrame(raf)
  if (TINH) { BD.chuTinh = false; veTinh(); return }
  raf = requestAnimationFrame(chayDien)
}
function veTinh() { BD.san.ve(BD.chuTinh ? { u: 0, ta: 0 } : { u: 1, ta: BD.K.yenAnh ?? 4.1 }); manDien.classList.add('lo-nghia', 'het'); $('.nut-lai-dien', manDien).textContent = BD.chuTinh ? 'Xem cảnh' : 'Xem chữ' }
function chayDien(ms) {
  const dt = BD.truoc ? Math.min(.05, (ms - BD.truoc) / 1000) : 0; BD.truoc = ms; BD.T += dt
  const K = BD.K, het = GIO.yen + GIO.chay + K.D + GIO.ve, T = Math.min(BD.T, het)
  BD.san.ve(gio(K, T))
  // Máy quay đẩy vào khi mực chảy thành hình, lùi ra khi về chữ.
  const z = muot((T - GIO.yen) / GIO.chay) - muot((T - het + GIO.ve) / GIO.ve)
  khau.style.transform = `scale(${(.9 + .1 * z + .025 * muot((T - GIO.yen - GIO.chay) / K.D) * z).toFixed(4)})`
  if (T > GIO.yen + GIO.chay + .7) { manDien.classList.add('lo-nghia'); if (!BD.doc) { BD.doc = true; docAm(BD.c) } }
  if (BD.T >= het) { manDien.classList.add('het'); return }
  raf = requestAnimationFrame(chayDien)
}
function khungDien(che, i, n) {
  $('.dau', manDien).innerHTML = `<button type="button" class="dong" aria-label="Đóng">${DAU_X}</button>${che === 'bai' ? hatGiong(n, i, i) : ''}<p>${che === 'bai' ? `Chữ mới ${i + 1}/${n}` : 'Diễn lại'}</p>`
  $('.chan', manDien).innerHTML = `<button type="button" class="phu nut-lai-dien">Xem lại</button><button type="button" class="chinh">${che === 'xem' ? 'Về thế giới' : i + 1 < n ? 'Chữ tiếp theo' : 'Đố nhé'}<svg viewBox="0 0 24 24"><path d="M8 5l8 7-8 7"/></svg></button>`
  $('.nut-lai-dien', manDien).onclick = () => { if (TINH) { BD.chuTinh = !BD.chuTinh; veTinh() } else chonChu(BD.c) }
  $('.dong', manDien).onclick = (e) => dongDien(e)
}
function dongDien(ev) { dongLop(manDien, ev, () => cancelAnimationFrame(raf)) }
function moXem(c, ev) {
  BD = { che: 'xem' }; khungDien('xem', 0, 1)
  loang(...choBam(ev), RAP[c][0], () => { manDien.hidden = false; capNhatNghi(); chonChu(c) })
  $('.chinh', manDien).onclick = (e) => dongDien(e)
}
function moBai(ev) {
  const bai = BAI[TT.xong]; if (!bai) return
  const buoc = (i, e) => {
    cancelAnimationFrame(raf); BD = { che: 'bai' }; khungDien('bai', i, bai.chu.length)
    $('.chinh', manDien).onclick = (e2) => (i + 1 < bai.chu.length ? buoc(i + 1, e2) : moDo(bai.chu, e2))
    loang(...choBam(e), RAP[bai.chu[i]][0], () => { manDien.hidden = false; capNhatNghi(); chonChu(bai.chu[i]) })
  }
  dungSan(bai.chu); buoc(0, ev)
}

/* ================= 2. ĐỐ ================= */
const manDo = $('#do')
const xao = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
function phong() {
  const w = W, hh = H, p = (d, m) => `<path d="${d}" style="fill:var(${m})"/>`, y = KIEU === 'doc' ? .47 : .56
  return `<svg viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true">
  ${p(`M0 ${hh * (y - .1)}Q${w * .2} ${hh * (y - .19)} ${w * .42} ${hh * (y - .09)}T${w} ${hh * (y - .13)}V${hh}H0Z`, '--xa')}
  ${p(`M0 ${hh * (y - .02)}Q${w * .3} ${hh * (y - .11)} ${w * .62} ${hh * (y - .03)}T${w} ${hh * (y - .05)}V${hh}H0Z`, '--giua')}
  ${p(`M0 ${hh * (y + .04)}Q${w * .5} ${hh * (y - .02)} ${w} ${hh * (y + .05)}V${hh}H0Z`, '--co')}
  ${p(`M0 ${hh * (y + .25)}Q${w * .35} ${hh * (y + .19)} ${w * .7} ${hh * (y + .27)}T${w} ${hh * (y + .25)}V${hh}H0Z`, '--co-gan')}</svg>`
}
function moDo(chu, ev, on = null) {
  cancelAnimationFrame(raf)
  const vong = on ? [{ kieu: 'cham', dich: on, ds: [on, ...BAI.slice(0, TT.xong).flatMap((b) => b.chu).filter((c) => c !== on && '水草树猫花'.includes(c)).slice(0, 2)] }]
    : [{ kieu: 'cham', dich: chu[0], ds: chu }, { kieu: 'cham', dich: chu[1], ds: chu }, { kieu: 'chon', dich: chu[2] }]
  let so = 0
  const ve = () => {
    const v = vong[so]
    manDo.dataset.kieu = v.kieu
    manDo.innerHTML = `<div class="phong">${phong()}<img class="phong-may" src="${anh(HINH.dammay.mo)}" alt=""><img class="phong-nang" src="${anh(HINH.mattroi.vui)}" alt=""></div>
      <header class="dau"><button type="button" class="dong" aria-label="Đóng">${DAU_X}</button>${on ? '' : hatGiong(vong.length, so, so)}<p>${on ? 'Đánh thức' : `Câu ${so + 1}/${vong.length}`}</p></header>
      <div class="bien-do"><i class="day-treo t"></i><i class="day-treo p"></i><p>${v.kieu === 'cham' ? 'Chạm vào' : 'Bạn này là chữ nào?'}</p>${v.kieu === 'cham' ? `<strong lang="zh">${v.dich}</strong>` : ''}</div>
      <div class="bay-ra"></div><p class="phan" role="status"></p>
      ${v.kieu === 'chon' ? `<div class="o-chu">${xao([[v.dich], ...DE_NHAM[v.dich] ?? []]).map(([c]) => `<button type="button" data-c="${c}" lang="zh">${c}</button>`).join('')}</div>` : ''}`
    $('.dong', manDo).onclick = (e) => dongLop(manDo, e)
    const san = $('.bay-ra', manDo), doc = KIEU === 'doc', chan = H * (doc ? (v.kieu === 'chon' ? .655 : .715) : (v.kieu === 'chon' ? .76 : .84))
    const dat = (c, x, rong, cao, nut, day = chan) => { const H_ = HINH[DAI_DIEN[c]], k = Math.min(cao, rong * H_.h / H_.w); const e = taoVat(DAI_DIEN[c], x, day - (H_.h - H_.ay) * (k / H_.h), k, { lop: nut ? 'button' : 'div', nhan: `Một ${CAI[c]}` }); e.dataset.c = c; san.append(e); return e }
    const muc = taoMuc('o-do'), mc = Math.min(H * (doc ? .14 : .2), 170)
    datMuc(muc, doc ? [W * .14, H * (v.kieu === 'chon' ? .665 : .93), v.kieu === 'chon' ? mc : mc * .9] : [W * .09, H * .93, mc]); manDo.append(muc)
    const phan = $('.phan', manDo)
    let khoa = false, sai = 0
    const dung = (e, c) => {
      khoa = true; nhay(e, 44); camMuc(muc, 'vui'); nhay(muc, 30); docAm(c); noHoa(e); nhanChu(e, c)
      e.classList.add('trung'); phan.className = 'phan dung'; phan.textContent = on ? `${CAI[c]} tỉnh rồi!` : ['Đúng rồi!', 'Chuẩn luôn!', 'Giỏi quá!'][so % 3]
      $('.hat-giong i:nth-child(' + (so + 1) + ')', manDo)?.classList.add('du')
      setTimeout(() => { if (manDo.hidden) return; if (++so < vong.length) ve(); else if (on) thuc(on); else mocRa() }, 1500)
    }
    const nham = (e, c, chu_, nghia) => {
      sai++; camMuc(muc, 'lo', 1100); phan.className = 'phan sai'; phan.textContent = `Đó là ${nghia}. Thử lại!`
      if (!TINH) e.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-12px) rotate(-4deg)' }, { transform: 'translateX(11px) rotate(4deg)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(0)' }], { duration: 420 })
      e.classList.add('truot')
    }
    if (v.kieu === 'cham') {
      const ds = xao(v.ds), n = ds.length
      const cho_ = doc ? (H < 700 ? [[.27, .655], [.73, .67], [.5, .845]] : [[.27, .6], [.73, .615], [.5, .805]]) : [[.27, .86], [.52, .81], [.77, .87]]
      ds.forEach((c, i) => {
        const e = dat(c, W * cho_[i][0], W * (doc ? .48 : .22), H * (doc ? .22 : .42), true, H * cho_[i][1])
        e.onclick = () => { if (khoa) return; if (c === v.dich) dung(e, c); else { nham(e, c, c, CAI[c]); nhanChu(e, c, 1300); docAm(c); if (sai >= 2) $(`.vat[data-c="${v.dich}"]`, manDo).classList.add('goi-y') } }
      })
    } else {
      const e = dat(v.dich, W * (doc ? .56 : .5), W * (doc ? .52 : .3), H * (doc ? .25 : .45), false); setTimeout(() => { nhay(e, 40) }, 350)
      $$('.o-chu button', manDo).forEach((b) => (b.onclick = () => {
        if (khoa) return; const c = b.dataset.c
        if (c === v.dich) { b.classList.add('trung'); dung(e, c) } else { const q = DE_NHAM[v.dich].find((x) => x[0] === c); b.classList.add('truot'); b.disabled = true; nham(b, c, c, `${q[0]}, ${q[2]}`) }
      }))
    }
  }
  loang(...choBam(ev), 'var(--troi)', () => { manDien.hidden = true; manDo.hidden = false; capNhatNghi(); ve() })
}
/** Lá cờ tên chữ trên đầu một thứ. */
function nhanChu(e, c, ms) {
  $('.co-ten', e)?.remove(); const t = h(`<span class="co-ten"><b lang="zh">${c}</b><small>${TU[c][0]} · ${TU[c][2]}</small></span>`); e.append(t); if (ms) setTimeout(() => t.remove(), ms)
}
/** Nổ một chùm cánh hoa từ giữa một thứ. */
function noHoa(e, trong = $('#app'), n = 18) {
  if (TINH) return; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .45
  for (let i = 0; i < n; i++) {
    const p = h(`<i class="manh m${i % 4}" style="left:${x}px;top:${y}px"></i>`); trong.append(p); const a = i / n * Math.PI * 2 + Math.random() * .4, d = 70 + Math.random() * 90
    p.animate([{ transform: 'translate(0,0) scale(.3) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 20}px) scale(1.1) rotate(${200 + i * 30}deg)`, opacity: 1, offset: .55 }, { transform: `translate(${Math.cos(a) * d * 1.12}px,${Math.sin(a) * d + 60}px) scale(.6) rotate(${320 + i * 30}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' }).onfinish = () => p.remove()
  }
}
/* Ôn: thứ đang ngủ được đánh thức khi nhớ ra chữ của nó. */
const moOn = (c, ev) => moDo(null, ev, c)
function thuc(c) {
  TT.ngu = TT.ngu.filter((x) => x !== c); ghiTT()
  loang(W / 2, H / 2, 'var(--troi)', () => { manDo.hidden = true; capNhatNghi(); dungTheGioi() }).then(() => { const ds = $$(`.vat[data-c="${c}"]`, may); ds.forEach((e, i) => setTimeout(() => { nhay(e, 30); if (i === ds.length - 1) noHoa(e) }, i * 120)) })
}

/* ================= 3. MỌC RA ================= */
const manKet = $('#ket')
async function mocRa() {
  const i = TT.xong, bai = BAI[i]
  TT.xong = i + 1; ghiTT()
  let s = 1, tx = 0, ty = 0
  await loang(W / 2, H * .5, 'var(--co)', () => {
    manDo.hidden = true; manDien.hidden = true; sang.classList.add('dang-ket'); capNhatNghi()
    TT.xong = i; dungTheGioi({ moi: i }); TT.xong = i + 1
    for (const t of $$('.tang', may)) t.style.transform = ''
    // Máy quay ghé lại gần chỗ sắp mọc.
    const rs = $$('.moc-chua, .t-dat .muc', may).map((e) => e.getBoundingClientRect()), x0 = Math.min(...rs.map((r) => r.left)), x1 = Math.max(...rs.map((r) => r.right)), y0 = Math.min(...rs.map((r) => r.top)), y1 = Math.max(...rs.map((r) => r.bottom))
    s = Math.max(1.06, Math.min(KIEU === 'doc' ? 1.2 : 1.45, W * .94 / (x1 - x0), H * .46 / (y1 - y0)))
    // Đáy cụm vật nằm trên bảng kết; nền vẽ dư xuống dưới nên máy quay được phép ngẩng.
    tx = Math.min(0, Math.max(W * (1 - s), W / 2 - (x0 + x1) / 2 * s)); ty = Math.min(0, Math.max(H * (.72 - s), H * (KIEU === 'doc' ? .68 : .73) - y1 * s))
    may.style.transform = `translate(${tx}px,${ty}px) scale(${s})`
    $$('.moc', may).forEach((e) => e.classList.add('mo-di'))
  })
  const tDat = $('.t-dat', may)
  await cho(TINH ? 0 : 250)
  for (const c of bai.chu) {
    const ds = $$(`.moc-chua[data-c="${c}"]`, may); if (!ds.length) continue
    const chinh = ds[Math.floor(ds.length / 2)]
    if (!TINH) await gieo(chinh, s)
    ds.forEach((e, k) => {
      e.classList.remove('moc-chua')
      if (TINH) return
      const roi = c === '猫' || c === '狗' || c === '马'
      e.animate(roi ? [{ transform: `translate(${W * .22}px,-90px) scale(.9)`, opacity: 0 }, { transform: `translate(${W * .1}px,-110px) scale(.96,1.06)`, opacity: 1, offset: .3 }, { transform: 'translate(0,0) scale(1.18,.8)', offset: .68 }, { transform: 'translate(0,-16px) scale(.94,1.08)', offset: .84 }, { transform: 'none' }]
        : [{ transform: 'scale(.04,.02)', opacity: 1 }, { transform: 'scale(.55,.9)', offset: .4 }, { transform: 'scale(1.16,.9)', offset: .65 }, { transform: 'scale(.95,1.07)', offset: .82 }, { transform: 'none' }],
      { duration: roi ? 800 : 950, delay: k * 160, easing: 'ease-out', fill: 'backwards' })
    })
    await cho(TINH ? 0 : 520); docAm(c); noHoa(chinh, $('#app'), 12)
    manKet.hidden = false
    const r = chinh.getBoundingClientRect(), t = h(`<span class="co-ten moc-ten"><b lang="zh">${c}</b><small>${TU[c][0]} · ${TU[c][2]}</small></span>`)
    const duoiChan = c === '猫' || c === '狗' || c === '马'
    t.style.top = `${duoiChan ? r.bottom + 30 : r.top + (c === '树' ? r.height * .1 : -2)}px`; manKet.append(t)
    t.style.left = `${Math.max(t.offsetWidth / 2 + 8, Math.min(W - t.offsetWidth / 2 - 8, r.left + r.width / 2))}px`
    // Lá cờ sau đè lá cờ trước thì tụt xuống dưới.
    for (const q of $$('.moc-ten', manKet).slice(0, -1)) { const hop = (e) => [parseFloat(e.style.left) - e.offsetWidth / 2, parseFloat(e.style.top) - e.offsetHeight, e.offsetWidth, e.offsetHeight], [x, y, w, hh] = hop(t), [qx, qy, qw, qh] = hop(q)
      if (x < qx + qw && x + w > qx && y < qy + qh && y + hh > qy) t.style.top = `${qy + qh + hh + 6}px` }
    await cho(TINH ? 0 : 620)
  }
  // Màu loang ra: mảng giấy trắng biến mất, vòng sáng lan theo.
  const g = $(`.giay-trang[data-bai="${i}"]`, may)
  if (g) { const v = h('<i class="vong-lan"></i>'); v.style.cssText = `left:${parseFloat(g.style.left) + parseFloat(g.style.width) / 2}px;top:${parseFloat(g.style.top) + parseFloat(g.style.height) / 2}px;width:${parseFloat(g.style.width)}px`; tDat.append(v); g.classList.add('tan') }
  const m = $('.muc', tDat); camMuc(m, 'vui'); nhay(m, 36); setTimeout(() => nhay(m, 30), 700)
  const so = BAI.slice(0, i + 1).reduce((a, b) => a + b.chu.length, 0)
  const bang = h(`<div class="ket-bang"><h2>${bai.ten} đã sống dậy</h2><p><b>+${bai.chu.length}</b> chữ · ${so} chữ đang sống. Mai chúng sẽ đố lại bạn.</p><button type="button" class="chinh">Về thế giới<svg viewBox="0 0 24 24"><path d="M8 5l8 7-8 7"/></svg></button></div>`)
  manKet.append(bang); manKet.hidden = false
  $('button', bang).onclick = () => veTheGioi(i)
}
/** Một hạt giống rơi xuống đúng chỗ sẽ mọc. */
async function gieo(e, s) {
  const x = parseFloat(e.style.left) + parseFloat(e.style.getPropertyValue('--cx')), y = parseFloat(e.style.top) + parseFloat(e.style.getPropertyValue('--cy'))
  const hat = h(`<i class="hat-roi" style="left:${x}px;top:${y}px"></i>`); e.parentNode.append(hat)
  await hat.animate([{ transform: `translate(0,${-H * .22}px) rotate(0)`, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'translate(0,0) rotate(220deg)', opacity: 1, offset: .8 }, { transform: 'translate(0,0) rotate(220deg) scale(1.7,.4)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.45,0,.9,.6)' }).finished
  hat.remove()
}
async function veTheGioi(i) {
  manKet.hidden = true; manKet.innerHTML = ''
  if (!TINH) await may.animate([{ transform: may.style.transform }, { transform: 'translate(0px,0px) scale(1)' }], { duration: 800, easing: 'cubic-bezier(.6,0,.3,1)' }).finished
  may.style.transform = ''
  // Mực đi theo đường tới điểm dừng kế tiếp.
  const moc = BO_CUC[KIEU].moc, m = $('.t-dat .muc', may)
  if (!TINH && moc[i + 1] && BAI[i + 1]) {
    const dx = (moc[i + 1][0] - moc[i][0]) * W * .9, dy = (moc[i + 1][1] - moc[i][1]) * H * .9
    camMuc(m, 'chao')
    await m.animate(Array.from({ length: 13 }, (_, k) => ({ transform: `translate(${dx * k / 12}px,${dy * k / 12 - (k % 2 ? 22 : 0)}px) rotate(${k % 2 ? (k % 4 === 1 ? 6 : -6) : 0}deg)` })), { duration: 1100, fill: 'forwards' }).finished
  }
  sang.classList.remove('dang-ket'); dungTheGioi()
}

/* ================= Khởi động ================= */
window.doiCo = () => { if (sang.classList.contains('dang-ket')) { manKet.hidden = true; manKet.innerHTML = ''; may.style.transform = ''; sang.classList.remove('dang-ket'); dungTheGioi() } }
document.fonts.load('800 30px "Baloo 2"').catch(() => {}).then(() => {
  dungTheGioi()
  document.documentElement.classList.add('san-sang')
  // Dựng trước cảnh của bài đang học và những thứ đang có trong cảnh.
  document.fonts.load('700 20px "Be Vietnam Pro"', 'Anh ấy là mực!').catch(() => {}).then(() => dungSan([...(BAI[TT.xong]?.chu ?? []), '山']))
})
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const o = $$('.lop-phu:not([hidden])').filter((x) => x.id !== 'ket').at(-1); if (o) $('.dong', o)?.click() })
