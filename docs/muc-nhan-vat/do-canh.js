/* ĐỒ DỰNG CẢNH, dùng chung cho mọi nhóm chữ. Nạp sau khung.js và nhan-vat.js.
   Đơn vị giống của mực: Mực bố cao 124. Gốc toạ độ ở giữa chân đồ vật, mặt đất là y = 0.
   Cách dùng nhanh trong CANH[c].dung:
     const nha = DO_CANH.datNha(x.sau, x.kieu, { x: 400, y: 880, lon: 3.4 })      dựng nhà vào lớp sau
     return (ta, the, { hien }) => nha(hien, muot((ta - 1.6) / 0.7), ta)          hien: nhà mọc lên, số giữa: cửa mở từ 0 tới 1, số cuối: giờ cho khói bếp (bỏ trống thì không khói)
   Chỉ cần hình đứng yên thì lấy chuỗi SVG: DO_CANH.nha(kieu, { mo: 1 }). */
const DO_CANH = {
  /* ---------- Chữ Hán làm hình trong cảnh ---------- */
  /** Chuỗi SVG một chữ Hán đúng nét của app, tâm ở (x, y), cạnh ô chữ là lon. Có mọi chữ trong CHU và NET_THEM; thiếu chữ nào thì nhắn main. */
  chuHan: (c, { x = 0, y = 0, lon = 60, mau = MAU_SAC.muc } = {}) => `<g fill="${mau}" transform="translate(${f(x)} ${f(y)}) scale(${(lon / 1024).toFixed(4)}) translate(-512 388) scale(1 -1)">${(CHU[c]?.net ?? NET_THEM[c]).map((d) => `<path d="${d}"/>`).join('')}</g>`,
  /* ---------- Ngôi nhà đỏ ---------- */
  /** Kích thước nhà theo bề rộng tường. Rộng từ 268 trở lên thì có thêm hai cửa sổ hai bên cửa. */
  coNha: ({ rong = 188, cua = 108 } = {}) => ({ R: rong / 2, tuong: 142, dinh: 142 + 36 + rong * 0.36, c: cua / 2, vai: 100, vom: 128 }),
  /** Chuỗi SVG của nhà. o = { rong, cua: bề rộng cửa, mo: cửa mở tới đâu }. Mở đóng về sau thì gọi DO_CANH.moCua(nhóm, 0…1). */
  nha(kieu, o = {}) {
    const mau = kieu === 'mau', { R, tuong: H, dinh: A, c, vai, vom } = DO_CANH.coNha(o), M = MAU_SAC
    const tuong = mau ? M.son : SON, mai = mau ? '#8c2a22' : MUC, khung = mau ? M.trang : GIAY, trong = mau ? '#f6d488' : GIAY, k = R + 20, d = (A - H) / R, day = 25
    // Mái: hai tấm dày gặp nhau ở nóc, đầu mái cắt đứng, hơi vểnh như cắt giấy.
    const maiNha = `M${-k} ${f(-H + 20 * d - 2)}L-2 ${f(-A - 1)}Q0 ${f(-A - 3)} 3 ${f(-A)}L${k + 1} ${f(-H + 20 * d)}L${k - 1} ${f(-H + 20 * d - day)}L4 ${f(-A - day - 5)}Q0 ${f(-A - day - 9)}-5 ${f(-A - day - 4)}L${-k - 1} ${f(-H + 20 * d - day - 1)}Z`
    const oKhung = `M${-c} 0L${-c} ${-vai}C${-c} ${-vom + 8} ${-c * 0.55} ${-vom} 0 ${-vom}C${c * 0.55} ${-vom} ${c} ${-vom + 8} ${c} ${-vai}L${c} 0Z`
    const cuaSo = (x, y, w, h) => mien(`M${x - w} ${y - h}L${x + w} ${y - h - 0.8}L${x + w - 0.6} ${y + h}L${x - w + 0.5} ${y + h}Z`, trong, `stroke="${khung}" stroke-width="5" stroke-linejoin="round"`) + vach(`M${x} ${y - h}V${y + h}M${x - w} ${y}H${x + w}`, mau ? khung : MUC, 3.200) + vach(`M${x - w - 4} ${y + h + 5}H${x + w + 4}`, mau ? '#8c2a22' : MUC, 5)
    const yTron = -(H + (A - H) * 0.34), xSo = (R + c) / 2
    return `<ellipse class="dat" cx="0" cy="1" rx="${R + 26}" ry="8"/>`
      + mien(`M${R * 0.42} ${f(-H - 20)}L${f(R * 0.43)} ${f(-A - 24)}L${f(R * 0.43 + 25)} ${f(-A - 24.500)}L${f(R * 0.42 + 26)} ${f(-H - 20)}Z`, mau ? '#a93327' : tuong, `stroke="${mau ? '#a93327' : tuong}" stroke-width="4" stroke-linejoin="round"`)
      + mien(`M${f(R * 0.43 - 5)} ${f(-A - 23)}H${f(R * 0.43 + 30)}V${f(-A - 32)}H${f(R * 0.43 - 5)}Z`, mai, `stroke="${GIAY}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"`)
      + mien(`M${-R} 0L${-R + 2.5} ${-H}L0 ${f(-A)}L${R - 2} ${-H - 1}L${R + 0.5} 0Z`, tuong, `stroke="${tuong}" stroke-width="5" stroke-linejoin="round"`)
      + mien(maiNha, mai, `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`)
      + `<g transform="translate(0 ${f(yTron)})">${mien('M-13 15V-3C-13-20 13-20 13-3V15Z', trong, `stroke="${khung}" stroke-width="5" stroke-linejoin="round"`)}${vach('M0-15V15M-13 1H13', mau ? khung : MUC, 3.200)}${vach('M-18 20H18', mau ? '#8c2a22' : MUC, 5)}</g>`
      + (xSo - c > 34 ? cuaSo(-xSo, -72, 17, 21) + cuaSo(xSo, -72, 17, 21) : '')
      + `<g class="cua" data-c="${c}">` + vach(oKhung.slice(0, -1), khung, 9, 'style="stroke-linecap:butt"') + mien(oKhung, trong)
      + (mau ? mien(`M${-c + 14} 0L${-c + 26}-14H${c - 26}L${c - 14} 0Z`, '#e6b75e') : vach(`M${-c + 20}-10H${c - 20}`, 'var(--ke)', 4))
      + [-1, 1].map((s) => `<g class="canh" data-s="${s}"><path fill="${mau ? M.nau : MUC}" stroke="${khung}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/><path fill="none" stroke="${mau ? '#a4663f' : GIAY}" stroke-width="2.200" stroke-linejoin="round"/><circle r="3.400" fill="${mau ? M.nghe : GIAY}"/></g>`).join('') + '</g>'
      + mien(`M${-c - 13}-5.500L${c + 13}-6L${c + 16} 1.500H${-c - 16}Z`, mau ? '#cdbfa3' : MUC, `stroke="${GIAY}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"`)
  },
  /** Mở cửa nhà: m từ 0 (đóng) tới 1 (hai cánh mở hẳn, áp vào tường). g là nhóm SVG đang chứa chuỗi của nha(). */
  moCua(g, m) {
    for (const e of (g.canhCua ??= [...g.querySelectorAll('.canh')])) {
      const s = +e.dataset.s, c = +e.parentNode.dataset.c, goc = kep(m, 0, 1.1) * 2.1, co = C(goc), si = S(goc)
      // u: từ bản lề (0) ra mép tự do (1). Cánh mở về phía người xem nên mép tự do to dần ra.
      const q = (u, y) => { const k = 1 + 0.13 * u * si; return `${f(s * (c - c * u * co))} ${f(-58 + (y + 58) * k)}` }, vom = (u) => -100 - 28 * Math.sin(Math.acos(kep(1 - u)) ) , U = [0, 0.06, 0.15, 0.28, 0.45, 0.65, 0.85, 1]
      const [canh, o, num] = e.children; canh.setAttribute('d', `M${q(0, 0)}L${U.map((u) => q(u, vom(u))).join('L')}L${q(1, 0)}Z`)
      o.setAttribute('d', [[-92, -58], [-46, -14]].map(([a, b]) => `M${q(0.24, a)}L${q(0.78, a)}L${q(0.78, b)}L${q(0.24, b)}Z`).join('')); const [x, y] = q(0.88, -52).split(' '); num.setAttribute('cx', x); num.setAttribute('cy', y); num.setAttribute('rx', 3)
    }
  },
  /** Dựng nhà vào một lớp. Trả về hàm (hien, mo, t) gọi mỗi khung hình: nhà mọc từ đất lên, cửa mở, khói bếp bay. */
  datNha(cha, kieu, { x = 512, y = 884, lon = 3.4, ...o } = {}) {
    const g = el(cha, 'g'), { R, dinh } = DO_CANH.coNha(o); g.innerHTML = DO_CANH.nha(kieu, o); DO_CANH.moCua(g, o.mo ?? 0)
    const khoi = [0, 1, 2].map(() => el(g, 'circle', { class: 'dat' })); g.prepend(...khoi)
    return (hien, mo = 0, t) => {
      khoi.forEach((e, i) => { const u = t === undefined ? 0 : (((t / 3.6 + i / 3) % 1) + 1) % 1; e.setAttribute('r', f(u && 4 + 8 * u)); e.setAttribute('cx', f(R * 0.43 + 13 + 16 * u * u + S(u * 6 + i) * 3)); e.setAttribute('cy', f(-dinh - 30 - 34 * u)); e.style.opacity = f(S(u * PI) * hien * 10) / 10 })
      g.style.display = hien > 0.01 ? '' : 'none'; if (hien <= 0.01) return; g.setAttribute('transform', `translate(${x} ${y}) scale(${f(lon * (0.55 + 0.45 * hien) * 100) / 100} ${f(lon * hien * 100) / 100})`); if (g.mo !== mo) DO_CANH.moCua(g, (g.mo = mo))
    }
  },
}
