/* 6. SỐ ĐẾM: nhân vật, đồ vật và cảnh của nhóm.
   Cả nhóm một nhân vật, một tấm bảng: bảng ở trên đỉnh đầu, hai tay đỡ hai góc dưới. Tay và bảng cùng tính từ nhip(t) nên không bao giờ rời nhau. */
{
  const Y = -131, CAO = 62
  /** Nhịp giơ bảng ở giây t: y lên xuống (đơn vị của mực), g nghiêng (độ). Hạ lấy đà ở 2,3, đẩy vút lên, lắc hai cái khoe, rồi yên. */
  const nhip = (t) => { const a = t - 2.3, b = t - 2.62; return { y: a < 0 ? 0 : b < 0 ? 9 * muot(a / 0.26) : b < 3 ? tron(9, -8, nay(b / 0.34)) * (1 - muot((b - 2) / 0.6)) : 0, g: b < 0 ? 0 : 7 * S((b - 0.15) * 7.2) * kep((b - 0.15) / 0.2) * (1 - muot((b - 0.9) / 0.9)) } }
  const xoay = (g, [x, y], [X, Z]) => { const a = (g * PI) / 180, u = x - X, v = y - Z; return [X + u * C(a) - v * S(a), Z + u * S(a) + v * C(a)] }
  /** Mặt bảng, gốc ở giữa mép dưới. */
  const matBang = (so, rong, m, co) => { const r = rong / 2, H = CAO; return mien(outline([[-r + 7, -H, 0.6], [0, -H - 0.8], [r - 7, -H + 0.6, 0.6], [r, -H + 7, 0.6], [r - 0.6, -H / 2], [r + 0.4, -7, 0.6], [r - 7, 0, 0.6], [0, 0.6], [-r + 7, 0, 0.6], [-r, -7, 0.6], [-r + 0.6, -H / 2], [-r, -H + 7, 0.6]]), m) + mien(`M${-r + 9} ${-H + 5}H${r - 9}Q${r - 5} ${-H + 5} ${r - 5} ${-H + 9}V-9Q${r - 5}-5 ${r - 9}-5H${-r + 9}Q${-r + 5}-5 ${-r + 5}-9V${-H + 9}Q${-r + 5} ${-H + 5} ${-r + 9} ${-H + 5}Z`, M.trang) + `<text x="0" y="${f(-H / 2 + co * 0.355)}" text-anchor="middle" font-size="${co}" fill="${m}">${so}</text>` }
  const rongBang = (so, co) => Math.max(60, [...so].reduce((a, c) => a + (c === '.' ? 0.28 : 0.63), 0) * co + 28)
  const coChu = (so) => (so.length < 3 ? 54 : so.length < 6 ? 46 : so.length < 7 ? 42 : 28)
  /** Đầu ngón tay nắm mép dưới bảng: cánh tay đi sau thân, chỉ ngón tay đè lên bảng. */
  const ngon = (x, tay = 'TP') => [...tay].map((k) => `<ellipse cx="${phia(k) * x}" cy="-4" rx="5.400" ry="8" fill="${M.muc}"/>`).join('')
  const choTay = (rong) => Math.min(44, rong / 2 - 5)
  Object.assign(DO_THEM, {
    /** bangso 5 son: bảng số giơ trên đầu. Cảnh dùng DO_CANH.gioBang trong sua để tay đỡ đúng góc bảng. */
    bangso: (k, so, m = 'son', tay = 'TP') => [{ lop: 'truoc', thu: 0, goc: [0, Y], vien: 1, dong: (t) => { const n = nhip(t); return `translate(0 ${f(Y + n.y)}) rotate(${f(n.g)})` }, ve: matBang(so, rongBang(so, coChu(so)), M[m], coChu(so)) + ngon(choTay(rongBang(so, coChu(so))), tay) }],
    /** bangchay a b m: bảng lật số chạy 0 tới 9 từ giây a, mỗi số b giây, rồi về 0. */
    bangchay: (k, a, b, m = 'cham') => [{ lop: 'truoc', thu: 0, goc: [0, Y], vien: 1, ve: matBang('0', 64, M[m], 54) + ngon(choTay(64)), dong: () => `translate(0 ${Y})`, song: (g, t) => { const u = (t - a) / b, i = kep(Math.floor(u) + 1, 0, 10), so = String(i % 10), e = g.querySelector('text'), l = u > -0.3 && u < 9.7 ? Math.abs(u - Math.round(u)) : 1; if (e.textContent !== so) e.textContent = so; e.setAttribute('transform', `translate(0 ${-CAO / 2}) scale(1 ${kep(l / 0.22, 0.06).toFixed(2)}) translate(0 ${CAO / 2})`) } }],
  })
  /** Tay đỡ bảng: tay nào, bảng rộng bao nhiêu. */
  DO_CANH.gioBang = (p, t, rong, tay = 'TP', yen = 0) => { const n = yen ? { y: 0, g: 0 } : nhip(t); for (const k of tay) p.tay[k] = { c: xoay(n.g, [phia(k) * choTay(rong), Y + n.y], [0, Y + n.y]), k: 0.9, dai: 60, nghi: false } }
  DO_CANH.matBang = matBang
  const dienSo = (v) => [`1.2 ${v} nhin ta`, `2.55 ${v} nhay 1 10`, `2.7 ${v} mat vui 1.5`, `4.9 ${v} nhin len`, `5.9 ${v} nhin ta`, `6.6 ${v} nhun 0.8`]
  const SO = { 零: ['0', 'lam'], 一: ['1', 'son'], 二: ['2', 'cham'], 三: ['3', 'luc'], 四: ['4', 'tia'], 五: ['5', 'cam'], 六: ['6', 'ngoc'], 七: ['7', 'hong'], 八: ['8', 'nau'], 九: ['9', 'cham'], 十: ['10', 'son'], 百: ['100', 'son'], 千: ['1.000', 'ngoc'], 万: ['10.000', 'tia'], 亿: ['100.000.000', 'cham'] }
  for (const [c, [so, m]] of Object.entries(SO)) {
    const ai = c === '百' ? 'ong' : 'muc', rong = rongBang(so, coChu(so))
    CANH[c] = { lon: ai === 'ong' ? 4.35 : 4.6, dat: 936, vai: { [ai]: { x: 512, them: [`bangso ${so} ${m}${ai === 'ong' ? ' T' : ''}`] } }, dien: dienSo(ai), sua: (the, ta) => DO_CANH.gioBang(the[ai], ta, rong, ai === 'ong' ? 'T' : 'TP') }
  }

  Object.assign(NHAN_VAT, {
    giay: vat('Chiếc giày', 96, 62, outline([[-40, -60, 0.6], [-22, -61], [-8, -56, 0.7], [4, -42], [22, -32], [42, -25], [50, -13], [48, -2, 0.6], [38, 0, 0.6], [0, 0], [-36, 0, 0.6], [-46, -4, 0.6], [-46, -28], [-45, -48]]), { giua: -14, x: 11.5, y: -26, to: 1.35 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-60-11Q0-7 60-11V4H-60Z', M.trang) + mien('M27-40C24-28 28-18 36-8H60V-40Z', M.trang) + vach('M-46-3Q0-1 50-4', '#d8cdb6', 2) }, { lop: 'ao', thu: 1, goc: [-30, -60], ve: mien('M-50-66H-6V-55Q-26-50-50-54Z', M.chamDam) }, { lop: 'than', thu: 2, goc: [0, -44], ve: vach('M-4-46L6-53M5-38L14-46M14-32.500L22-40', M.trang, 3.6) }], { mau: { mau: M.son } }),
  })
  /** Hai con giữ chung một tấm bảng ở giữa: a cầm góc trái bằng tay trái, b cầm góc phải bằng tay phải. */
  const bangChung = (x, a, b, so, m, { y, z, tu = 0 }) => {
    const g = el(x.truoc, 'g'), r = 48; g.innerHTML = matBang(so, r * 2, M[m], 50) + ngon(r - 5)
    return (ta, the, { hien }) => {
      const u = ta - 3.1, k = (tu ? nay((ta - tu) / 0.4) : 1) * hien, da = u < 0 ? 0 : u < 0.26 ? 22 * muot(u / 0.26) : tron(22, -26, nay((u - 0.26) / 0.34)) * (1 - muot((u - 2) / 0.6)), g0 = u < 0.4 ? 0 : 5 * S((u - 0.4) * 7) * (1 - muot((u - 1.1) / 0.9)), Yb = y + da
      g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(512 ${f(Yb)}) rotate(${f(g0)}) scale(${(z * k).toFixed(3)})`)
      const len = tu ? muot((ta - tu + 0.25) / 0.4) * muot((8.1 - ta) / 0.35) : muot((ta - 0.15) / 0.4)
      for (const [n, t, s] of [[a, 'T', -1], [b, 'P', 1]]) { const q = xoay(g0, [512 + s * (r - 5) * z, Yb], [512, Yb]), c = x.vai[n].m.vaoRieng(the[n], q); the[n].tay[t] = phaTay(the[n].tay[t], { c, k: 0.75, dai: 60 }, len); if (len > 0.05) the[n].tay[t].nghi = false }
    }
  }
  const truot = (ta) => { const u = kep(ta - 1.75, 0, 9); return 1 - Math.exp(-u * 4.2) * (1 + u * 1.5) }
  Object.assign(CANH, {
    数: { lon: 4.6, dat: 936, vai: { muc: { x: 512, them: ['bangchay 1.5 0.45 cham'] } }, dien: ['1.1 muc nhin len', '6.3 muc nhin ta', '6.5 muc nhun 1.6', '6.6 muc mat vui 0.9'], sua: (the, ta) => { const p = the.muc, u = (ta - 1.5) / 0.45; DO_CANH.gioBang(p, ta, 64, 'TP', 1); if (u > 0 && u < 10) p.q += 0.022 * S((u % 1) * PI * 2) } },
    两: { lon: 4.5, dat: 930, vai: { t1: { ai: 'tao', x: 176, lon: 0.6 }, t2: { ai: 'tao', x: 848, lon: 0.6 }, muc: { x: 512, them: ['bangso 2 son'] } }, dien: [...dienSo('muc'), '1.4 t1 nhin muc', '1.5 t2 nhin muc', '2.3 t1 nhin ta', '2.4 t2 nhin ta', '3.3 t1 nhay 1 26', '3.75 t2 nhay 1 26', '4.6 t1 mat vui 1', '4.7 t2 mat vui 1'], sua: (the, ta) => DO_CANH.gioBang(the.muc, ta, 60) },
    双: { lon: 4.5, dat: 930, vai: { g1: { ai: 'giay', x: 576, lon: 0.86, y: 888 }, g2: { ai: 'giay', x: 766, lon: 0.86, y: 940 }, muc: { x: 236, them: ['bangso 2 cham'] } }, dien: [...dienSo('muc'), '1.4 g1 nhin muc', '1.5 g2 nhin muc', '2.4 g1 nhin ta', '2.5 g2 nhin ta', '5.6 g1 mat vui 1.1', '5.7 g2 mat vui 1.1'],
      // Đôi giày giậm chân tại chỗ: trái, phải, trái, phải.
      sua: (the, ta) => { DO_CANH.gioBang(the.muc, ta, 60); const u = (ta - 3.2) / 0.36; if (u > 0 && u < 6) { const p = Math.floor(u) % 2 ? the.g2 : the.g1, z = S((u % 1) * PI); p.dy -= 15 * z; p.rot -= 11 * z; p.bong = z } } },
    俩: { lon: 4.4, dat: 936, vai: { mot: { ai: 'muc', x: 352, the: { P: 'ep' } }, hai: { ai: 'muc', x: 672, the: { T: 'ep' } } }, dien: ['1.2 mot nhin hai', '1.35 hai nhin mot', '2.4 mot nhin ta', '2.5 hai nhin ta', '3.4 mot nhay 1 10', '3.4 hai nhay 1 10', '3.6 mot mat vui 1.4', '3.6 hai mat vui 1.4', '6 mot nhin hai', '6.1 hai nhin mot', '7 mot nhin ta', '7 hai nhin ta'],
      dung(x) { const k = DO_CANH.khoacVai(x, ['mot P hai 0.35 7.6', 'hai T mot 0.5 7.55']), b = bangChung(x, 'mot', 'hai', '2', 'son', { y: 408, z: 4.4 }); return (ta, the, h) => { k(ta, the); b(ta, the, h) } } },
    倍: { lon: 4.4, dat: 936, D: 8.6, vai: { mot: { ai: 'muc', x: 352 }, hai: { ai: 'muc', x: 672 } }, dien: ['0.9 mot nhin ta', '0.9 hai nhin ta', '1.5 mot mat ngu 0.4', '1.5 hai mat ngu 0.4', '2.3 mot tay P ep 0.4', '2.3 hai tay T ep 0.4', '2.3 mot nhin hai', '2.3 hai nhin mot', '2.6 mot giatminh', '2.6 hai giatminh', '3.3 mot nhin ta', '3.3 hai nhin ta', '3.8 mot mat vui 1.4', '3.8 hai mat vui 1.4', '6 mot nhin hai', '6 hai nhin mot', '7 mot nhin ta', '7 hai nhin ta'],
      // Một con phình ra, tách làm hai con y hệt, rồi cùng giơ bảng ×2.
      sua: (the, ta, vai) => { const z = truot(ta), k = 160 / vai.mot.m.s, v = kep(ta - 1.85, 0, 9); the.mot.dx += k * (1 - z); the.hai.dx -= k * (1 - z); const da = S(kep((ta - 1.35) / 0.5) * PI) * 0.12 - 0.1 * Math.exp(-v * 5) * S(v * 16), g = 9 * S(kep((ta - 1.75) / 0.7) * PI); the.mot.q += da; the.hai.q += da; the.mot.rot -= g; the.hai.rot += g },
      dung(x) { return bangChung(x, 'mot', 'hai', '×2', 'son', { y: 408, z: 4.4, tu: 2.9 }) } },
    半: { lon: 4.5, dat: 900, vai: { muc: { x: 200, lon: 0.92, the: { P: 'thu' }, them: ['kiem P 20 2.5'] } }, dien: ['1.2 muc nhin phai', '2.2 muc nhun 1.2', '3.3 muc nhin ta', '3.6 muc mat vui 1.2', '5.2 muc nhin phai', '7 muc nhin ta'],
      dung(x) {
        // Chữ 半 đứng cạnh, bị chém dọc làm hai nửa bằng nhau: hai nửa ngả ra, rồi khép lại.
        const Z = 0.62, X0 = 664 - 512 * Z, cx = 512, nua = [0, 1].map((i) => { const g = el(x.sau, 'g'), id = maId('nua'); el(el(g, 'clipPath', { id }), 'rect', { x: i ? cx : -200, y: -300, width: 712, height: 1700 }); const h = el(el(g, 'g', { 'clip-path': `url(#${id})` }), 'g', { transform: 'translate(0 900) scale(1 -1)' }); for (const d of CHU['半'].net) el(h, 'path', { d }); return [g, h] }), vet = el(x.truoc, 'path', { d: 'M664 160Q672 520 660 900Q654 520 664 160Z', fill: M.trang })
        return (ta, the, { hien }) => {
          const u = ta - 2.64, k = u < 0 ? 0 : nay(u / 0.45) * (1 - muot((ta - 6.7) / 0.5)); nua.forEach(([g, h], i) => { const s = i ? 1 : -1; h.style.fill = i && k > 0.05 ? M.son : 'var(--muc)'; g.setAttribute('transform', `translate(${f(X0 + s * 40 * k)} ${f(268 + 632 * (1 - hien))}) scale(${Z} ${(Z * hien).toFixed(3)}) rotate(${f(s * 7 * k)} 512 860)`) })
          const v = kep((ta - 2.56) / 0.26); vet.style.opacity = v > 0 && v < 1 ? f(S(v * PI) * 10) / 10 : 0
        }
      } },
  })
}
