/* RẠP MỰC: bản dựng thử. Máy diễn (khung.js, canh.js, nhan-vat.js) dùng nguyên, không sửa. */
;(() => {
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)]
  const TINH = matchMedia('(prefers-reduced-motion: reduce)').matches
  const rong = () => innerWidth >= 900
  const cho = (ms) => new Promise((r) => setTimeout(r, ms))
  const ranh = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 60))
  const glyph = (c) => `<svg class="glyph" viewBox="0 0 1024 1024" role="img" aria-label="${c}"><g transform="translate(0 900) scale(1 -1)">${(CHU[c]?.net ?? []).map((d) => `<path d="${d}"/>`).join('')}</g></svg>`
  const TU = window.TU_DIEN, PHAN = window.PHAN, N = window.CANH_NEN
  let phan = 0, tieng = true
  const P0 = () => PHAN[phan]
  const am = (c) => { const a = TU[c]?.am; if (tieng && a) new Audio(`huong-2/am/${a}.mp3`).play().catch(() => {}) }

  /* ---------- một vòng khung hình cho cả trang ---------- */
  const VONG = new Set(); let truoc = 0
  requestAnimationFrame(function quay(ms) { const dt = Math.min(0.05, (ms - truoc) / 1000 || 0.016); truoc = ms; for (const fn of VONG) fn(dt); requestAnimationFrame(quay) })

  /* ---------- gánh diễn viên đứng trên sân khấu (trang chính và hạ màn) ---------- */
  class Ganh {
    constructor(goc) { this.goc = goc; this.ds = []; this.t = 5; this.khung = 0; this.ve = this.ve.bind(this) }
    /** ds: [{ nv, c, x, y, cao, rong }] theo điểm ảnh của sân khấu; x giữa chân, y mặt chân đứng.
        Mỗi diễn viên một svg nhỏ riêng: một người cử động thì chỉ vẽ lại ô của người ấy. */
    dung(ds) {
      this.goc.replaceChildren()
      this.ds = ds.map((o, i) => {
        const W = o.cao * 1.9, H = o.cao * 1.75, x0 = o.x - W / 2, y0 = o.y - H * 0.84
        const svg = el(null, 'svg', { class: 'o-dien san mau', viewBox: `${f(x0)} ${f(y0)} ${f(W)} ${f(H)}` })
        Object.assign(svg.style, { left: f(x0) + 'px', top: f(y0) + 'px', width: f(W) + 'px', height: f(H) + 'px' }); this.goc.append(svg)
        const g = el(svg, 'g', { class: 'vai-dien' }), trong = el(g, 'g'), d = NHAN_VAT[o.nv]
        const m = new Muc(trong, o.nv, 'mau', { x: 0, y: 0, lon: o.cao / 124 / (d.cao ?? 1) / 0.45 }), v = new Vai(m, [], {})
        m.ve(v.tinh(0), { t: 0 })
        const b = trong.getBBox(), z = Math.min(o.cao / Math.max(1, -b.y), o.rong / Math.max(1, b.width))
        g.setAttribute('transform', `translate(${f(o.x - (b.x + b.width / 2) * z)} ${f(o.y)}) scale(${z.toFixed(4)})`)
        return { ...o, g, m, v, tay: d.tay !== false, ke: this.t + 0.4 + i * 0.35, n: i }
      })
      for (const a of this.ds) this.veMot(a, 0.016)
    }
    lam(a, viec, args = [], tre = 0) { a.v.nhip.push({ t: this.t + tre, viec, a: args, vai: a.nv }) }
    ca(viec, args, lech = 0.09) { this.ds.forEach((a, i) => this.lam(a, viec, args, i * lech)) }
    veMot(a, dt) { const p = a.v.tinh(this.t); a.m.ve(p, { t: this.t, lac: a.m.lacTheo(p, dt) }) }
    ve(dt) {
      this.t += dt; this.khung++
      for (const a of this.ds) {
        if (this.t > a.ke) {
          a.ke = this.t + 2.6 + ((a.n * 1.37 + this.t) % 2.4)
          const k = Math.floor(this.t * 7 + a.n * 3) % 5
          if (k === 0 && a.tay) { this.lam(a, 'vay', [a.n % 2 ? 'P' : 'T', 3]); this.lam(a, 'mat', ['vui', 1.6], 0.3) }
          else if (k === 1) this.lam(a, 'nhay', [2, 14])
          else if (k === 2) { this.lam(a, 'nghieng', [a.n % 2 ? 7 : -7, 1]); this.lam(a, 'mat', ['vui', 1], 0.2) }
          else if (k === 3) { this.lam(a, 'nhin', [a.n % 2 ? 'trai' : 'phai']); this.lam(a, 'nhin', ['ta'], 1.4) }
          else this.lam(a, 'nhun', [1.4])
          // Giữ danh sách ngắn: chỉ bỏ những việc đã xong từ lâu.
          a.v.nhip = a.v.nhip.filter((e) => this.t - e.t < 9).sort((x, y) => x.t - y.t)
        }
        // Vẽ "hai hình một nhịp" như phim hoạt hình vẽ tay: mỗi người 30 hình một giây, so le nhau.
        if ((this.khung + a.n) % 2 === 0) this.veMot(a, Math.min(0.05, dt * 2))
      }
    }
    chay(bat) { VONG[bat && !TINH ? 'add' : 'delete'](this.ve) }
  }

  /* ================= 1. RẠP ================= */
  const ganhRap = new Ganh($('#sk-rap .dan'))
  const LOI = ['Sáu diễn viên đã hoá trang xong.', 'Vườn sau đang có tiếng động lạ.', 'Trăng lên rồi, mời cả nhà ra xem.']
  function viTriRap() {
    const sk = $('#sk-rap'), W = sk.clientWidth, H = sk.clientHeight, to = rong(), P = P0()
    const chuan = to ? Math.min(W * 0.22, H * 0.27) : Math.min(W * 0.33, H * 0.2)
    const day = to ? H - H * 0.09 - 98 : H - 104
    return [W, H, P.cast.map((a, i) => ({ ...a, x: (to && P.rong ? P.rong.cast[i] : to ? 0.14 + a.x * 0.72 : a.x) * W, y: day - a.y * chuan * (to ? 1.45 : 1.75), cao: a.h * chuan, rong: a.h * chuan * 1.22 }))]
  }
  function dungDanRap() {
    const ds = viTriRap()[2]; ganhRap.dung(ds)
    ganhRap.ds.forEach((a) => a.g.addEventListener('click', () => { ganhRap.lam(a, 'nhay', [2, 18]); ganhRap.lam(a, 'mat', ['vui', 1.4]); am(a.c) }))
  }
  function dungRap(p) {
    phan = p; document.body.dataset.phan = p; const P = P0()
    N.dung($('#sk-rap .canh'), p)
    $('#ap-tap').textContent = `Phần ${P.so} · ${P.ten} · Tập ${P.tap}`
    const tu = P.tenTap.split(' '), giua = Math.ceil(tu.length / 2)
    $('#ap-ten').innerHTML = tu.slice(0, giua).join(' ') + ' <br>' + tu.slice(giua).join(' ')
    $('#ap-loi').textContent = LOI[p]
    $$('#ap-phich > *').forEach((e) => { e.style.animation = 'none'; e.offsetWidth; e.style.animation = '' })
    dungDanRap()
    $('#ds-tap').innerHTML = P.taps.map(([ten, chu, tt], i) => `<li class="${tt}"><button data-tap="${tt}"><span class="so">${i + 1}</span><span class="ten">${ten}<span>${[...chu].slice(0, 6).map(glyph).join('')}</span></span><span class="dau">${{ xong: 'Đã xem', nay: 'Tối nay', khoa: 'Chưa chiếu' }[tt]}</span></button></li>`).join('')
    $('#ds-phan').innerHTML = [['#c94a3a', '#ffd98a'], ['#1f7f73', '#ffdb4f'], ['#2c3670', '#ffeab0']].map(([m, t], i) => `<button style="--m:${m};--t:${t}" aria-pressed="${i === p}" data-phan-so="${i}"><small>Phần ${PHAN[i].so}</small>${PHAN[i].ten}</button>`).join('')
  }

  /* cuộn phim sắp phai: cảnh cũ mất dần màu cho tới khi được chiếu lại */
  const LAI = ['家', '我', '爷', '奶'], PHAI = [0.95, 0.8, 0.6, 0.4]; let daToMau = false
  function dungCuonPhim() {
    $('#khung-lai').innerHTML = LAI.map((c, i) => `<button aria-label="Cảnh ${c}, ${TU[c].n}" style="--phai:${daToMau ? 0 : PHAI[i]}"><span class="anh"></span><span class="glyph">${glyph(c)}</span></button>`).join('')
    $('#lai-ten').textContent = daToMau ? 'Đã tô lại màu' : 'Sắp phai màu'
    let i = 0
    ;(function mot() { if (i >= LAI.length) return; const k = i++, s = new San($$('#khung-lai .anh')[k], 'mau'); s.vao(LAI[k]); s.ve({ u: 1, ta: s.K.yenAnh ?? 4.1 }); ranh(mot) })()
  }

  /* ================= đổi màn bằng màn nhung ================= */
  const manChe = $('#man-che')
  let dangChe = false
  async function cheMan(fn) {
    if (dangChe) return
    if (TINH) { fn(); return }
    dangChe = true
    const [m, t, s] = N.RAM[phan]
    const tam = (lat) => `<svg viewBox="0 0 200 600" preserveAspectRatio="none" style="${lat ? 'transform:scaleX(-1)' : ''}"><path d="M0 0H200C190 120 198 260 188 340C196 440 186 520 200 600H0Z" fill="${m}"/>${[18, 72, 130].map((x) => `<path d="M${x} 0h24c-10 180 12 390-4 600h-22c14-200-10-420 2-600Z" fill="${t}"/><path d="M${x + 30} 0h10c-6 200 8 400-2 600h-10c8-220-6-400 2-600Z" fill="${s}"/>`).join('')}<path d="M192 0C184 150 194 260 184 340C192 440 180 520 192 600h8V0Z" fill="#f2b33d"/></svg>`
    $('.tam.trai', manChe).innerHTML = tam(false); $('.tam.phai', manChe).innerHTML = tam(true)
    manChe.offsetWidth; manChe.className = 'dong'; await cho(450); fn(); await cho(90)
    manChe.className = 'mo'; await cho(560); manChe.className = ''; dangChe = false
  }
  let manNay = 'rap'
  function hienMan(id) {
    manNay = id; $$('.man').forEach((m) => m.classList.toggle('dang', m.id === id))
    ganhRap.chay(id === 'rap'); ganhHa.chay(id === 'ha')
    if (id !== 'chieu') { VONG.delete(veDien); VONG.delete(veNguoiNhac); may = null }
  }

  /* ================= 2 + 3. MÀN ẢNH ================= */
  const chieu = $('#chieu'), manAnh = $('#man-anh'), phuDe = $('#phu-de'), bang = $('#bang-dap')
  const KHO = new Map()
  /** Dựng sẵn cảnh của một chữ. Dựng trước lúc rảnh thì bấm là có ngay, không phải chờ. */
  function layMan(c) {
    let m = KHO.get(c); if (m) return m
    const t0 = performance.now(), div = document.createElement('div'); div.hidden = true; manAnh.append(div)
    const san = new San(div, 'mau'); san.vao(c); m = { div, san }; KHO.set(c, m); (window.DO_DUNG ??= []).push([c, Math.round(performance.now() - t0)])
    return m
  }
  const dungTruoc = (ds) => { const q = ds.filter((c) => !KHO.has(c)); (function mot() { if (!q.length) return; layMan(q.shift()); ranh(mot) })() }
  function hienCanh(c) {
    const m = layMan(c); KHO.forEach((x) => { x.div.hidden = x !== m })
    const dat = m.san.K.dat / 1024; $('.san-go-chieu').style.setProperty('--dat', dat >= 0.76 ? dat : 1.2)
    return m.san
  }

  let may = null // máy chiếu: { san, T, den, toc, moc, xong, p }
  const T_HINH = GIO.yen + GIO.chay
  const het = (K) => T_HINH + K.D + GIO.ve
  function veKhung() { const { san, T } = may; san.ve(gio(san.K, Math.min(T, het(san.K) - 0.001))) }
  function veDien(dt) {
    if (!may || !may.chay) return
    may.T = may.toc > 0 ? Math.min(may.den, may.T + dt * may.toc) : Math.max(may.den, may.T + dt * may.toc)
    while (may.moc.length && may.T >= may.moc[0][0]) may.moc.shift()[1]()
    veKhung(); may.sau?.()
    if (may.T === may.den) { may.chay = false; const x = may.xong; may.xong = null; x?.() }
  }
  function phat(san, { tu = 0, den = het(san.K), toc = 1, moc = [], xong, sau } = {}) {
    may = { san, T: tu, den, toc, moc: moc.slice(), xong, sau, chay: true }; veKhung()
    VONG.add(veDien)
    if (TINH) { // không chuyển động: nhảy thẳng tới khung cuối của đoạn
      may.chay = false; may.T = den >= het(san.K) - 0.01 ? T_HINH + (san.K.yenAnh ?? 4.1) : den; may.moc.forEach((m) => m[1]()); veKhung(); setTimeout(() => xong?.(), 350)
    }
  }

  let TAP = null, luot = 0 // luot đổi mỗi khi sang bước khác, để việc hẹn giờ của bước cũ tự bỏ
  const hen = (ms, fn) => { const l = luot; setTimeout(() => l === luot && manNay === 'chieu' && fn(), TINH ? Math.min(ms, 500) : ms) }

  function cacBuoc(chu) {
    const b = []
    for (let i = 0; i < chu.length; i += 2) {
      const cap = chu.slice(i, i + 2); cap.forEach((c) => b.push({ k: 'dien', c }))
      const hoi = cap[(i / 2 + 1) % cap.length]
      b.push({ k: 'nhac', c: hoi, ds: luaChon(chu, hoi, i) })
    }
    return b
  }
  function luaChon(chu, c, hat) {
    const khac = chu.filter((x) => x !== c), a = khac[(hat + 1) % khac.length], b = khac[(hat + 3) % khac.length]
    const ds = [a, b === a ? khac[(hat + 2) % khac.length] : b]; ds.splice((hat / 2 + 1) % 3, 0, c); return ds
  }

  function moTap(kieu = 'tap', o = {}) {
    const P = P0()
    TAP = kieu === 'lai' ? { kieu, chu: LAI, buoc: LAI.map((c, i) => ({ k: 'nhac', c, ds: luaChon(LAI, c, i * 2) })), ten: 'Chiếu lại', nho: 'Bốn cảnh đang phai màu. Nhắc đúng để tô lại.' }
      : kieu === 'xem' ? { kieu, chu: [o.c], buoc: [{ k: 'dien', c: o.c }], ten: 'Xem lại' }
        : { kieu, chu: P.chu, buoc: cacBuoc(P.chu), ten: P.tenTap, nho: `Phần ${P.so} · ${P.ten} · Tập ${P.tap}` }
    Object.assign(TAP, { i: -1, dung: 0, hoi: 0 })
    dungManChieu()
    cheMan(() => {
      hienMan('chieu'); chieu.dataset.che = 'dien'; phuDe.className = 'phu-de'; KHO.forEach((x) => { x.div.hidden = true }); $('.dung-hinh').classList.remove('hien'); bang.classList.remove('hien')
      if (kieu !== 'xem' && !o.boQua) tieuDe()
      else buoc(o.i ?? 0)
    })
  }
  async function tieuDe() {
    luot++; const t = $('#tieu-de')
    t.innerHTML = `<p>${TAP.nho}</p><h2>${TAP.ten}</h2><div class="vai">${TAP.chu.map((c) => `<span>${glyph(c)}</span>`).join('')}</div>`
    t.classList.add('hien'); may = null
    const l = luot; await cho(TINH ? 500 : 800); if (l !== luot) return
    dungTruoc(TAP.chu.slice(0, 3)); await cho(TINH ? 100 : 1100); if (l !== luot || manNay !== 'chieu') return
    t.classList.remove('hien'); buoc(0)
  }
  function dungManChieu() {
    $('#diem-chieu').innerHTML = N.manNhung(phan, { ben: false }).replace(/^<div[^>]*>|<\/div>$/g, '')
    $('#khan-chieu').innerHTML = N.khanGia(rong() ? 14 : 5)
    $('#treo-man').innerHTML = N.treo(phan, rong())
    $('#cuon').innerHTML = TAP.buoc.map((b, i) => `<li class="${b.k === 'nhac' ? 'hoi' : ''}" data-buoc="${i}" title="${b.k === 'nhac' ? 'Nhắc vở' : 'Cảnh ' + b.c}"><i></i></li>`).join('')
    let so = 0
    $('#ds-canh').innerHTML = '<h3>Các cảnh</h3>' + TAP.buoc.map((b, i) => (b.k === 'dien' ? `<button data-buoc="${i}"><span>${glyph(b.c)}</span><div>Cảnh ${++so}<small></small></div></button>` : '')).join('')
  }
  function danhDau() {
    const i = TAP.i
    $$('#cuon li').forEach((e, k) => { e.classList.toggle('qua', k < i); e.classList.toggle('nay', k === i); e.style.setProperty('--p', 0) })
    $$('#ds-canh button').forEach((e) => { const k = +e.dataset.buoc, c = TAP.buoc[k].c; e.classList.toggle('nay', k === i && TAP.buoc[i].k === 'dien'); e.classList.toggle('chua', k > i); $('small', e).textContent = k > i ? 'chưa chiếu' : `${TU[c].hv} · ${TU[c].n}` })
  }

  function buoc(i) {
    if (i >= TAP.buoc.length) return ketThuc()
    luot++; TAP.i = i; const b = TAP.buoc[i]
    $('#tieu-de').classList.remove('hien'); $('.dung-hinh').classList.remove('hien'); bang.classList.remove('hien')
    $('#tiep').classList.remove('moi-bam'); $('#tam-dung').textContent = 'Tạm dừng'; $('#tam-dung').hidden = TINH
    danhDau()
    if (b.k === 'dien') dien(b); else nhacVo(b)
    const sau = TAP.buoc[i + 1]; if (sau) setTimeout(() => ranh(() => dungTruoc(sau.ds ?? [sau.c])), 3200)
  }
  /** Quét một vòng màu qua màn hình rồi mới đổi cảnh. */
  function sang(i) {
    if (TINH || i >= TAP.buoc.length) return buoc(i) // hạ màn đã có màn nhung riêng
    const q = $('#quet'); q.classList.remove('chay'); q.offsetWidth; q.classList.add('chay'); luot++; setTimeout(() => manNay === 'chieu' && buoc(i), 420)
  }
  function ke(chu) { const k = $('.tap-ke'); $('#ke-so').textContent = chu; k.classList.remove('dap'); k.offsetWidth; k.classList.add('dap') }

  function chepPhuDe(c) {
    const w = TU[c]; let k = 0
    phuDe.className = 'phu-de'
    $('#pd-hinh').innerHTML = glyph(c)
    $('#pd-hv').innerHTML = w.hv.split(' ').map((t) => `<b>${[...t].map((x) => `<i style="--k:${k++}">${x}</i>`).join('')}</b>`).join(' ')
    $('#pd-py').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9H8L13 5V19L8 15H4ZM15.500 8.500Q19 12 15.500 15.500L14 14Q16 12 14 10Z"/></svg>${w.py}`
    $('#pd-py').onclick = () => am(c)
    $('#pd-n').textContent = w.n
    $('#pd-tu').innerHTML = w.tu ? `<b>${[...w.tu[0]].map((x) => (CHU[x] ? glyph(x) : x)).join('')}</b><span>${w.tu[1]}</span>${w.tu[2]}` : ''
  }
  function dien({ c }) {
    chieu.dataset.che = 'dien'; chepPhuDe(c)
    const san = hienCanh(c), K = san.K, so = TAP.buoc.slice(0, TAP.i + 1).filter((b) => b.k === 'dien').length
    $('#tiep span').textContent = TAP.kieu === 'xem' ? 'Về rạp' : TAP.buoc[TAP.i + 1]?.k === 'nhac' ? 'Nhắc vở' : TAP.i + 1 >= TAP.buoc.length ? 'Hạ màn' : 'Cảnh tiếp'
    if (TAP.kieu !== 'xem') ke('Cảnh ' + so)
    const bat = (n) => phuDe.classList.add(n), li = $(`#cuon li[data-buoc="${TAP.i}"]`)
    phat(san, {
      moc: [[0.35, () => bat('b1')], [GIO.yen, () => am(c)], [T_HINH + 0.15, () => bat('b2')], [T_HINH + 1.5, () => bat('b3')], [T_HINH + 3, () => bat('b4')]],
      sau: () => li?.style.setProperty('--p', may.T / may.den),
      xong: () => { $('#tiep').classList.add('moi-bam'); $('#tam-dung').hidden = true },
    })
  }
  $('#tiep').onclick = () => { if (TAP.kieu === 'xem') return veRap(); sang(TAP.i + 1) }
  $('#xem-lai').onclick = () => buoc(TAP.i)
  const tamDung = () => {
    if (!may || chieu.dataset.che !== 'dien') return
    if (may.T >= may.den) return buoc(TAP.i)
    may.chay = !may.chay; $('#tam-dung').textContent = may.chay ? 'Tạm dừng' : 'Chạy tiếp'
  }
  $('#tam-dung').onclick = tamDung; $('#cham-man').onclick = tamDung
  $('#cuon').onclick = $('#ds-canh').onclick = (e) => { const b = e.target.closest('[data-buoc]'); if (b) sang(+b.dataset.buoc) }
  $('#dong').onclick = () => veRap()
  $('#loa').onclick = (e) => { tieng = !tieng; e.currentTarget.setAttribute('aria-pressed', !tieng) }
  const veRap = () => { luot++; cheMan(() => { hienMan('rap'); dungDanRap() }) }

  /* ---------- người nhắc vở: chính con mực khăn đỏ ---------- */
  const nhacG = el($('#nguoi-nhac'), 'g'), nhacM = new Muc(nhacG, 'muc', 'mau', { x: 80, y: 132, lon: 0.86, them: ['khanco'] }), nhacV = new Vai(nhacM, [], {})
  let gioNhac = 3
  const veNguoiNhac = (dt) => { gioNhac += dt; const p = nhacV.tinh(gioNhac); nhacM.ve(p, { t: gioNhac, lac: nhacM.lacTheo(p, dt) }) }
  const nhacLam = (viec, a, tre = 0) => { nhacV.nhip = nhacV.nhip.filter((e) => gioNhac - e.t < 4); nhacV.nhip.push({ t: gioNhac + tre, viec, a }) }
  veNguoiNhac(0.016)
  const noi = (loi, hoi) => { $('#nhac-loi').textContent = loi; $('#nhac-hoi').textContent = hoi }

  function nhacVo(b) {
    chieu.dataset.che = 'nhac'; b.sai = 0; TAP.hoi++
    const san = hienCanh(b.c), K = san.K, dungO = T_HINH + Math.min(K.D * 0.42, 3.4)
    $('#the-vo').innerHTML = ''; $('#nhac-tiep').hidden = true; $('#goi-y').hidden = false; $('#khan-chieu').className = 'khan'
    noi('Coi kìa, sắp quên vở!', 'Xem mực diễn đã…')
    VONG.add(veNguoiNhac); nhacLam('nhin', ['len'])
    const li = $(`#cuon li[data-buoc="${TAP.i}"]`)
    if (TAP.kieu === 'lai') li?.classList.add('nay')
    phat(san, { tu: T_HINH - 0.55, den: dungO, xong: () => dungHinh(b, 'Mình quên vở rồi!', 'Cảnh này là chữ nào?') })
    may.dungO = dungO
  }
  function dungHinh(b, loi, hoi) {
    $('.dung-hinh').classList.add('hien'); noi(loi, hoi); nhacLam('nhin', ['ta']); nhacLam('mat', ['tron', 1.1])
    if (!$('#the-vo').children.length) {
      $('#the-vo').innerHTML = b.ds.map((c) => `<button data-c="${c}" aria-label="Chữ ${c}">${glyph(c)}</button>`).join('')
      $$('#the-vo button').forEach((e) => { e.onclick = () => chonThe(b, e); e.addEventListener('animationend', () => { if (!e.classList.contains('sai')) e.style.animation = 'none' }) })
    } else $$('#the-vo button:not(.sai)').forEach((e) => { e.disabled = false })
  }
  function hienBang(to, nho) { bang.innerHTML = `<b>${to}</b>${nho}`; bang.classList.add('hien') }
  function chonThe(b, nut) {
    const c = nut.dataset.c, w = TU[c]
    $$('#the-vo button').forEach((e) => { e.disabled = true; e.style.animation = '' })
    $('.dung-hinh').classList.remove('hien'); luot++
    const khan = $('#khan-chieu'); khan.className = 'khan'; khan.offsetWidth
    const lang = () => setTimeout(() => khan.classList.remove('reo', 'cuoi'), 2400)
    if (c === b.c) {
      nut.classList.add('dung'); if (!b.sai) TAP.dung++
      $$('#the-vo button').forEach((e) => e.insertAdjacentHTML('beforeend', `<small>${TU[e.dataset.c].hv} · ${TU[e.dataset.c].n}</small>`))
      khan.classList.add('reo'); lang(); $('#goi-y').hidden = true
      noi('Đúng vở rồi!', 'Phim chạy tiếp.'); nhacLam('nhay', [3, 20]); nhacLam('mat', ['vui', 3])
      hienBang(`${w.hv.toUpperCase()} · ${w.n}`, `Chữ ${c} đọc là ${w.py}`); am(c)
      const san = hienCanh(c)
      phat(san, { tu: may.T, toc: 1.25, moc: [[T_HINH + san.K.D + 0.2, () => bang.classList.remove('hien')]] })
      hen(900, () => { $('#nhac-tiep').hidden = false; $('#nhac-tiep span').textContent = TAP.i + 1 >= TAP.buoc.length ? 'Hạ màn' : 'Chiếu tiếp' })
      return
    }
    // Chọn sai: mực diễn nhầm đúng cảnh của chữ vừa chọn, khán giả cười hiền, rồi tua lại.
    nut.classList.add('sai'); b.sai++; nut.insertAdjacentHTML('beforeend', `<small>${w.hv} · ${w.n}</small>`)
    noi('Ấy, nhầm vai!', `Mực đang diễn “${w.n}” cơ.`); nhacLam('giatminh', []); nhacLam('mat', ['chat', 1.4], 0.3)
    const dich = may.dungO, nham = hienCanh(c)
    hienBang('Mực diễn nhầm!', `Đây là cảnh chữ ${c}: ${w.n}.`)
    hen(1100, () => { khan.classList.add('cuoi'); lang() })
    phat(nham, {
      tu: T_HINH - 0.3, den: T_HINH + 3.1,
      xong: () => hen(800, () => {
        hienBang('Tua lại…', 'Nhắc lại giúp mực nhé.')
        phat(nham, { tu: may.T, den: T_HINH, toc: -4, xong: () => {
          bang.classList.remove('hien'); const san = hienCanh(b.c)
          may = { san, T: dich, den: dich, toc: 1, moc: [], chay: false, dungO: dich }; veKhung()
          dungHinh(b, 'Thử lại nhé!', 'Cảnh này là chữ nào?')
        } })
      }),
    })
    may.dungO = dich
  }
  $('#goi-y').onclick = () => { const c = TAP.buoc[TAP.i].c; am(c); noi('Nhắc nhỏ nhé:', `đọc là “${TU[c].py}”.`); nhacLam('nghieng', [8, 0.8]) }
  $('#nhac-tiep').onclick = () => sang(TAP.i + 1)

  function ketThuc() {
    if (TAP.kieu === 'lai') {
      daToMau = true; $('#so-lai').hidden = true; $('#lai-ten').textContent = 'Đã tô lại màu'
      return cheMan(() => { hienMan('rap'); dungDanRap(); $$('#khung-lai button').forEach((e) => setTimeout(() => e.style.setProperty('--phai', 0), 500)); if (!rong()) $('#rap').scrollTo({ top: $('.lai').offsetTop - 200 }) })
    }
    if (TAP.kieu === 'xem') return veRap()
    haMan(TAP.dung, TAP.hoi)
  }

  /* ================= 4. HẠ MÀN ================= */
  const ganhHa = new Ganh($('#sk-ha .dan'))
  function dungDanHa() {
    const sk = $('#sk-ha'), W = sk.clientWidth, H = sk.clientHeight, to = rong(), P = P0(), n = P.chu.length
    const theo = P.chu.map((c) => P.cast.find((a) => a.c === c)), hang = to ? [n] : [3, n - 3]
    const chuan = to ? Math.min((W * 0.8) / n, H * 0.3) : Math.min(W * 0.29, H * 0.19)
    let k = 0
    const ds = [], bien = []
    hang.forEach((so, r) => {
      const day = to ? H * 0.76 : H * (r ? 0.86 : 0.55), le = to ? 0.1 : 0.04
      for (let i = 0; i < so; i++, k++) {
        const a = theo[k], x = to ? W * (le + ((1 - 2 * le) * (i + 0.5)) / so) : W * (0.5 + ((i - (so - 1) / 2) * 0.315))
        ds.push({ ...a, x, y: day, cao: chuan * Math.min(1.05, a.h + 0.08), rong: chuan * 1.1 })
        bien.push(`<button data-c="${a.c}" style="left:${f(x)}px;top:${f(day + 10)}px;animation-delay:${0.5 + k * 0.12}s">${glyph(a.c)}<span><b>${TU[a.c].hv}</b><small>${TU[a.c].n.split(/[,;]/)[0]}</small></span></button>`)
      }
    })
    ganhHa.dung(ds); $('#bien-ten').innerHTML = bien.join('')
    ganhHa.ds.forEach((a, i) => { ganhHa.lam(a, 'cui', [i % 2 ? 'P' : 'T', 22, 0.8], 0.9 + i * 0.16); ganhHa.lam(a, 'nhay', [2, 22], 3.1 + i * 0.08); ganhHa.lam(a, 'mat', ['vui', 2], 3.1); a.ke = ganhHa.t + 5 + i * 0.3 })
  }
  function haMan(dung = 3, hoi = 3) {
    cheMan(() => {
      hienMan('ha'); const P = P0()
      N.dung($('#sk-ha .canh'), phan)
      $('#ha-loi').textContent = `${P.tenTap} · hết tập ${P.tap}`
      $('#ket-vai').textContent = P.chu.length; $('#ket-nhac').textContent = `${dung}/${hoi}`
      const MAU_HOA = ['#ffc53d', '#f06a8f', '#fff3d6', '#5fc2b0', '#e5493c']
      $('#hoa-roi').innerHTML = Array.from({ length: rong() ? 24 : 14 }, (_, i) => `<i style="--x:${(i * 41) % 100}%;--c:${8 + (i % 4) * 3}px;--m:${MAU_HOA[i % 5]};--g:${5 + (i % 5) * 0.9}s;--tre:${((i * 0.43) % 5).toFixed(2)}s"></i>`).join('')
      dungDanHa()
    })
  }
  $('#bien-ten').onclick = (e) => { const b = e.target.closest('button'); if (b) moTap('xem', { c: b.dataset.c }) }
  $('#ve-rap').onclick = veRap
  $('#tap-sau').onclick = () => moTap('tap')

  /* ================= KHO PHIM ================= */
  function moKho() {
    $('#kho-ds').innerHTML = window.BAN_DO.map(([ten, so, chu, mau], p) => `<section><h3>${p + 1}. ${ten}<small>${so} vai${p ? '' : ' · đã xem 9'}</small></h3><div class="hang">${[...chu].filter((c) => CHU[c]).map((c, i) => `<span style="--m:${mau}" class="${p === 0 && i < 3 ? '' : p === 0 && i < 6 ? 'phai' : 'chua'}">${glyph(c)}<b>${CHU[c].hv.split(/[,;/]/)[0]}</b></span>`).join('')}</div></section>`).join('')
    cheMan(() => hienMan('kho'))
  }

  /* ---------- nút ở rạp ---------- */
  $('#mo-man').onclick = () => moTap('tap')
  $('#chieu-lai').onclick = () => moTap('lai')
  $('#dong-kho').onclick = veRap
  $$('[data-kho]').forEach((b) => { b.onclick = moKho })
  $('[data-lai]').onclick = () => moTap('lai')
  $('#khung-lai').onclick = () => moTap('lai')
  $('#ds-tap').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.tap === 'nay') moTap('tap'); else if (b.dataset.tap === 'xong') moTap('lai') }
  $('#ds-phan').onclick = (e) => { const b = e.target.closest('button'); if (!b || +b.dataset.phanSo === phan) return; cheMan(() => { dungRap(+b.dataset.phanSo); $('#rap').scrollTo({ top: 0 }) }) }

  let henCo, coCu = [innerWidth, innerHeight]
  addEventListener('resize', () => { clearTimeout(henCo); henCo = setTimeout(() => { if (Math.abs(innerWidth - coCu[0]) < 2 && Math.abs(innerHeight - coCu[1]) < 80) return; coCu = [innerWidth, innerHeight]; if (manNay === 'rap') dungDanRap(); if (manNay === 'ha') dungDanHa() }, 200) })
  addEventListener('keydown', (e) => { if (manNay !== 'chieu') return; if (e.key === 'ArrowRight' && chieu.dataset.che === 'dien') $('#tiep').click(); if (e.key === ' ') { e.preventDefault(); tamDung() } if (e.key === 'Escape') veRap() })

  /* ---------- mở trang ---------- */
  const q = new URLSearchParams(location.hash.slice(1))
  $('#sk-rap .khan').innerHTML = N.khanGia(8)
  const batDau = () => {
    dungRap(+q.get('p') || 0); hienMan('rap')
    ranh(dungCuonPhim)
    // Cảnh đầu tập được dựng trước lúc rảnh: bấm "Mở màn" là diễn ngay.
    setTimeout(() => ranh(() => dungTruoc(P0().chu.slice(0, 2))), 900)
    const man = q.get('man')
    if (man === 'chieu') moTap('tap', { boQua: 1, i: +q.get('i') || 0 })
    else if (man === 'ha') haMan()
    else if (man === 'kho') moKho()
  }
  // Bóng thoại trong cảnh đo bề ngang chữ, nên đợi phông.
  Promise.race([Promise.all([document.fonts.load('700 20px "Be Vietnam Pro"', 'Anh ấy là mực!'), document.fonts.load('20px Paytone', 'Mở màn')]), cho(1500)]).then(batDau, batDau)
  window.RAP = { moTap, buoc, haMan, moKho, veRap, may: () => may, tap: () => TAP }
})()
