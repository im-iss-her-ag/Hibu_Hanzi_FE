/* NỀN: vùng đất vẽ bằng mảng màu phẳng, sinh theo cỡ màn hình. Hai bố cục riêng: dọc (điện thoại) và ngang (máy bàn).
   Toạ độ viết theo phần của bề ngang, bề cao. Màu lấy từ biến CSS nên đổi giờ trong ngày không phải vẽ lại. */
const BO_CUC = {
  doc: {
    nui: [[-.15,.405],[.08,.36],[.3,.40],[.56,.345],[.82,.395],[1.15,.35]],
    doi: [[-.15,.43],[.18,.452],[.46,.418],[.72,.452],[1.15,.415]],
    co: [[-.15,.468],[.28,.488],[.62,.458],[1.15,.48]],
    song: { p: [[.66,.452],[.74,.505],[.56,.542],[.2,.56],[0,.615],[-.18,.665]], r: [.012,.075] },
    duong: { p: [[.50,.462],[.36,.50],[.40,.568],[.63,.622],[.58,.70],[.43,.775],[.56,.825],[.83,.832],[1.02,.87],[1.12,.93]], r: [.018,.17] },
    moc: [[.40,.492],[.625,.620],[.455,.772],[.815,.832],[.93,.855]],
    la: 1,
  },
  ngang: {
    nui: [[-.1,.45],[.08,.37],[.25,.43],[.42,.35],[.6,.42],[.78,.33],[.92,.41],[1.1,.34]],
    doi: [[-.1,.49],[.2,.46],[.4,.50],[.62,.455],[.85,.495],[1.1,.445]],
    co: [[-.1,.535],[.24,.555],[.55,.51],[.8,.535],[1.1,.50]],
    song: { p: [[.335,.48],[.375,.575],[.29,.62],[.15,.66],[.11,.75],[.0,.80],[-.08,.86]], r: [.012,.085] },
    duong: { p: [[-.04,.56],[.11,.585],[.20,.64],[.29,.72],[.40,.825],[.53,.855],[.66,.775],[.76,.742],[.85,.66],[.94,.628],[1.06,.60]], r: [.03,.085] },
    moc: [[.108,.585],[.283,.712],[.505,.853],[.752,.743],[.918,.634]],
    la: 0,
  },
}

