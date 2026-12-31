/* PHÔNG NỀN. Mỗi lớp là một phần tử riêng, chỉ chuyển transform và opacity nên trình duyệt ghép lớp được, không vẽ lại.
   Hình: mảng màu phẳng, không viền, cùng họ với cảnh Diễn. */
window.CANH_NEN = (() => {
  const svg = (vb, than, them = '') => `<svg viewBox="${vb}" ${them} aria-hidden="true">${than}</svg>`
  const P = (d, m, them = '') => `<path d="${d}" fill="${m}" ${them}/>`
  const O = (x, y, r, m, them = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" ${them}/>`
  const lop = (cls, st, trong = '') => `<div class="l ${cls}" style="${st}">${trong}</div>`

  /** Quầng trời: mấy vòng tròn đồng tâm quanh mặt trời (trăng), thở rất chậm. */
  const quang = (ds) => ds.map(([co, m], i) => lop('quang', `--co:${co};background:${m};animation-delay:${-i * 1.3}s`)).join('')
  const may = (m, top, co, giay, tre) => lop('troi-may', `top:${top}%;width:${co}px;animation-duration:${giay}s;animation-delay:${-tre}s`, svg('0 0 200 90', P('M22 80C2 80 0 52 24 50C22 26 56 16 72 34C84 4 134 4 142 36C164 24 188 40 180 58C202 60 198 80 178 80Z', m)))
  const chimBay = (m, top, giay, tre) => lop('chim-bay', `top:${top}%;animation-duration:${giay}s;animation-delay:${-tre}s`, svg('0 0 60 30', P('M2 20Q16 0 30 17Q44 0 58 20Q44 12 30 25Q16 12 2 20Z', m)))
  const doi = (cls, d, m, them = '') => lop(cls, '', svg('0 0 400 100', P(d, m) + them, 'preserveAspectRatio="none"'))
  const san = (mat, van, mep) => lop('san-go', '', svg('0 0 400 100', `<rect width="400" height="100" fill="${mat}"/>` + P('M0 28H400M0 58H400', 'none', `stroke="${van}" stroke-width="2"`)
    + [[40, 0, 28], [150, 0, 28], [300, 0, 28], [95, 28, 58], [228, 28, 58], [360, 28, 58], [46, 58, 100], [178, 58, 100], [296, 58, 100]].map(([x, a, b]) => P(`M${x} ${a}V${b}`, 'none', `stroke="${van}" stroke-width="2"`)).join('')
    + `<rect width="400" height="7" fill="${mep}"/>`, 'preserveAspectRatio="none"'))

  const denLong = (x, dai, co, tre, m = '#d33f2f') => lop('den-long', `left:${x}%;--dai:${dai}px;width:${co}px;animation-delay:${-tre}s`,
    `<i></i>` + svg('0 0 40 62', `<rect x="12" y="0" width="16" height="7" rx="2" fill="#f2b33d"/>` + P('M20 6C40 7 42 43 20 44C-2 43 0 7 20 6Z', m) + P('M20 6C28 14 28 36 20 44C12 36 12 14 20 6Z', '#f0653f') + `<rect x="12" y="43" width="16" height="6" rx="2" fill="#f2b33d"/>` + P('M16 49L14 61M20 49V62M24 49L26 61', 'none', 'stroke="#f2b33d" stroke-width="2" stroke-linecap="round"')))

  /* ---------- Phần 1: Nhà Mực, chiều về ---------- */
  const nha = () => {
    const nhaSVG = svg('-165 -262 330 272', DO_CANH.nha('mau', { rong: 268, mo: 1 }), 'class="san mau"')
    const tre = (s) => svg('0 0 100 220', [[30, 0], [56, 30], [74, 60]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="${220 - y}" rx="4" fill="#3f6b45"/>` + [0, 1, 2, 3].map((i) => `<rect x="${x - 1}" y="${y + 36 + i * 46}" width="11" height="4" fill="#2d5034"/>`).join('')).join('')
      + [[34, 12, -30], [34, 14, 200], [60, 42, -10], [60, 46, 160], [78, 76, 30], [20, 70, 190], [66, 108, -20], [36, 120, 170]].map(([x, y, g]) => P(`M${x} ${y}q22-10 40 2q-20 10-40-2Z`, '#4f8a55', `transform="rotate(${g} ${x} ${y})"`)).join(''), `style="transform:scaleX(${s})"`)
    return quang([[2.2, '#ee8250'], [1.55, '#f49c4f'], [1.02, '#f8b85a'], [0.62, '#fbd27a']]) + lop('mat-troi', '', svg('0 0 100 100', O(50, 50, 50, '#fff0b8')))
      + may('#ffe1b0', 9, 120, 58, 10) + may('#fbc58d', 24, 84, 76, 50) + may('#ffd6a0', 3, 70, 90, 74) + chimBay('#8c3a40', 17, 23, 6) + chimBay('#8c3a40', 21, 27, 8.5)
      + doi('xa', 'M0 100V56C40 26 82 30 118 52C150 70 168 20 214 22C262 24 270 64 310 52C340 42 372 30 400 40V100Z', '#c4545a')
      + doi('gan', 'M0 100V62C34 46 66 52 104 70C160 96 250 52 300 58C346 63 372 76 400 62V100Z', '#8e3b50')
      + lop('cay-trai', '', tre(1)) + lop('cay-phai', '', tre(-1)) + lop('nha', '', nhaSVG)
      + san('#b86a3c', '#96502c', '#e59a57') + denLong(13, 96, 30, 0.4) + denLong(84, 60, 34, 1.7) + denLong(77, 128, 20, 2.9, '#c93a2e')
  }

  /* ---------- Phần 2: Vườn Muông, trưa nắng ---------- */
  const vuon = () => {
    const la = (m, gan) => svg('0 0 120 160', P('M8 158C-6 90 20 26 112 4C120 74 90 138 8 158Z', m) + P('M10 154C36 108 62 68 100 24M36 110L30 80M54 86L86 84M70 62L66 40', 'none', `stroke="${gan}" stroke-width="4" stroke-linecap="round"`))
    const hoa = (x, b, co, m, tre) => lop('hoa', `left:${x}%;bottom:calc(var(--san) + ${b}px);width:${co}px;animation-delay:${-tre}s`, svg('0 0 60 90', P('M30 90C28 70 32 56 30 40', 'none', 'stroke="#2f7247" stroke-width="5" stroke-linecap="round"') + [0, 72, 144, 216, 288].map((g) => `<ellipse cx="30" cy="12" rx="10" ry="14" fill="${m}" transform="rotate(${g} 30 26)"/>`).join('') + O(30, 26, 8, '#ffd447')))
    const buom = (x, y, m, tre) => lop('buom', `left:${x}%;top:${y}%;animation-delay:${-tre}s`, svg('0 0 40 30', `<g class="c">${P('M20 15C10-6-4 4 4 15C-4 22 8 34 20 17Z', m)}</g><g class="c">${P('M20 15C30-6 44 4 36 15C44 22 32 34 20 17Z', m)}</g><rect x="18.500" y="7" width="3" height="18" rx="1.500" fill="#2b2a26"/>`))
    return quang([[2.2, '#36a39a'], [1.55, '#56bbab'], [1.02, '#80d0bc'], [0.6, '#b4e6c9']]) + lop('mat-troi', '', svg('0 0 100 100', O(50, 50, 50, '#ffdb4f')))
      + may('#f4fbec', 10, 128, 64, 20) + may('#dff3e4', 25, 80, 82, 60) + chimBay('#1f6660', 15, 25, 12)
      + doi('xa', 'M0 100V50C50 16 100 20 140 46C186 76 224 20 276 24C326 28 366 58 400 38V100Z', '#58a763')
      + doi('gan', 'M0 100V68C46 46 92 60 136 74C196 92 236 58 296 60C348 62 372 72 400 66V100Z', '#327a4a', [30, 74, 128, 262, 318, 366].map((x, i) => `<ellipse cx="${x}" cy="${78 + (i % 2) * 8}" rx="16" ry="8" fill="#28643d"/>`).join(''))
      + san('#8cbe56', '#7aab47', '#aed873') + lop('la l1', '', la('#2c6e45', '#4f9a62')) + lop('la l2', '', la('#3f8d52', '#66b472')) + lop('la l3', '', la('#2c6e45', '#4f9a62')) + lop('la l4', '', la('#4a9d58', '#76c07c'))
      + hoa(9, 0, 30, '#f06a8f', 0) + hoa(86, 4, 26, '#fffdf2', 1.2) + hoa(71, -16, 20, '#f59bb4', 2) + hoa(27, -18, 22, '#fffdf2', 0.6) + buom(17, 34, '#ffb23f', 0) + buom(79, 44, '#f06a8f', 3)
  }

  /* ---------- Phần 3: Trời Đất, đêm trăng ---------- */
  const dem = () => {
    let h = 7; const r = () => (h = (h * 48271) % 2147483647) / 2147483647
    const sao = Array.from({ length: 34 }, (_, i) => lop('sao', `left:${(r() * 100).toFixed(1)}%;top:${(r() * 56).toFixed(1)}%;--c:${(2 + r() * 4).toFixed(1)}px;animation-delay:${-(i % 7) * 0.45}s`)).join('')
    const song = (cls, m, b) => lop('song ' + cls, '', svg('0 0 800 60', P('M0 20' + Array.from({ length: 10 }, (_, i) => `Q${i * 80 + 20} ${b} ${i * 80 + 40} 20T${i * 80 + 80} 20`).join('') + 'V60H0Z', m), 'preserveAspectRatio="none"'))
    const troi = (x, tre, co) => lop('den-troi', `left:${x}%;width:${co}px;animation-delay:${-tre}s`, svg('0 0 30 40', P('M6 2H24C30 14 28 28 23 36H7C2 28 0 14 6 2Z', '#f7a23b') + P('M10 6H20C23 16 22 26 19 34H11C8 26 7 16 10 6Z', '#ffd36b')))
    return quang([[2.1, '#22336a'], [1.45, '#2a417f'], [0.95, '#365394'], [0.58, '#4a6aa8']]) + sao + may('#5670a8', 14, 130, 70, 30) + may('#465f99', 30, 90, 96, 70)
      + doi('xa', 'M0 100V60L58 18L104 56L150 34L206 70L262 10L318 62L356 40L400 64V100Z', '#1a2750', P('M262 10L244 31L256 27L264 35L272 26L281 29ZM58 18L45 29L56 27L62 33L70 28Z', '#c9d7ee'))
      + doi('gan', 'M0 100V70C44 54 84 62 128 80C190 104 244 64 306 66C352 68 376 80 400 70V100Z', '#131d3d')
      + troi(14, 0, 22) + troi(86, 9, 16) + troi(68, 15, 12)
      + san('#27567c', '#1f4766', '#3f7aa0') + song('s1', '#2f6b92', 4) + song('s2', '#1d4a6e', 38)
  }

  const DUNG = [nha, vuon, dem]
  const RAM = [['#a8322b', '#8a2420', '#c04436'], ['#17655b', '#114c45', '#22796c'], ['#333a78', '#272c5e', '#444c92']]

  /** Màn nhung buông hai bên và diềm trên. Mảng phẳng: nền, nếp tối, nếp sáng. */
  function manNhung(p, { ben = true } = {}) {
    const [m, t, s] = RAM[p]
    const rem = svg('0 0 100 600', P('M0 0H92C84 90 96 170 78 250C62 322 38 340 40 366C44 396 62 470 74 600H0Z', m) + P('M26 0H44C40 120 54 230 30 350C40 450 36 520 42 600H20C24 500 16 430 22 355C40 250 22 130 26 0Z', t)
      + P('M62 0H76C72 100 80 180 58 274C68 180 58 90 62 0ZM50 390C58 450 66 520 70 600H58C58 520 52 450 50 390Z', s) + P('M16 336C34 350 46 354 52 368C38 380 22 376 14 368Z', '#f2b33d') + O(46, 366, 8, '#f8cf6a'), 'preserveAspectRatio="none"')
    const diem = (i) => P(`M${i * 50} 0H${i * 50 + 50}V22C${i * 50 + 46} 46 ${i * 50 + 4} 46 ${i * 50} 22Z`, i % 2 ? m : s)
    return (ben ? lop('rem trai', '', rem) + lop('rem phai', '', rem) : '')
      + lop('diem', '', svg('0 0 800 50', Array.from({ length: 16 }, (_, i) => diem(i)).join('') + `<rect width="800" height="12" fill="${t}"/>` + Array.from({ length: 15 }, (_, i) => O(i * 50 + 50, 24, 5, '#f8cf6a')).join(''), 'preserveAspectRatio="xMidYMin slice"'))
  }

  /** Hàng khán giả: bóng đầu nhấp nhô. */
  const DANG = [
    P('M50 4C62 10 84 30 84 44C84 52 74 50 70 52C74 70 80 84 78 100H22C20 84 26 70 30 52C26 50 16 52 16 44C16 30 38 10 50 4Z', 'currentColor'), // mực
    P('M22 8L40 28Q50 25 60 28L78 8L80 44C84 54 80 66 72 70L78 100H22L28 70C20 66 16 54 20 44Z', 'currentColor'), // mèo
    P('M50 24C64 24 72 32 74 38C90 34 94 66 82 70C78 70 75 64 74 60C74 74 70 80 70 80L76 100H24L30 80C30 80 26 74 26 60C25 64 22 70 18 70C6 66 10 34 26 38C28 32 36 24 50 24Z', 'currentColor'), // chó
    P('M38 40C30 34 24 2 36 2C46 2 46 28 46 36H54C54 28 54 2 64 2C76 2 70 34 62 40C74 46 76 66 68 76L76 100H24L32 76C24 66 26 46 38 40Z', 'currentColor'), // thỏ
    P('M50 26C68 26 76 42 74 56L86 62L72 66C70 78 66 82 66 82L74 100H26L34 82C24 74 22 38 50 26ZM46 26C42 14 50 8 56 12C50 14 50 20 54 26Z', 'currentColor'), // chim
  ]
  const khanGia = (n) => Array.from({ length: n }, (_, i) => `<b style="--i:${i};animation-delay:${-((i * 0.73) % 2.9)}s">${svg('0 0 100 100', DANG[(i * 3 + (i > 4 ? 1 : 0)) % 5])}</b>`).join('')

  return {
    /** Vài thứ treo trên đầu màn ảnh, cho mỗi phần một không khí. Không che chỗ mực diễn. */
    treo(p, rem) {
      const la = (x, dai, m, tre) => lop('den-long', `left:${x}%;--dai:${dai}px;width:30px;animation-delay:${-tre}s`, '<i></i>' + svg('0 0 40 62', P('M20 0C40 16 38 44 20 60C2 44 0 16 20 0Z', m) + P('M20 6V54', 'none', 'stroke="#f3f8df" stroke-width="2.500" stroke-linecap="round"')))
      const sao = (x, dai, m, tre) => lop('den-long', `left:${x}%;--dai:${dai}px;width:26px;animation-delay:${-tre}s`, '<i></i>' + svg('0 0 40 62', P('M20 0L26 14L40 17L29 27L32 42L20 34L8 42L11 27L0 17L14 14Z', m)))
      const bo = [
        () => denLong(4, 52, 30, 0.4) + denLong(88, 74, 26, 1.7),
        () => la(5, 56, '#4f9a62', 0.3) + la(12, 34, '#2c6e45', 1.6) + la(88, 70, '#3f8d52', 2.4),
        () => sao(5, 50, '#f2b33d', 0.5) + sao(13, 30, '#f6d27a', 1.9) + sao(87, 66, '#f2b33d', 2.7),
      ][p]()
      return (rem ? manNhung(p, { ben: true }).replace(/<div class="l diem"[\s\S]*$/, '') : '') + bo
    },
    dung(o, p, { rem = true } = {}) { o.innerHTML = DUNG[p]() + manNhung(p, { ben: rem }); o.dataset.phan = p },
    manNhung, khanGia, RAM,
  }
})()