/** Đường mềm qua các điểm (Catmull-Rom). */
const quaDiem = (p) => { let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}` }
  return d }
const layMau = (p, n = 8) => { const R = []
  for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c
    for (let k = 0; k < n; k++) { const t = k / n, q = [0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t)); R.push(q) } }
  R.push(p.at(-1)); return R }
/** Dải thuôn: hẹp ở xa (trên), rộng dần khi lại gần (dưới). */
const daiThuon = (p, r0, r1, nhan = 1) => { const q = layMau(p, 10), y0 = Math.min(...q.map((v) => v[1])), y1 = Math.max(...q.map((v) => v[1])), L = [], P = []
  q.forEach((v, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1
    const k = (v[1] - y0) / (y1 - y0 || 1), w = (r0 + (r1 - r0) * k) * nhan / 2; L.push([v[0] - dy / l * w, v[1] + dx / l * w]); P.unshift([v[0] + dy / l * w, v[1] - dx / l * w]) })
  return 'M' + [...L, ...P].map((v) => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join('L') + 'Z' }

function veNen(W, H, kieu) {
  const B = BO_CUC[kieu], le = 48, xy = ([x, y]) => [x * W, y * H]
  const lop = (ten, trong) => `<svg class="lop-nen ${ten}" viewBox="${-le} 0 ${W + le * 2} ${H * 1.3}" width="${W + le * 2}" height="${H * 1.3}" preserveAspectRatio="none" aria-hidden="true">${trong}</svg>`
  const duoi = (p, mau, them = '') => `<path d="${quaDiem(p.map(xy))}L${W * 1.2} ${H * 1.3}L${-W * .2} ${H * 1.3}Z" style="fill:var(${mau})" ${them}/>`
  const r = rand(20261231), tron = (cx, cy, rx, ry, mau, them = '') => `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" style="fill:var(${mau})" ${them}/>`
  const U = kieu === 'doc' ? W : H

  /* Trời: hai dải màu phẳng sát chân trời */
  const troi = lop('troi', duoi([[-.2,.20],[.2,.235],[.5,.19],[.8,.245],[1.2,.20]], '--troi2') + duoi([[-.2,.315],[.3,.28],[.55,.33],[.85,.29],[1.2,.32]], '--troi3'))

  /* Núi xa: hai lớp đỉnh tròn */
  const xa2 = B.nui.map(([x, y], i) => [x + .09, y - .04 - (i % 2) * .018])
  const xa = lop('xa', duoi(xa2, '--xa2') + duoi(B.nui, '--xa'))

  /* Đồi giữa, có những bụi tròn làm chiều sâu */
  let bui = ''; const dm = layMau(B.doi.map(xy), 14)
  for (let i = 3; i < dm.length - 3; i += 2) { if (r() < .42) continue; const [x, y] = dm[i], s = U * (.008 + r() * .014); bui += tron(x, y + s * .25, s, s * 1.15, '--bui') }
  const giua = lop('giua', duoi(B.doi, '--giua') + bui)

  /* Đồng cỏ, sông, đường */
  const S_ = B.song.p.map(xy), D = B.duong.p.map(xy)
  const [sr0, sr1] = B.song.r.map((v) => v * U * (kieu === 'doc' ? 1.5 : 1)), [dr0, dr1] = B.duong.r.map((v) => v * U)
  let dom = ''
  for (let i = 0; i < 46; i++) { const x = r() * W * 1.1 - W * .05, t = r(), y = H * (.50 + t * .5), s = U * (.006 + t * .012)
    dom += `<path d="M${x - s} ${y}q${s * .2} ${-s * 1.1} ${s * .5} ${-s * .2}q${s * .4} ${-s * 1.6} ${s * .8} ${0}q${s * .5} ${-s * .9} ${s * .7} ${s * .2}z" style="fill:var(--co2)" opacity=".75"/>` }
  const vat1 = [[-.2,.77],[.22,.72],[.55,.80],[.86,.735],[1.2,.77]]
  /* Cầu: đoạn đường nào đè lên sông thì lát ván, có hai thành */
  const q = layMau(D, 24), sm = layMau(S_, 24), tren = q.filter(([x, y]) => sm.some(([u, v]) => Math.hypot(x - u, y - v) < sr1 * (kieu === 'doc' ? .34 : .42) + U * .004))
  let cau = ''
  if (tren.length > 2) {
    const i0 = q.indexOf(tren[0]), i1 = i0 + tren.length - 1, doan = q.slice(Math.max(0, i0 - 2), Math.min(q.length, i1 + 3)), a = doan[0], z = doan.at(-1)
    const gx = z[0] - a[0], gy = z[1] - a[1], l = Math.hypot(gx, gy) || 1, rong = dr0 + (dr1 - dr0) * ((a[1] + z[1]) / 2 / H - .45) * 1.8, nx = -gy / l * rong * .62, ny = gx / l * rong * .62
    const d = (lx, ly) => 'M' + doan.map(([x, y]) => `${(x + lx).toFixed(1)} ${(y + ly).toFixed(1)}`).join('L')
    cau = `<g fill="none" stroke-linejoin="round"><path d="${d(0, rong * .22)}" stroke="#000" opacity=".16" stroke-width="${rong * 1.3}"/><path d="${d(0, rong * .1)}" stroke="#7e4522" stroke-width="${rong * 1.22}"/><path d="${d(0, 0)}" stroke="#d58c4e" stroke-width="${rong * 1.1}"/>
      <path d="${d(0, 0)}" stroke="#a9632f" stroke-width="${rong}" stroke-dasharray="${U * .004} ${U * .017}"/>
      ${[1, -1].map((s) => `<path d="${d(nx * s, ny * s - rong * .28)}" stroke="#8a4a26" stroke-width="${Math.max(4, U * .011)}" stroke-linecap="round"/>${[0, .5, 1].map((k) => { const p = doan[Math.round(k * (doan.length - 1))]; return `<path d="M${p[0] + nx * s} ${p[1] + ny * s + rong * .06}v${-rong * .42}" stroke="#8a4a26" stroke-width="${Math.max(4, U * .012)}" stroke-linecap="round"/>` }).join('')}`).join('')}</g>`
  }
  const song = `<path class="long-song" d="${daiThuon(S_, sr0, sr1, 1.34)}" style="fill:var(--bo)"/>
    <path class="nuoc" d="${daiThuon(S_, sr0, sr1)}" style="fill:var(--song)"/>
    <path class="nuoc" d="${daiThuon(S_.map(([x, y]) => [x, y - sr1 * .08]), sr0 * .4, sr1 * .3)}" style="fill:var(--song2)"/>
    <g class="kho-can">${[2, 5, 8, 11, 14].map((i) => { const q = layMau(S_, 3)[i]; return q ? tron(q[0] + 4, q[1], 3 + i * .5, 2 + i * .25, '--soi') : '' }).join('')}</g>`
  const duong = `<path d="${daiThuon(D, dr0, dr1, 1.22)}" style="fill:var(--le-duong)"/><path d="${daiThuon(D, dr0, dr1)}" style="fill:var(--duong)"/>
    <path d="${quaDiem(D)}" fill="none" style="stroke:var(--le-duong)" stroke-width="${U * .007}" stroke-linecap="round" stroke-dasharray="${U * .012} ${U * .03}"/>`
  const dat = lop('dat', duoi(B.co, '--co') + duoi(vat1, '--co-gan') + dom + song + duong + cau)

  /* Lá to hai góc dưới: chỉ để tạo chiều sâu, không có mắt */
  const la = (x, y, dai, rong, goc, mau) => `<g transform="translate(${x} ${y}) rotate(${goc})"><path d="M0 0C${rong} ${-dai * .25} ${rong * .8} ${-dai * .75} 0 ${-dai}C${-rong * .8} ${-dai * .75} ${-rong} ${-dai * .25} 0 0Z" style="fill:var(${mau})"/><path d="M0 0V${-dai * .82}" style="stroke:var(--gan)" stroke-width="${Math.max(2, rong * .08)}" stroke-linecap="round"/></g>`
  const chum = (x, y, k, s) => la(x, y, U * .24 * s, U * .055 * s, k * 58, '--la1') + la(x, y, U * .31 * s, U * .062 * s, k * 26, '--la2') + la(x, y, U * .18 * s, U * .045 * s, k * 86, '--la2') + la(x, y, U * .2 * s, U * .046 * s, k * -6, '--la1')
  const s = kieu === 'doc' ? .92 : .95
  const truoc = lop('truoc', `<g class="dua dua-t">${chum(-U * .06, H + U * .03, 1, s)}</g><g class="dua dua-p">${chum(W + U * .06, H + U * .03, -1, s)}</g>`)
  return { troi, xa, giua, dat, truoc }
}
