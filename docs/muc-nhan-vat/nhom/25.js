/* 25 (phần đầu). TÌNH TRẠNG CỦA VẬT: 新旧古破碎坏烂脏净清透湿.
   Từng cặp chung một khung cảnh: 新 旧 (LG, YG, XG), 脏 净 (LA, YA, VET). Bấm chữ này rồi chữ kia, chỉ đúng một điểm đổi khác.
   Dùng chung được: NHAN_VAT.giaymoi, giaycu (đôi giày vải mới, cũ), hopgiay, binhsu (bình sứ hoa lam), mucao (mực áo trắng), tuonggach,
   binhgom (bình gốm cổ), aorach, tivi, taoheo, taothoi; DO_THEM.mukhaoco, choiphui, vetbun. */
{
  const { goc, sao, giotNho, ruoi, bui, theo } = DO_CANH, { len, khoang, xung, rung, tayToi, nin, hop, E } = DO_CANH.tien, { doiDang, khoa } = DO_CANH.may
  const SAN = '#d3c5a6', SAN_DAM = '#b8a883'
  /** Số lẻ cố định 0…1 của hạt thứ i, để kéo tới kéo lui vẫn y nguyên. */
  const le = (i, k = 1) => { const v = S(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }
  /** Dải sàn từ độ cao y xuống đáy khung, dâng lên theo hien. Bóng chân các vai đậm hơn để thấy trên sàn. */
  const datSan = (x, y, mau = SAN) => { const e = el(x.sau, 'path', { d: `M-20 ${y}Q512 ${y - 6} 1044 ${y}V1050H-20Z`, fill: mau }); for (const v of Object.values(x.vai)) v.m.g.style.setProperty('--bong', SAN_DAM); return (h) => e.setAttribute('transform', `translate(0 ${f((1060 - y) * (1 - kep(h)))})`) }
  /** Thay ruột một nhóm chỉ khi có đổi. */
  const ghi = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const cat = (d, trong) => { const id = maId('ct'); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${trong}</g>` }

  /* ---------- 新 旧: cùng một đôi giày, cùng một chỗ ---------- */
  const LG = 5.2, YG = 872, XG = 604, XMG = 204
  const DG = [outline([[-40, -60, 0.6], [-22, -61], [-8, -56, 0.7], [4, -42], [22, -32], [42, -25], [50, -13], [48, -2, 0.6], [38, 0, 0.6], [0, 0], [-36, 0, 0.6], [-46, -4, 0.6], [-46, -28], [-45, -48]]), outline([[-42, -58, 0.6], [-25, -61], [-9, -55, 0.7], [3, -41], [21, -32], [41, -28], [50, -16], [48, -3, 0.6], [38, 0, 0.6], [6, 0], [-22, 0, 0.6], [-41, -8, 0.6], [-47, -26], [-49, -42]])]
  const MG = [{ than: M.son, trang: M.trang, vien: '#d8cdb6', co: M.chamDam, day: M.trang }, { than: '#b9826f', trang: '#d9c9a2', vien: '#a8966f', co: '#7c8388', day: '#cbb98f' }]
  /** Ruột chiếc giày: đế, mũi, cổ giày. */
  const ruotGiay = (cu) => { const c = MG[cu]; return mien('M-60-11Q0-7 60-11V4H-60Z', c.trang) + mien('M27-42C24-28 28-18 36-8H60V-42Z', c.trang) + vach('M-46-3Q0-1 50-4', c.vien, 2) + (cu ? mien('M-52-66H-5V-53Q-26-46-52-51Z', c.co) + vach('M-52-6L-26-7M-40-2L-14-3.500M10-4L30-4.500', '#96845e', 1.8) + vach('M-6-38Q-2-30-5-20M14-28Q17-22 15-15', '#9c6857', 2) : mien('M-50-66H-6V-55Q-26-50-50-54Z', c.co) + vach('M-38-13Q-20-12 20-12.500', '#a32c22', 1.8)) }
  const dayGiay = (cu) => vach(cu ? 'M-4-45L6-52M5-37L13-45' : 'M-4-46L6-53M5-38L14-46M14-32.500L22-40', MG[cu].day, 3.6)
  const giaySau = (cu) => ({ lop: 'sau', thu: 1, goc: [18, -14], vien: 1, ve: `<g transform="translate(${cu ? 19 : 18} -12) rotate(${cu ? 3 : 0})">${mien(DG[cu], cu ? '#a06e5d' : '#b33026')}${cat(DG[cu], ruotGiay(cu))}${dayGiay(cu)}</g>` })
  const HOP = '#3b8279', HOP_DAM = '#2b655e'
  /** Nắp hộp giày: bật mở ở giây 0.5, đóng lại trước khi hết màn. */
  const moNap = (t) => nay((t - 0.5) / 0.32) * (1 - muot((t - 8.45) / 0.3))
  Object.assign(NHAN_VAT, {
    giaymoi: vat('Đôi giày mới', 96, 62, DG[0], { giua: -14, x: 11.5, y: -26, to: 1.45 }, () => [giaySau(0),
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: ruotGiay(0) },
      // Ánh loé chạy qua da giày.
      { lop: 'ao', thu: 0, goc: [0, 0], ve: '', song: (g, t) => ghi(g, [1.35, 3.3, 6.2].map((a) => { const u = (t - a) / 0.75; if (u <= 0 || u >= 1) return ''; const x = -85 + 170 * u; return mien(`M${f(x)}-70H${f(x + 13)}L${f(x - 9)} 6H${f(x - 22)}ZM${f(x + 19)}-70H${f(x + 24)}L${f(x + 2)} 6H${f(x - 3)}Z`, M.trang, 'opacity=".8"') }).join('')) },
      { lop: 'than', thu: 1, goc: [4, -46], ve: dayGiay(0) + `<g transform="translate(5 -49) rotate(28) scale(0.66)">${vach('M0 0C-6-14-22-16-21-6C-20 2-8 3 0 0C6-14 22-16 21-6C20 2 8 3 0 0', M.trang, 5.4)}${cham(0, 0, 3.6, M.trang)}</g>` },
      // Tem còn treo ở dây giày, đung đưa trước mũi giày theo mỗi lần nhún.
      { lop: 'truoc', thu: 2, goc: [19, -41], lac: 2.4, vien: 1, dong: (t) => `translate(19 -41) rotate(${f(-6 + 6 * S(t * 2.6) + 32 * rung(t, 4.05, 9, 1.5))}) translate(-19 41)`, ve: vach('M19-41Q30-42 32-32', M.muc, 1.6) + mien(goc([[24, -31, 3], [32, -36, 3], [40, -31, 3], [41, 1, 2.5], [23, 1, 2.5]]), M.nghe) + cham(32, -30.500, 2, '#8a5a1c') + mien('M26.500-23H37.500L38.200-2H25.800Z', M.trang) + vach('M28.500-19V-9M31-19V-9M32.800-19V-9M35.500-19V-9', M.muc, 1.3) + vach('M29-5H35', M.muc, 1.5) },
    ], { mau: { mau: M.son } }),
    giaycu: vat('Đôi giày cũ', 96, 62, DG[1], { giua: -9, x: 11.5, y: -24, to: 1.45 }, () => [giaySau(1),
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: ruotGiay(1) },
      // Mũi giày há mõm, thở dài thì há to hơn.
      { lop: 'ao', thu: 0, goc: [10, -9], ve: '', song: (g, t) => { const a = 0.42 + 0.7 * THO.reduce((s, k) => s + khoang(t, k, k + 1, 0.3), 0); ghi(g, mien(`M10-9Q30 ${f(-10 - 6 * a)} 58 ${f(-9 - 16 * a)}V-5Q30-6 10-9Z`, '#4a2f26') + [22, 31, 40].map((x, i) => mien(`M${x} ${f(-9.500 - (4 + i * 3.6) * a)}l5-1l-2 ${f(4 + 2 * a)}Z`, '#e8dcbd')).join('')) } },
      { lop: 'than', thu: 1, goc: [4, -42], ve: dayGiay(1) + vach('M8-47C18-52 22-42 18-36C15-30 26-27 24-19', MG[1].day, 3.2) },
      { lop: 'than', thu: 2, goc: [-34, -38], ve: `<g transform="translate(-35 -38) rotate(-10)">${mien(goc([[-9.5, -8, 1.5], [9, -8.5, 1.5], [9.5, 8, 1.5], [-9, 8.500, 1.5]]), M.nghe)}${vach('M-5-10.500V-6M1-10.500V-6M6-10.500V-6M-5 6V10.500M1 6V10.500M6 6V10.500M-11.500-3H-7M-11.500 3H-7M7-3H11.500M7 3H11.500', '#5c3a20', 1.4)}</g>` },
    ], { mau: { mau: MG[1].than } }),
    hopgiay: vat('Hộp giày', 118, 62, goc([[-57, -62, 3], [57, -62, 3], [55, 0, 4], [-55, 0, 4]]), { x: 0, y: -30, to: 0 }, () => [
      // Nắp lật ngửa ra sau, giấy lót trắng thò ra.
      { lop: 'sau', thu: 0, goc: [0, -56], ve: '', song: (g, t) => {
        const n = moNap(t), k = nay((t - 0.62) / 0.35) * (n > 0.3 ? 1 : 0), c = -56 - 44 * n
        ghi(g, (n > 0.02 ? mien(goc([[-56, -50, 1], [56, -50, 1], [60, c, 4], [-60, c, 4]]), HOP_DAM) + mien(goc([[-50, -50, 1], [50, -50, 1], [54, c + 6 * n, 3], [-54, c + 6 * n, 3]]), '#569c91') : '')
          + (k > 0.02 ? mien(`M-52-54L-49 ${f(-60 - 13 * k)}L-34 ${f(-60 - 5 * k)}L-22 ${f(-60 - 19 * k)}L-6 ${f(-60 - 8 * k)}L8 ${f(-60 - 21 * k)}L20 ${f(-60 - 7 * k)}L36 ${f(-60 - 17 * k)}L48 ${f(-60 - 5 * k)}L53-54Z`, M.trang) + vach(`M-22 ${f(-60 - 17 * k)}L-19-60M8 ${f(-60 - 19 * k)}L6-60M36 ${f(-60 - 15 * k)}L34-60`, '#d8cdb6', 1.8) : ''))
      } },
      { lop: 'truoc', thu: 0, goc: [0, -56], ve: '', song: (g, t) => { const n = kep(1 - moNap(t) * 2.2); ghi(g, n > 0.02 ? mien(goc([[-61, -67, 3], [61, -67, 3], [60, f(-67 + 18 * n), 2.5], [-60, f(-67 + 18 * n), 2.5]]), HOP_DAM) + mien(`M-60.500 ${f(-67 + 9 * n)}H60.500V${f(-67 + 12 * n)}H-60.500Z`, '#4f9a90') : '') } },
    ], { mau: { mau: HOP } }),
  })
  const THO = [3.35, 4.95] // hai lần giày cũ thở dài
  const nenGiay = (x) => datSan(x, 764)
  Object.assign(CANH, {
    新: {
      lon: LG, dat: YG, D: 9, vai: { hop: { ai: 'hopgiay', x: XG, y: 800 }, giay: { ai: 'giaymoi', x: XG, rieng: 1 }, muc: { x: XMG, y: 896, lon: 0.8 } }, RA: 0.6, DAP: 1.14,
      dien: ['0.3 muc nhin hop', '0.62 muc mat tron 0.55', '0.7 giay mat vui 1.5', '1.2 muc nhin giay', '1.35 muc mat sao 1.9', '1.5 muc nhay 2 18', '3.3 muc nhin giay', '3.4 giay nhin muc', '4.05 giay mat vui 1.1', '4.3 muc mat vui 1', '5.2 giay nhin ta', '5.6 muc nhin giay', '5.7 giay mat vui 2.4', '6 muc mat sao 1.6', '7.7 muc nhin ta', '7.8 muc mat vui 0.9', '8.2 giay nhin ta'],
      sua(the, ta, vai) {
        const h = the.hop, g = the.giay, p = the.muc, u = kep((ta - this.RA) / (this.DAP - this.RA)); nin(vai.hop.m, h, ta, this.D); g.nhinRot = 0
        h.rot += 2.2 * S(ta * 46) * khoang(ta, 0.22, 0.55, 0.08); h.q += 0.12 * rung(ta, 0.55, 22, 7)
        // Giày bật khỏi hộp, vẽ một vòng cung rồi đáp xuống phía trước.
        const het = 1 - muot((ta - (this.D - 0.5)) / 0.3); g.hien = ta < this.RA ? 0 : tron(0.45, 1, muot(u / 0.6)) * het; g.dy -= (1 - u) * 34 + 62 * S(u * PI); g.rot += -16 * S(u * PI * 1.2) * (1 - u); g.dat = u < 1 ? 0 : 1; g.q += 0.16 * rung(ta, this.DAP, 20, 6)
        const v = (ta - 5.75) / 0.42; if (v > 0 && v < 4) { const z = S((v % 1) * PI); g.dy -= 11 * z; g.rot += (Math.floor(v) % 2 ? 5 : -5) * z; g.bong = z; g.q += 0.06 * (1 - z) }
        // Reo lên, rồi khẽ gảy cái tem cho nó quay.
        const reo = khoang(ta, 1.4, 3, 0.25) + khoang(ta, 5.9, 7.5, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (s < 0 ? 36 : 46) + 3 * S(ta * 9), -92 + 4 * S(ta * 9 + s)], k: 0.9, dai: 58 }, reo)
        const T = vai.giay.m.raSan(g, [-44, -30]); tayToi(vai, the, 'muc', 'P', [T[0] - 26 + 40 * xung(ta, 3.95, 4.25), T[1] + 6], khoang(ta, 3.55, 4.55, 0.3), { k: 0.5 }); p.rot += 5 * khoang(ta, 3.4, 4.7, 0.35)
      },
      dung(x) {
        const san = nenGiay(x), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          san(hien)
          const A = x.vai.giay.m, L = [[1.3, -40, -66, 40], [1.75, 46, -34, 52], [2.3, 8, -62, 34], [3.7, 52, -40, 44], [4.7, -20, -68, 38], [6.6, 50, -44, 50], [7.1, -34, -70, 36]]
          ghi(g, L.map(([a, px, py, r]) => { const w = xung(ta, a, a + 0.75); if (!w) return ''; const [sx, sy] = A.raSan(the.giay, [px, py]); return sao(sx, sy, r * w, M.trang) }).join(''))
        }
      },
    },
    旧: {
      lon: LG, dat: YG, D: 9, GO: [1.1, 1.65, 2.3], vai: { giay: { ai: 'giaycu', x: XG }, muc: { x: XMG, y: 896, lon: 0.8 } },
      dien: ['0 giay mat buon 1.1', '0.35 muc nhin giay', '1.1 giay mat chat 0.3', '1.4 giay mat buon 0.25', '1.65 giay mat chat 0.3', '1.95 giay mat buon 0.35', '2.3 giay mat chat 0.75', '2.5 muc mat chat 0.9', '3.05 giay mat buon 3.1', '3.5 muc nhin giay', '3.6 muc mat tron 0.8', '4.6 giay nhin xuong', '5.7 muc mat buon 0.8', '6.2 giay nhin muc', '6.5 muc mat vui 1.6', '6.6 giay mat vui 1.6', '8.15 muc nhin ta', '8.2 giay nhin ta'],
      sua(the, ta, vai) {
        const g = the.giay, p = the.muc; g.nhinRot = 0; for (const a of this.GO) g.q += 0.11 * rung(ta, a, 20, 7); g.rot += 1.5 * rung(ta, 2.3, 26, 4)
        for (const a of THO) g.q += -0.07 * khoang(ta, a - 0.35, a + 0.15, 0.25) + 0.1 * khoang(ta, a + 0.1, a + 1.25, 0.35)
        // Gõ ba cái, cái sau mạnh hơn; bụi bay mù thì ngả người, phẩy tay. Cuối cảnh vuốt ve đôi giày già.
        const P0 = vai.giay.m.raSan(g, [-40, -58]), goXuong = Math.max(...this.GO.map((a) => 1 - Math.abs(ta - a) / (ta < a ? 0.28 : 0.16))), vuot = khoang(ta, 5.9, 7.9, 0.35)
        tayToi(vai, the, 'muc', 'P', [P0[0] - 14 + vuot * (26 + 34 * S(ta * 5)), P0[1] - 4 - 96 * (1 - muot(kep(goXuong))) * (1 - vuot) + vuot * 4 * C(ta * 10)], Math.max(khoang(ta, 0.5, 2.6, 0.25), vuot), { k: 0.55, tr: 1 })
        p.rot += 6 * khoang(ta, 0.6, 2.4, 0.3) - 5 * khoang(ta, 2.45, 3.5, 0.2) + 5 * vuot; const phay = khoang(ta, 2.6, 3.5, 0.15); p.tay.T = phaTay(p.tay.T, { c: [-14 + 16 * S(ta * 22), -70], k: 0.8, dai: 50, tr: 1 }, phay)
      },
      dung(x) {
        const san = nenGiay(x), g = el(x.truoc, 'g'), BUI = '#a8977a'
        return (ta, the, { hien }) => {
          san(hien); const m = x.vai.giay.m, [X, Y] = m.raSan(the.giay, [-26, -56]), [X2, Y2] = m.raSan(the.giay, [50, -14]); let s = ''
          for (const [i, a] of this.GO.entries()) { const u = (ta - a) / (1 + i * 0.25); s += bui(X, Y + 10, u, 1.9 + i * 0.75, 0, BUI) + bui(X + 90, Y + 50, u * 1.1, 1.3 + i * 0.6, 0, '#c2b293') }
          for (const a of THO) s += bui(X2, Y2, (ta - a - 0.1) / 1.2, 1.5, 0.75, BUI) // hơi thở dài phả ra bụi
          if (ta > 1.2 && ta < 5.6) for (let i = 0; i < 12; i++) { const u = (ta - 1.2 - i * 0.15) / 2.4; if (u > 0 && u < 1) s += cham(f(X - 90 + 360 * le(i) + 26 * S(u * 7 + i)), f(Y - 40 - 170 * le(i, 2) * S(u * PI * 0.7) + 300 * u * u), f(5 * S(u * PI)), BUI) }
          ghi(g, s)
        }
      },
    },
  })

  /* ---------- 碎: bình sứ rơi, vỡ tan, mỗi mảnh một con mắt ---------- */
  const doiXung = (P) => outline([...P, ...P.slice().reverse().map(([x, y, k]) => [-x + 0.8, y + 0.6, k])])
  const DB = doiXung([[15, -130, 0.5], [18.5, -124, 0.6], [13, -114, 0.8], [13.5, -103], [32, -90], [44, -66], [40, -38], [27, -12], [21, 0, 0.4]])
  const LAM = '#2f5f9a', LAM_NHAT = '#8fb1d3'
  const hoaLam = (x, y, k, m = LAM) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${E(0, -7, 4.6, 6.2, m)}</g>`).join('')}${cham(0, 0, 3, M.trang)}</g>`
  const veBinh = () => mien('M-60-140H60V-122H-60Z', LAM) + vach('M-40-107Q0-103 40-107', LAM, 3) + mien('M-60-95Q-45-86-30-95Q-15-84 0-94Q15-84 30-95Q45-86 60-95V-88Q45-78 30-88Q15-76 0-86Q-15-76-30-88Q-45-78-60-88Z', LAM_NHAT) + hoaLam(0, -37, 1.25) + vach('M-12-34C-22-30-28-36-36-44M12-34C22-30 28-36 37-44', LAM, 2.6) + E(-25, -29.500, 5, 2.8, LAM, 'transform="rotate(-24 -25 -29.500)"') + E(26, -29.500, 5, 2.8, LAM, 'transform="rotate(24 26 -29.500)"') + mien('M-60-14Q0-9 60-14V-7Q0-2-60-7Z', LAM_NHAT) + mien('M-60-4H60V8H-60Z', LAM)
  Object.assign(NHAN_VAT, { binhsu: vat('Bình sứ hoa lam', 90, 130, DB, { x: 15, y: -66, to: 1.6 }, () => [{ lop: 'ao', thu: 0, goc: [0, -60], san: 1, ve: veBinh() }, { lop: 'than', thu: 1, goc: [-30, -70], ve: vach('M-35-74C-34-80-31-85-27-88', '#dfe9f0', 4) }], { mau: { mau: '#fbf8ee' }, mauMat: M.muc }) })
  const LB = 3.45, VO = 1.42, DON = [262, 548], XB = 566, YB = 858
  const MANH = (() => {
    const P = duoi(DB), H = [[0, -122], [-22, -92], [20, -94], [-2, -88], [-34, -68], [-14, -70], [10, -66], [34, -66], [-28, -44], [-4, -44], [24, -40], [-14, -22], [12, -20], [-18, -5], [16, -6]]
    const O = catMang(P, H), dt = O.map((q) => Math.abs(dienTich(q))), to = dt.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 8).map((v) => v[1])
    return O.map((q, i) => ({ q, d: 'M' + q.map((p) => p.map(f).join(' ')).join('L') + 'Z', c: trongTam(q), mat: to.includes(i), i }))
  })()
  Object.assign(CANH, {
    碎: {
      lon: LB, dat: YB, D: 9.4, vai: { binh: { ai: 'binhsu', x: DON[0], y: DON[1] } }, TU: 4.3, TAN: 6.15, VE: 8.35,
      dien: ['0.25 binh mat tron 0.4', '0.3 binh nhin phai', '0.62 binh mat hoang 1'],
      sua(the, ta, vai) {
        const p = the.binh, m = vai.binh.m; p.nhinRot = 0; p.dat = 0
        // Lảo đảo trên đôn, trượt chân, rơi chậm dần như trong phim rồi mới chạm đất.
        const u = kep((ta - 0.68) / (VO - 0.68)), k = u < 0.8 ? 0.86 * (1 - (1 - u / 0.8) ** 1.7) : tron(0.86, 1, ((u - 0.8) / 0.2) ** 2); p.rot += -7 * xung(ta, 0.2, 0.46) + 15 * len(ta, 0.44, 0.24)
        if (u > 0) { p.rot += 118 * k; m.x = tron(DON[0] + 8, XB - 150, k); m.y = tron(DON[1], 686, k) - 70 * S(k * PI) } else { m.x = DON[0]; m.y = DON[1] }
        if (ta > VO) { p.rot = 0; p.q = 0; m.x = XB; m.y = YB; p.mo = ta > this.D - 0.24 ? 1 : 0.001 }
      },
      /** Chỗ của mảnh i ở giây t: [x, y, góc, độ cao khỏi sàn]. */
      cho(q, t) {
        const i = q.i, a = le(i, 3), b = le(i, 5), n = MANH.length, S0 = LB, dung = (z, g) => [XB + q.c[0] * S0 * z, YB + q.c[1] * S0 * z, g, 0]
        const R1 = [96 + 832 * (((i * 7) % n) + 0.5) / n, 770 + 172 * ((i * 0.618 + 0.2) % 1), (a - 0.5) * 300], R2 = [XB + (((i * 4) % n) / (n - 1) - 0.5) * 640, 800 + 140 * ((i * 0.618 + 0.55) % 1), (b - 0.5) * 320]
        const bay = (A, B, u, h) => { const v = kep(u), z = u > 1 ? xung(u, 1, 1.35) * 0.09 : 0; return [tron(A[0], B[0], v), tron(A[1], B[1], v) - h * (4 * v * (1 - v) + z), tron(A[2], B[2] + 360 * Math.round((a - 0.5) * 3), v), 1] }
        if (t < this.TU + i * 0.045) { const G = (118 * PI) / 180, x = q.c[0] * S0, y = (q.c[1] + 60) * S0; return bay([XB - 60 + x * C(G) - y * S(G), 686 + x * S(G) + y * C(G), 118], R1, (t - VO) / (0.62 + 0.3 * a), 190 + 430 * b) }
        if (t < this.TAN) { const u = muot((t - this.TU - i * 0.045) / 0.45), B = dung(1.075, (a - 0.5) * 17), w = 3.4 * S(t * 24) * khoang(t, 5.55, 6.3, 0.35), g = (w * PI) / 180, bx = B[0] - XB, by = B[1] - YB; B[0] = XB + bx * C(g) - by * S(g); B[1] = YB + bx * S(g) + by * C(g); B[2] += w; return [tron(R1[0], B[0], u), tron(R1[1], B[1], u) - 130 * S(u * PI), tron(R1[2], B[2], u), 1 - u] }
        if (t < this.VE + i * 0.02) { const B = dung(1.075, (a - 0.5) * 17); return bay(B, R2, (t - this.TAN) / (0.4 + 0.22 * b), 30 + 110 * a) }
        const u = muot((t - this.VE - i * 0.02) / 0.42), B = dung(1, 0); return [tron(R2[0], B[0], u), tron(R2[1], B[1], u) - 90 * S(u * PI), tron(R2[2], 0, u), 1 - u]
      },
      dung(x) {
        const san = datSan(x, 706), don = el(x.sau, 'g'), bong = el(x.sau, 'g'), g = el(x.truoc, 'g'), vun = el(x.truoc, 'g'); const go = '#a8703c', goDam = '#7d4f28'
        don.innerHTML = E(0, 8, 118, 17, SAN_DAM) + vach('M-76-206L-92 0M76-206L92 0', goDam, 25) + vach('M-84-84H84', goDam, 15) + mien(goc([[-112, -236, 12], [112, -236, 12], [106, -200, 10], [-106, -200, 10]]), go) + mien('M-108-214H108L106-204H-106Z', goDam)
        const ds = MANH.map((q) => { const e = el(g, 'g'), b = el(bong, 'ellipse', { fill: SAN_DAM }), R = Math.sqrt(Math.abs(dienTich(q.q)) / PI) * LB; e.innerHTML = `<path d="${q.d}" fill="#fbf8ee"/>${cat(q.d, veBinh())}<path d="${q.d}" fill="none" stroke="#cfc3aa" stroke-width="1.300" stroke-linejoin="round"/>` + (q.mat ? `<g><circle r="8" fill="${M.trang}"/><circle r="4.900" fill="${M.muc}"/><circle cx="-1.500" cy="-1.700" r="1.500" fill="${M.trang}"/></g>` : ''); return { q, e, b, R, mat: q.mat ? e.lastChild : null } })
        const V = Array.from({ length: 26 }, (_, i) => ({ d: `M${f(-9 - 7 * le(i))} ${f(6 * le(i, 2))}L${f(8 * le(i, 4))} ${f(-8 - 8 * le(i, 6))}L${f(9 + 5 * le(i, 7))} ${f(5 + 5 * le(i, 8))}Z`, m: i % 3 ? '#fbf8ee' : i % 2 ? LAM : LAM_NHAT, i }))
        return (ta, the, { hien }) => {
          san(hien); const h = kep(hien); don.setAttribute('transform', `translate(${DON[0]} ${f(DON[1] + 236)}) scale(1 ${f(h * 100) / 100})`); don.style.display = h > 0.01 ? '' : 'none'
          const co = ta >= VO && ta < this.D - 0.22; g.style.display = bong.style.display = co ? '' : 'none'; let s = ''
          if (co) for (const [j, { q, e, b, R, mat }] of ds.entries()) {
            const [X, Y, G, bay] = this.cho(q, ta), [X2, Y2] = this.cho(q, ta + 0.02), yen = Math.hypot(X - X2, Y - Y2) < 0.4 && ((ta > VO + 1.2 && ta < this.TU) || (ta > this.TAN + 0.9 && ta < this.VE)); e.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(G)}) scale(${LB}) translate(${f(-q.c[0])} ${f(-q.c[1])})`)
            b.style.display = yen ? '' : 'none'; if (yen) for (const [k, v] of [['cx', f(X + 5)], ['cy', f(Y + R * 0.62)], ['rx', f(R * 1.15)], ['ry', f(R * 0.34)]]) b.setAttribute(k, v)
            if (mat) { const nh = kep(Math.abs(((ta + j * 0.37) % 2.3) - 1.1) / 0.09), nx = 2.6 * S(ta * 1.7 + j * 2) * (yen ? 1 : 0); mat.setAttribute('transform', `translate(${f(q.c[0])} ${f(q.c[1])}) rotate(${f(-G)}) scale(1 ${f(Math.max(0.12, nh) * 100) / 100})`); mat.children[1].setAttribute('cx', f(nx)); mat.children[2].setAttribute('cx', f(nx - 1.5)) }
          }
          // Vụn nhỏ bắn khắp khung, và tia chớp lúc chạm đất.
          if (co) for (const { d, m, i } of V) { const u = (ta - VO) / (0.55 + 0.4 * le(i, 9)), v = kep(u), X = tron(XB - 20, 40 + 944 * le(i, 10), v), Y1 = 740 + 220 * le(i, 11), Y = tron(730, Y1, v) - (120 + 480 * le(i, 12)) * 4 * v * (1 - v), k = (1 + 0.7 * le(i, 13)) * (1 - muot((ta - this.VE - 0.1) / 0.4)); if (k > 0.02) s += `<path d="${d}" fill="${m}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(v * 700 * (le(i, 14) - 0.5) + i * 40)}) scale(${f(k * 100) / 100})"/>` }
          const c = (ta - VO) / 0.28; if (c > 0 && c < 1) s += vach(Array.from({ length: 11 }, (_, i) => { const a = PI + (PI * i) / 10, r0 = 90 + 170 * c, r1 = r0 + 90 * S(c * PI); return `M${f(XB - 20 + C(a) * r0)} ${f(752 + S(a) * r0)}L${f(XB - 20 + C(a) * r1)} ${f(752 + S(a) * r1)}` }).join(''), M.trang, 13)
          ghi(vun, s)
        }
      },
    },
  })

  /* ---------- 脏 净: cùng con mực, cùng áo trắng, cùng vết bùn ---------- */
  const LA = 5.3, YA = 884, BUN = '#6f4c30', BUN_NHAT = '#8d6846'
  const vetBun = (r, h) => outline(Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI, k = 0.86 + 0.34 * le(i, h); return [C(a) * r * k, S(a) * r * k * 0.92, 1] })) + [0, 1, 2, 3].map((i) => { const a = 2 * PI * (i / 4 + 0.2 * le(i, h + 3)), R = r * (1.35 + 0.35 * le(i, h + 5)), q = r * (0.13 + 0.14 * le(i, h + 7)); return `M${f(C(a) * R - q)} ${f(S(a) * R)}a${f(q)} ${f(q)} 0 1 0 ${f(2 * q)} 0a${f(q)} ${f(q)} 0 1 0 ${f(-2 * q)} 0Z` }).join('')
  /** Các vết bùn: [x, y, bán kính, giây bắn trúng trong chữ 脏]. */
  const VET = [[-20, -33, 7.4, 1.2], [21, -22, 6.6, 1.24], [4, -41, 4.8, 1.3], [-6, -17, 5.6, 1.28], [27, -41, 4.4, 1.36], [-31, -17, 4.6, 1.33], [-21, -87, 5.6, 1.38], [20, -76, 3.6, 1.42]]
  /** ban: 1 thì vết bắn lên từng cái (脏), 0 thì có sẵn từ đầu (净). */
  DO_THEM.vetbun = (k, ban) => VET.map(([x, y, r, t0], i) => ({ lop: y < -60 ? 'mat' : 'than', theo: y < -60 ? 0.45 : 0, la: 'bun', duoiMat: 1, thu: 0, goc: [x, y], ve: `<g><g transform="translate(${x} ${y})">${mien(vetBun(r, i + 1), BUN)}${E(-r * 0.25, -r * 0.3, r * 0.3, r * 0.18, BUN_NHAT)}</g></g>`, dong: +ban ? (t) => { const z = Math.max(0.001, nay((t - t0) / 0.22)); return `translate(${x} ${y}) scale(${z.toFixed(3)}) translate(${-x} ${-y})` } : undefined }))
  NHAN_VAT.mucao = {
    ten: 'Mực áo trắng', cao: 1, than: { w: 1.08, h: 1, seed: 63 }, mat: { y: -65, x: 13, to: 1.4 }, vai: [27, -46], tayTruoc: 1, vayGoc: [60, -94], tuThe: { T: 'xoe', P: 'xoe' }, tay: { mau: { ao: '#f1ead9', ngan: 24, rong: [6.4, 7.6] } },
    mon: () => [{ lop: 'than', thu: 0, goc: [0, -44], vien: 1, ve: mien('M-32-53Q0-42 32-53L37-44C40-32 41-22 42-12Q21-7 0-7.500Q-21-7-42-12C-41-22-40-32-37-44Z', M.trang) + mien('M-15.500-55H15.500V-49Q0-33-15.500-49Z', M.muc) + vach('M-15.500-48.500Q0-33 15.500-48.500', '#d8cdb6', 2.4) + vach('M-41-16.500Q-20-11.500 0-12Q20-11.500 41-16.500', '#d8cdb6', 1.8) }],
  }
  const vungBun = (g) => { g.innerHTML = mien('M236 900C250 868 340 872 400 862C470 850 560 852 640 862C716 868 790 872 796 902C800 936 700 938 640 950C560 962 470 960 400 948C330 940 228 938 236 900Z', BUN) + E(420, 890, 74, 8, BUN_NHAT) + E(640, 924, 46, 6, BUN_NHAT) }
  Object.assign(CANH, {
    脏: {
      lon: LA, dat: YA, D: 8.8, DAP: 1.08, vai: { muc: { ai: 'mucao', x: 512, them: ['vetbun 1'] } },
      dien: ['0.3 muc mat vui 0.8', '1.08 muc mat chat 0.4', '1.5 muc mat hoang 1.3', '1.75 muc nhin xuong', '2.8 muc nhin xuong', '2.85 muc mat tron 1.3', '4.35 muc nhin phai', '4.4 muc mat hoang 1.1', '5.5 muc nhin ta', '5.52 muc mat buon 2.9'],
      sua(the, ta) {
        const p = the.muc, u = kep((ta - 0.62) / (this.DAP - 0.62)); p.q += 0.1 * xung(ta, 0.4, 0.64); if (u > 0 && u < 1) { p.dy -= 30 * 4 * u * (1 - u); p.q -= 0.05; p.bong = S(u * PI) } p.q += 0.17 * rung(ta, this.DAP, 18, 5); p.nhinRot *= 0.6; p.dat = 0
        // Giơ hai tay kêu trời, rồi lấy tay chùi: càng chùi càng loang.
        const kinh = Math.max(khoang(ta, 0.6, 1.1, 0.12), khoang(ta, 1.45, 2.7, 0.2)), r = 2.5 * S(ta * 30) * khoang(ta, 1.5, 2.5, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 56 + r, -86], k: 0.8, dai: 56 }, kinh); p.dx += r * 0.3
        const chui = khoang(ta, 2.85, 4.2, 0.25), xem = khoang(ta, 4.2, 5.4, 0.3); p.tay.P = phaTay(p.tay.P, { c: [4 + 19 * S((ta - 2.9) * 7.5), -30 - 3 * C((ta - 2.9) * 15)], k: 1.15, dai: 62 }, chui); p.tay.P = phaTay(p.tay.P, { c: [55, -72], k: 0.9, dai: 58 }, xem)
        p.q += 0.08 * len(ta, 5.5, 0.5) * (1 - len(ta, 8.2, 0.4)); p.rot += 3 * khoang(ta, 4.3, 5.4, 0.3)
      },
      dung(x) {
        const san = datSan(x, 790), v = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m, vet = document.createElementNS(NS, 'g'), tay = el(m.g, 'g'); vungBun(v); m.gThan.append(vet)
        return (ta, the, { hien }) => {
          san(hien); const h = kep(hien), lun = 1 + 0.06 * rung(ta, this.DAP, 14, 4); v.setAttribute('transform', `translate(516 905) scale(${f(h * lun * 100) / 100}) translate(-516 -905)`)
          // Vệt chùi loang ngang ngực, bàn tay dính bùn.
          const k = len(ta, 2.95, 1.1) * h, tb = kep((ta - 3) / 0.3) * h; ghi(vet, k > 0.01 ? vach(`M${f(4 - 24 * k)} ${f(-31 + 2 * k)}Q-8-36 4-30Q14-24 ${f(4 + 22 * k)}-33`, BUN, f(9 * k)) + vach(`M${f(4 - 16 * k)}-23Q4-20 ${f(4 + 15 * k)}-25`, BUN_NHAT, f(4.5 * k)) : '')
          const c = the.muc.tay.P.o ?? the.muc.tay.P.c; ghi(tay, tb > 0.01 ? `<g transform="translate(${f(c[0])} ${f(c[1])}) scale(${f(tb * 100) / 100})">${mien(vetBun(4.6, 4), BUN)}</g>` : ''); let s = ''
          // Bùn bắn tung hai bên, và vài giọt bám trên áo rơi xuống.
          for (let i = 0; i < 20; i++) { const u = (ta - this.DAP - 0.02 * le(i, 3)) / (0.62 + 0.25 * le(i, 5)); if (u <= 0 || u >= 1) continue; const d = (i % 2 ? 1 : -1) * (0.25 + 0.75 * le(i, 6)); s += cham(f(512 + d * (120 + 330 * u)), f(880 - (330 + 420 * le(i, 7)) * 3 * u * (1 - u)), f((10 + 14 * le(i, 8)) * kep((1 - u) * 4)), i % 3 ? BUN : BUN_NHAT) }
          for (const [i, a] of [2.1, 3.9, 4.9, 6.2, 7.1].entries()) { const u = (ta - a) / 0.75; if (u > 0 && u < 1) s += giotNho(512 + [-160, 118, -36, 150, -108][i], tron(810, 900, u * u), 10 * kep(u * 5), BUN) }
          ghi(g, s)
        }
      },
    },
    净: {
      lon: LA, dat: YA, D: 8.8, vai: { muc: { ai: 'mucao', x: 512, them: ['vetbun 0'] } }, QUA: [1, 2.45], CUOI: 5.35,
      dien: ['0 muc mat buon 0.9', '0.9 muc nhin trai', '1.15 muc mat chat 1.15', '2.45 muc nhin xuong', '2.5 muc mat tron 0.75', '3.3 muc nhin ta', '3.35 muc mat vui 1.2', '4.6 muc nhin len', '5.35 muc mat chat 0.3', '5.7 muc nhin ta', '5.75 muc mat vui 2'],
      sua(the, ta) {
        const p = the.muc; p.nhinRot *= 0.6; p.dat = len(ta, 1.7, 0.3); p.q += 0.07 * (1 - len(ta, 1, 0.3)); const nhot = khoang(ta, 1.15, 2.35, 0.2); p.rot += 2.4 * S(ta * 17) * nhot
        // Sạch rồi thì dang tay khoe áo, lắc qua lắc lại.
        const khoe = khoang(ta, 3.25, 4.6, 0.25) + khoang(ta, 5.75, 7.9, 0.25), w = S((ta - 3.25) * 6.2) * khoe; p.rot += 5 * w; p.q += 0.05 * rung(ta, this.CUOI, 20, 6); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 61, -50 - 9 * s * w], k: 0.7, dai: 56 }, khoe)
      },
      dung(x) {
        const san = datSan(x, 790), v = el(x.sau, 'g'), b = el(x.truoc, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m; vungBun(v)
        const idv = maId('kb'), rv = el(el(x.sau, 'clipPath', { id: idv }), 'rect', { y: 0, height: 1024, x: 0, width: 1100 }); v.setAttribute('clip-path', `url(#${idv})`)
        // Vết bùn bị cắt theo mép bọt: phần bọt đã đi qua thì sạch. Một chấm nhỏ trên đầu còn sót lại cho bong bóng cuối cùng.
        const idm = maId('kb'), rm = el(el(m.g, 'clipPath', { id: idm }), 'rect', { y: -140, height: 160, x: -90, width: 200 }), ds = m.mon.filter((q) => q.la === 'bun'); for (const [i, q] of ds.entries()) if (i !== 6) q.g.firstChild.setAttribute('clip-path', `url(#${idm})`)
        const them = document.createElementNS(NS, 'g'); them.innerHTML = vach('M-20-29Q-8-36 4-30Q14-24 26-33', BUN, 9); them.setAttribute('clip-path', `url(#${idm})`); m.gThan.append(them)
        const B = Array.from({ length: 40 }, (_, i) => ({ dx: -78 + 150 * le(i, 21), y: 196 + 740 * ((i * 0.618) % 1), r: 30 + 34 * le(i, 22), i })).sort((a, c) => a.i % 3 - c.i % 3), ve = B.map((q) => { const e = el(b, 'g'); e.innerHTML = cham(0, 0, q.r, ['#cfe3ea', '#e6f1f2', M.trang][q.i % 3]) + (q.i % 3 === 2 ? `<path d="M${f(-q.r * 0.55)} ${f(-q.r * 0.2)}A${f(q.r * 0.6)} ${f(q.r * 0.6)} 0 0 1 ${f(-q.r * 0.1)} ${f(-q.r * 0.58)}" fill="none" stroke="#b9d6e0" stroke-width="7" stroke-linecap="round"/>` : ''); return e })
        const bong = (X, Y, r) => `<circle cx="${f(X)}" cy="${f(Y)}" r="${f(r)}" fill="#dcecf0" fill-opacity=".55" stroke="${M.trang}" stroke-width="5"/>` + cham(f(X - r * 0.36), f(Y - r * 0.38), f(r * 0.17), M.trang)
        return (ta, the, { hien }) => {
          const h = kep(hien); san(hien); them.style.display = ta > 0.02 && ta < 4 ? '' : 'none'; const u = (ta - this.QUA[0]) / (this.QUA[1] - this.QUA[0]), F = tron(-130, 1160, tron(muot(u), kep(u), 0.6)); v.style.display = h > 0.01 && u < 1 ? '' : 'none'; rv.setAttribute('x', f(F)); v.setAttribute('opacity', 1)
          rm.setAttribute('x', f(kep(m.vaoRieng(the.muc, [F, 600])[0], -90, 110))); b.style.display = u > 0 && u < 1 ? '' : 'none'
          if (u > 0 && u < 1) B.forEach((q, i) => ve[i].setAttribute('transform', `translate(${f(F + q.dx + 26 * S(q.y * 0.012 + 1))} ${f(q.y + 14 * S(ta * 9 + q.i))}) scale(${f((0.85 + 0.18 * S(ta * 11 + q.i * 2)) * 100) / 100})`))
          // Đầu còn sót một chấm: bong bóng cuối cùng rơi xuống, bụp, sạch nốt.
          const cu = ds[6], D0 = m.raSan(the.muc, [VET[6][0], VET[6][1]]), t1 = this.CUOI; cu.g.style.visibility = ta < t1 ? '' : 'hidden'; let s = ''
          for (let i = 0; i < 9; i++) { const w = (ta - 1.5 - 0.16 * i) / 2.6; if (w > 0 && w < 1) s += bong((i % 2 ? 720 : 90) + 52 * (i >> 1) + 24 * S(w * 7 + i), 780 - 560 * w * (0.6 + 0.4 * le(i, 31)), (17 + 17 * le(i, 32)) * nay(w * 6) * kep((1 - w) * 12)) }
          { const w = (ta - 3.9) / (t1 - 3.9); if (w > 0 && w < 1) s += bong(tron(210, D0[0], muot(w)) + 26 * S(w * 9) * (1 - w), tron(150, D0[1] - 22, w), 36 * nay(w * 5)); const c = (ta - t1) / 0.3; if (c > 0 && c < 1) s += vach([0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * 2 * PI, r = 34 + 42 * c; return `M${f(D0[0] + C(a) * r)} ${f(D0[1] + S(a) * r)}l${f(C(a) * 24 * (1 - c))} ${f(S(a) * 24 * (1 - c))}` }).join(''), M.trang, 9) }
          for (const [a, px, py, r] of [[2.35, -34, -40, 50], [2.6, 30, -22, 62], [2.9, 2, -20, 40], [3.7, 36, -46, 46], [4.3, -36, -18, 40], [5.55, -22, -92, 58], [6.2, 34, -26, 56], [6.7, -30, -36, 46], [7.2, 10, -16, 40]]) { const w = xung(ta, a, a + 0.75); if (w) { const [X, Y] = m.raSan(the.muc, [px, py]); s += sao(X, Y, r * w, py < -60 ? M.trang : M.nghe) } }
          ghi(g, s)
        }
      },
    },
  })

  /* ---------- 透: bức tường gạch trong dần từ giữa ra ---------- */
  const LT = 5.5, YT = 862, GACH = [M.son, '#d9503f', '#b33026']
  const VG = (() => { const l = [], H = 112 / 7; for (let r = 0; r < 7; r++) { const o = r % 2 ? -17 : 0; for (let c = 0; c < 6; c++) { const a = Math.max(-81, -81 + o + c * 34), b = Math.min(81, -81 + o + (c + 1) * 34); if (b - a > 3) l.push([a, -112 + r * H, b, -112 + (r + 1) * H, GACH[[0, 0, 1, 0, 2, 0, 0, 1][(r * 5 + c * 3) % 8]]]) } } return l })()
  NHAN_VAT.tuonggach = vat('Bức tường gạch', 162, 112, goc([[-81, -112, 2], [81, -112, 2], [81, 0, 2], [-81, 0, 2]]), { giua: 23, x: 15, y: -90, to: 1.6 }, () => [
    { lop: 'than', thu: 0, goc: [0, -56], san: 1, ve: '<g></g>', la: 'kinh' },
    { lop: 'than', thu: 0, goc: [0, -56], san: 1, sang: (t) => muot((t - 0.05) / 0.3), ve: VG.map(([a, y0, b, y1, m]) => `<path d="${goc([[a + 0.7, y0 + 0.7, 1.6], [b - 0.7, y0 + 0.7, 1.6], [b - 0.7, y1 - 0.7, 1.6], [a + 0.7, y1 - 0.7, 1.6]])}" fill="${m}" stroke="#ecd9c2" stroke-width="1.700"/>`).join(''), la: 'gach' },
  ], { mau: { mau: M.son } })
  Object.assign(CANH, {
    透: {
      lon: LT, dat: YT, D: 9.2, CHAM: 5.35, vai: { sau: { ai: 'muc', x: 392, y: 868, lon: 0.86, rieng: 1 }, tuong: { ai: 'tuonggach', x: 512 }, muc: { x: 814, y: 968, lon: 0.78 } },
      dien: ['0.3 muc nhin tuong', '1.35 tuong nhin xuong', '1.4 tuong mat tron 1.2', '1.5 sau nhin ta', '1.65 muc giatminh', '1.7 sau vay T 4', '1.9 sau mat vui 1.9', '2.75 tuong nhin ta', '3.2 muc vay T 2', '3.4 muc mat vui 1.2', '3.9 sau nhin muc', '4.7 muc nhin sau', '5.45 sau mat vui 2.2', '5.6 muc mat vui 2', '5.9 tuong mat vui 1.5', '7.7 tuong nhin ta', '7.9 muc nhin ta', '7.9 sau nhin ta'],
      /** Đã trong tới đâu ở chỗ cách tâm d (0…1). */
      trong: (t, d) => muot((t - 0.78 - 0.9 * d) / 0.55) * (1 - muot((t - 8.3 - 0.22 * (1 - d)) / 0.22)),
      sua(the, ta, vai) {
        const w = the.tuong, a = the.sau, b = the.muc; nin(vai.tuong.m, w, ta, this.D); a.hien = ta > 0.4 && ta < this.D - 0.3 ? 1 : 0; a.dat = 0; w.q += 0.02 * rung(ta, 0.62, 30, 8)
        // Gõ cộc cộc, tường trong ra; rồi hai bàn tay áp vào nhau qua mặt tường.
        const go = khoang(ta, 0.35, 1.25, 0.2), kg = Math.max(xung(ta, 0.5, 0.74), xung(ta, 0.76, 1)); tayToi(vai, the, 'muc', 'T', [640 - 26 * kg, 640], go, { k: 0.5 })
        const ap = khoang(ta, this.CHAM - 0.5, 7.85, 0.45), P = [600 + 5 * S(ta * 2.2) * len(ta, 5.5, 0.4), 556 + 9 * S(ta * 2.2 + 1) * len(ta, 5.5, 0.4)]; a.dx += 11 * ap; b.dx -= 10 * ap; b.rot -= 3 * ap; a.rot += 3 * ap; tayToi(vai, the, 'sau', 'P', [P[0] - 8, P[1]], ap, { k: 0.5, dai: 60 }); tayToi(vai, the, 'muc', 'T', [P[0] + 12, P[1] + 4], ap, { k: 0.5, dai: 60 })
      },
      dung(x) {
        const san = datSan(x, 784), g = el(x.truoc, 'g'), m = x.vai.tuong.m, G = m.mon.find((q) => q.la === 'gach').g, K = m.mon.find((q) => q.la === 'kinh').g, T = [-18, -58], xa = VG.map(([a, y0, b, y1]) => kep(Math.hypot((a + b) / 2 - T[0], ((y0 + y1) / 2 - T[1]) * 1.15) / 92)), cu = []
        K.innerHTML = mien('M-81-112H81V0H-81Z', '#cfe8ee', 'opacity=".2"') + '<g>' + VG.map(([a, y0, b, y1]) => `<path d="M${f(a + 0.7)} ${f(y0 + 0.7)}H${f(b - 0.7)}V${f(y1 - 0.7)}H${f(a + 0.7)}Z" fill="none" stroke="${M.trang}" stroke-width=".9" opacity=".42"/>`).join('') + '</g>' + mien('M-72-12L-24-104H-12L-60-12ZM-50-12L-2-104H3L-45-12ZM40-8L74-73V-54L50-8Z', M.trang, 'opacity=".2"') + `<path d="M-81-112H81V0H-81Z" fill="none" stroke="${M.trang}" stroke-width="2.600" stroke-linejoin="round"/>`
        return (ta, the, { hien }) => {
          san(hien); const mo = ta > 0.4 && ta < this.D - 0.12; m.than.style.opacity = mo ? 0 : 1; K.children[1].style.opacity = f((1 - 0.6 * khoang(ta, 2.1, 8.5, 0.5)) * 100) / 100; K.style.visibility = ta > 0.8 && ta < 8.8 ? '' : 'hidden'
          ;[...G.children].forEach((e, i) => { const o = f((1 - this.trong(ta, xa[i])) * 50) / 50; if (cu[i] !== o) { cu[i] = o; e.style.opacity = o; e.style.display = o ? '' : 'none' } })
          let s = ''; const c = (ta - this.CHAM - 0.05) / 0.7; if (c > 0 && c < 1) s += `<ellipse cx="604" cy="556" rx="${f(50 + 110 * c)}" ry="${f(50 + 110 * c)}" fill="none" stroke="${M.trang}" stroke-width="${f(10 * (1 - c))}"/>`
          for (const [a, X, Y, r] of [[2.1, 214, 330, 46], [2.5, 900, 300, 54], [4.4, 300, 300, 40], [6.6, 880, 330, 46]]) s += sao(X, Y, r * xung(ta, a, a + 0.7), M.trang)
          ghi(g, s)
        }
      },
    },
  })

  /* ---------- 古: quét đất tới đâu, hoa văn nghìn năm hiện ra tới đó ---------- */
  const DATVO = '#8a6b4a', GOM = '#c27a45', NET_GOM = '#5a3322'
  const DGO = doiXung([[17, -130, 0.4], [21.5, -124, 0.6], [15, -114, 0.8], [16, -106], [38, -91], [52, -64], [45, -32], [29, -8], [21, 0, 0.4]])
  const xoanOc = (x, y, k) => vach(`M${x + 11 * k} ${y}C${x + 11 * k} ${y - 13 * k} ${x - 11 * k} ${y - 13 * k} ${x - 11 * k} ${y}C${x - 11 * k} ${y + 11 * k} ${x + 6 * k} ${y + 10 * k} ${x + 5.500 * k} ${y}C${x + 5 * k} ${y - 6 * k} ${x - 5 * k} ${y - 6 * k} ${x - 5 * k} ${y + 0.5}`, NET_GOM, 3)
  const vanGom = () => mien('M-70-140H70V8H-70Z', GOM) + mien('M-60-140H60V-122H-60Z', NET_GOM) + vach('M-40-104Q0-99 40-104', NET_GOM, 3)
    + vach(Array.from({ length: 9 }, (_, i) => `M${-52 + i * 13}-83V-94H${-43 + i * 13}V-86.500H${-47 + i * 13}`).join(''), NET_GOM, 2.4) + vach('M-60-79H60', NET_GOM, 2.6)
    + [-34, 0, 34].map((x) => xoanOc(x, -36, 1.02)).join('') + vach('M-60-19Q0-15 60-19', NET_GOM, 2.6) + mien('M-60-12L-48-3L-36-12L-24-3L-12-12L0-3L12-12L24-3L36-12L48-3L60-12V-15Q0-10-60-15Z', '#e8c896')
  const quaiGom = (m) => doi(() => vach('M17-108C40-118 52-102 46-84', m, 7))
  const LC = 4.3, YC = 850, XC = 652, HANG = 5, T0 = 0.7, T1 = 0.7
  /** Chổi đang ở đâu trên mặt bình: [hàng, x, đã xong hàng nào chưa]. */
  const choi = (t) => { const v = kep((t - T0) / (HANG * T1), 0, HANG / HANG), h = Math.min(HANG - 1, Math.floor(v * HANG)), u = v * HANG - h, s = h % 2 ? -1 : 1; return { h, u, x: s * tron(-56, 56, muot(u)), s, xong: v >= 1 } }
  const caoHang = 27, THUC = 5
  Object.assign(NHAN_VAT, {
    binhgomsach: vat('Bình gốm đã sạch', 108, 130, doiXung([[17, -130, 0.4], [21.5, -124, 0.6], [15, -114, 0.8], [16, -106], [38, -91], [54, -64], [46, -32], [29, -8], [21, 0, 0.4]]), { x: 16, y: -63, to: 1.75 }, () => [], { mau: { mau: GOM } }),
    binhgom: vat('Bình gốm cổ', 108, 130, DGO, { x: 16, y: -63, to: 1.75 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -100], ve: quaiGom(DATVO) }, { lop: 'sau', thu: 0, goc: [0, -100], ve: quaiGom('#a5632f'), sang: (t) => len(t, 1.3, 0.4) },
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: [[-30, -100, 5], [18, -78, 7], [-14, -58, 6], [30, -40, 6], [-34, -30, 7], [6, -18, 5], [0, -112, 5]].map(([x, y, k]) => E(x, y, k, k * 0.62, '#74583b')).join('') },
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: cat('M0 0Z', vanGom()), la: 'van' },
      { lop: 'than', thu: 1, goc: [-36, -70], ve: vach('M-42-70C-41-78-37-84-32-88', '#e0a878', 4), sang: (t) => len(t, T0 + HANG * T1, 0.3) },
      // Miệng bình: ngáp thì há to, phả ra một hơi bụi nghìn năm.
      { lop: 'truoc', thu: 1, goc: [0, -128], ve: '', song: (g, t) => { const k = khoang(t, 5.55, 7, 0.4); ghi(g, k > 0.01 ? E(0, -127.500, 19 + 3 * k, 3 + 9 * k, GOM) + E(0, -127.500, 15 + 3.4 * k, 1.5 + 7.6 * k, '#3a2118') : '') } },
    ], { mau: { mau: DATVO } }),
  })
  DO_THEM.mukhaoco = (k, bat = 99) => [{ lop: 'truoc', thu: 1, goc: [0, -96], lac: 0.5, vien: 1, dong: (t) => { const u = (t - bat) / 0.55; return u > 0 && u < 1 ? `translate(0 ${f(-120 * u * (1 - u))}) rotate(${f(9 * S(u * PI * 2))} 0 -100)` : '' }, ve: mien('M-27-97C-28-120-16-132 0-132C16-132 28-120 27-97Z', '#e3cf9f') + mien('M-27.500-105Q0-97 27.500-105L28-95Q0-87-28-95Z', '#8a5a34') + mien('M-49-92C-40-101-20-99 0-98C20-99 40-101 49-92C42-84 20-87 0-86.500C-20-87-42-84-49-92Z', '#d3ba84') + cham(0, -131.500, 3.4, '#8a5a34') }]
  DO_THEM.choiphui = () => [{ lop: 'cam', tay: 'P', thu: 2, goc: [0, 0], vien: 1, la: 'choi', ve: '<g>' + mien(goc([[-9, -2.8, 2.5], [13, -3.4, 2], [13, 3.4, 2], [-9, 2.8, 2.5]]), '#a8703c') + mien('M12-5.500H18V5.500H12Z', '#8d999c') + mien('M18-6C24-8 30-7.500 34-6L32.500-2L35 1L32 4L34 6.500C29 8 24 8 18 6Z', '#f0e2c0') + vach('M20-2.500L31-3M20 2.500L30.500 3', '#c9b283', 1.2) + '</g>' }]
  Object.assign(CANH, {
    古: {
      lon: LC, dat: YC, D: 9.6, vai: { binh: { ai: 'binhgom', x: XC, hoa: { ai: 'binhgomsach', t: 9.27, giay: 0.26 } }, muc: { x: 242, y: 890, lon: 0.96, them: ['mukhaoco 5.35', 'choiphui'] } },
      dien: ['0 binh mat ngu 5.02', '0.4 muc nhin binh', '4.35 muc nhin binh', '5 binh mat lo 0.6', '5.1 binh nhin muc', '5.3 muc mat hoang 0.9', '5.55 binh mat chat 1.4', '6.95 binh mat tron 0.6', '7 binh nhin ta', '6.2 muc mat tron 0.7', '7.2 muc nhin binh', '7.35 muc mat vui 1.6', '7.6 binh nhin muc', '7.7 binh mat vui 1.3'],
      dich: (t) => { const q = choi(t); return [q.x, -118 + q.h * caoHang + 5 * S(t * 26)] },
      sua(the, ta, vai) {
        const b = the.binh, p = the.muc, len1 = 1 - nay((ta - 0.15) / 0.6); b.nhinRot = 0; b.dy += 9 * len1 * (ta > 0.02 ? 1 : 0); b.dat = 0
        // Ngủ thì thở nhẹ; tỉnh dậy vươn vai ngáp một cái dài.
        b.q += -0.05 * khoang(ta, 5.5, 6.95, 0.45) + 0.05 * rung(ta, 7, 16, 5); b.rot += 1.6 * S((ta - 5.5) * 5) * khoang(ta, 5.5, 7, 0.4)
        const quet = khoang(ta, 0.55, T0 + HANG * T1 + 0.05, 0.25), [x, y] = this.dich(ta), D1 = vai.binh.m.raSan(b, [x, y]), W = p.tay.P; p.rot += 5 * quet - 4 * khoang(ta, 5.3, 6.3, 0.2) + 3 * khoang(ta, 4.4, 5.2, 0.2); p.dx += 7 * quet - 5 * khoang(ta, 5.35, 7, 0.25)
        tayToi(vai, the, 'muc', 'P', [D1[0] - 118, D1[1] + 34], quet, { k: 0.35, dai: 50, tr: 1 })
        const da = khoang(ta, 7.3, 9.1, 0.3); p.tay.P = phaTay(p.tay.P, { c: [44, -26 + 2 * S(ta * 9)], k: 0.9 }, da); p.tay.T = phaTay(p.tay.T, { c: [-44, -86 + 4 * S(ta * 9 + 2)], k: 0.9, dai: 56 }, da); p.dy -= 5 * Math.abs(S(ta * 6.5)) * khoang(ta, 7.4, 8.6, 0.2)
      },
      dung(x) {
        const san = datSan(x, 720, '#c9ab7f'), h1 = el(x.sau, 'g'), g = el(x.truoc, 'g'), mo = el(x.truoc, 'g'); x.vai.muc.m.g.style.setProperty('--bong', '#a98c62')
        const van = x.vai.binh.m.mon.find((q) => q.la === 'van').g.querySelector('path'), cay = x.vai.muc.m.mon.find((q) => q.la === 'choi').g.firstChild
        // Hố đào: miệng hố phía sau bình, đống đất phía trước che chân bình.
        h1.innerHTML = E(XC, 806, 326, 60, '#8a6b4a') + E(XC, 816, 300, 50, '#6d5236'); mo.innerHTML = mien('M318 836C372 806 420 826 470 818C520 804 560 822 620 812C690 800 730 824 790 812C846 802 900 812 986 838C1000 880 960 912 890 918C760 930 520 930 410 914C344 902 300 872 318 836Z', '#a98457') + mien('M430 850Q470 838 508 850M560 880Q612 866 660 880M760 852Q802 838 846 854M700 900Q730 892 762 900', 'none', 'stroke="#8a6b4a" stroke-width="7" stroke-linecap="round"') + [[392, 868, 12], [880, 878, 14], [828, 896, 8], [540, 904, 9]].map(([X, Y, r]) => E(X, Y, r, r * 0.7, '#8a6b4a')).join('')
        x.truoc.insertBefore(mo, g); x.vai.muc.m.g.after(mo) // mực đứng trên miệng hố, đống đất nằm sau tay cầm chổi
        x.vai.binh.m.g.after(mo)
        return (ta, the, { hien }) => {
          san(hien); const h = kep(hien), q = choi(ta), song1 = (x0, x1, y) => { let d = ''; const n = 7; for (let i = 0; i <= n; i++) d += `L${f(tron(x0, x1, i / n))} ${f(y + 2.4 * S(i * 2.1 + y))}`; return d }
          for (const e of [h1, mo]) e.setAttribute('transform', `translate(${XC} 860) scale(${f((0.7 + 0.3 * h) * 100) / 100} ${f(h * 100) / 100}) translate(${-XC} -860)`)
          let d = ''; if (ta > T0) { const Y0 = -136 + q.h * caoHang, b0 = q.xong ? 70 * q.s : q.x, a = q.s > 0 ? -70 : b0, b = q.s > 0 ? b0 : 70; d = (q.h ? `M-70-150H70${song1(70, -70, Y0 + 1)}Z` : '') + `M${a} ${f(Y0 - 12)}H${f(b)}${song1(b, a, Y0 + caoHang + (q.h === HANG - 1 ? 8 : 0))}Z` } if (van.dc !== d) { van.dc = d; van.setAttribute('d', d || 'M0 0Z') }
          cay.setAttribute('transform', `rotate(${f(-16 + 12 * S(ta * 26) * khoang(ta, 0.6, T0 + HANG * T1, 0.1))})`); let s = ''
          // Đất bụi rơi theo nhát chổi, hơi thở nghìn năm lúc ngáp.
          const m = x.vai.binh.m; for (let i = 0; i < 26; i++) { const t0 = T0 + i * (HANG * T1) / 26, u = (ta - t0) / 0.75; if (u <= 0 || u >= 1) continue; const c = this.dich(t0), [X, Y] = m.raSan(the.binh, c), k = choi(t0).s; s += cham(f(X + k * (20 + 95 * u * (0.5 + le(i)))), f(Y - 40 * u + 260 * u * u), f((7 + 8 * le(i, 2)) * S(kep(u + 0.15) * PI)), i % 3 ? DATVO : '#a98457') }
          const [MX, MY] = m.raSan(the.binh, [0, -132]); for (let i = 0; i < 11; i++) { const u = (ta - 5.75 - i * 0.09) / 1.3; if (u > 0 && u < 1) s += cham(f(MX + (le(i, 3) - 0.5) * 190 * u + 16 * S(u * 6 + i)), f(MY + 8 - 150 * u), f((13 + 13 * le(i, 4)) * S(u * PI) ** 0.7), i % 2 ? '#c9b391' : '#b59c76') }
          for (const [a, px, py, r] of [[4.35, -30, -88, 46], [4.65, 42, -96, 56], [7.3, 38, -96, 50], [7.9, -40, -40, 46]]) { const w = xung(ta, a, a + 0.75); if (w) { const [X, Y] = m.raSan(the.binh, [px, py]); s += sao(X, Y, r * w, M.trang) } } ghi(g, s)
        }
      },
    },
  })

  /* ---------- 破: áo mắc đinh, rách một lỗ to ---------- */
  const LP = 5.1, AOV = '#e0a53a', AOV_DAM = '#b97f22', XP = 600, YP = 878, LO = [0, -30]
  const DAO = DO_CANH.may.ao2({ T: [40, 46], P: [40, 46] }, { co: 15, dinh: -82, vai: [34, -75], nach: [34, -44], lai: 38, l1: 14, l2: 13, w0: 14, w1: 13 }).D
  const loRach = (k) => outline([[-19, -6], [-11, -12, 0.3], [-6, -16], [2, -12, 0.3], [10, -17], [15, -8, 0.3], [20, 1], [13, 5, 0.3], [11, 14], [2, 10, 0.3], [-5, 16], [-11, 8, 0.3]].map(([a, b, m]) => [LO[0] + a * k, LO[1] + b * k ** 1.6, m ?? 0.35]))
  Object.assign(NHAN_VAT, {
    aorach: vat('Áo rách', 112, 82, DAO, { x: 0, y: -40, to: 0 }, () => [
      { lop: 'than', thu: 0, goc: [0, -80], san: 1, ve: mien('M-16-83Q0-74 16-83Q13-66 0-65.500Q-13-66-16-83Z', '#7d5516') + vach('M-15.500-81Q-11-67 0-66.500Q11-67 15.500-81', M.trang, 3.6) },
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: mien('M-60-8.500Q0-5 60-8.500V8H-60Z', AOV_DAM) + vach('M-60-53Q0-49 60-53', M.trang, 4) },
      { lop: 'than', thu: 0, goc: LO, san: 1, ve: '', la: 'lo' },
    ], { mau: { mau: AOV } }),
  })
  Object.assign(CANH, {
    破: {
      lon: LP, dat: YP, D: 9.2, XOET: 1.3, vai: { muc: { x: XP, y: 622, lon: 0.92 }, ao: { ai: 'aorach', x: XP } },
      dien: ['0.3 muc nhin trai', '0.7 muc mat ngu 0.6', '1.3 muc mat tron 0.8', '1.95 muc nhin xuong', '2.1 muc mat hoang 0.9', '3.2 muc mat vui 1.5', '3 muc nhin xuong', '7.7 muc mat buon 1.3', '7.6 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, a = the.ao, keo = khoang(ta, 0.25, this.XOET + 0.05, 0.3), r = 1.1 * S(ta * 44) * khoang(ta, 0.6, 1.3, 0.2), dx = -60 * (1 - len(ta, 0.3, 0.9)) + 34 * len(ta, this.XOET, 0.12) * (1 - len(ta, 1.5, 0.5)), nap = khoang(ta, 4.85, 7.6, 0.35)
        p.nhinRot *= 0.4; p.dx += dx / vai.muc.m.s + r; a.dx += dx / vai.ao.m.s + r * 0.7; p.rot += 7 * keo; a.rot += 5 * keo + 6 * rung(ta, this.XOET, 15, 4); a.q += 0.07 * rung(ta, this.XOET, 19, 5); p.dat = 0; a.dat = 0.8; a.nhinRot = 0
        // Thụp xuống nấp sau áo để ngó qua lỗ rách.
        p.q += 0.37 * nap; p.dy += 60 * nap
        for (const [t, s] of [['T', -1], ['P', 1]]) { const V = vai.ao.m.raSan(a, [s * 33, -76]); tayToi(vai, the, 'muc', t, V, ta < 0.05 ? 1 : 1, { k: 0.5, dai: 30 }) }
      },
      dung(x) {
        const san = datSan(x, 800), cot = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.ao.m, lo = m.mon.find((q) => q.la === 'lo').g, DINH = [150, 668]
        cot.innerHTML = E(92, 902, 74, 13, SAN_DAM) + mien(goc([[48, 236, 6], [130, 232, 6], [132, 900, 4], [46, 900, 4]]), '#a8703c') + vach('M74 268V560M104 330V470M100 610V850M72 660V780', '#8d5c30', 6) + mien('M42 214Q90 196 138 212L136 244Q90 250 44 246Z', '#8d5c30')
        return (ta, the, { hien }) => {
          san(hien); const h = kep(hien); cot.setAttribute('transform', `translate(8 ${f(840 * (1 - h))})`); const a = the.ao, X = this.XOET, Q = (P) => m.raSan(DO_CANH.tho(m, a, ta, this.D), P); let s = ''
          const k = nay((ta - X) / 0.22) * (1 - muot((ta - 8.6) / 0.25)); ghi(lo, k > 0.02 ? mien(loRach(k), M.muc) + (() => { const w = S(ta * 3) * 1.2 + 5 * rung(ta, X, 14, 3); return [[-9, 13, 9, 11], [7, 11, 8, 12], [13, -9, 7, -8]].map(([u, v, r, l]) => mien(`M${f(LO[0] + (u - r / 2) * k)} ${f(LO[1] + v * k)}L${f(LO[0] + (u + r / 2) * k)} ${f(LO[1] + (v - 1) * k)}L${f(LO[0] + (u + w * 0.6) * k)} ${f(LO[1] + (v + l) * k)}Z`, AOV_DAM)).join('') + vach(`M${f(LO[0] - 15 * k)} ${f(LO[1] - 1)}l${f(7 + w)} 5M${f(LO[0] + 16 * k)} ${f(LO[1] + 1)}l${f(-8 + w)} -4`, '#f2cd80', 1.3) })() : '')
          // Cây đinh, và chóp vải bị nó giữ lại, căng ra tới lúc "xoẹt".
          if (h > 0.05) { const z = kep((ta - 0.3) / 0.25); s += vach(`M126 ${DINH[1] + 2}L${DINH[0] + 16} ${DINH[1] - 5}`, '#6f7674', 11 * z) + vach(`M${DINH[0] + 18} ${DINH[1] - 17}L${DINH[0] + 21} ${DINH[1] + 7}`, '#59605e', 9 * z)
            const c = kep((ta - 0.32) / 0.2); if (ta < X && c > 0) { const A = Q([-22, -44]), B = Q([-20, -16]), C1 = Q([-6, -32]), D = [tron(C1[0], DINH[0] - 4, c), tron(C1[1], DINH[1], c)]; s += mien(`M${f(A[0])} ${f(A[1])}Q${f(tron(A[0], D[0], 0.55))} ${f(tron(A[1], D[1], 0.8))} ${f(D[0])} ${f(D[1] - 9)}L${f(D[0])} ${f(D[1] + 9)}Q${f(tron(B[0], D[0], 0.55))} ${f(tron(B[1], D[1], 0.8))} ${f(B[0])} ${f(B[1])}Q${f(C1[0])} ${f(C1[1])} ${f(A[0])} ${f(A[1])}Z`, AOV) + vach(`M${f(D[0] + 14)} ${f(D[1])}L${f(C1[0] - 30)} ${f(C1[1] - 12)}M${f(D[0] + 60)} ${f(D[1] + 8)}L${f(C1[0] - 40)} ${f(C1[1] + 26)}`, AOV_DAM, 5) }
            if (ta >= X) { const w = 8 * S(ta * 4.2) + 40 * rung(ta, X, 13, 3); s += `<g transform="translate(${DINH[0] + 3} ${DINH[1] - 2}) rotate(${f(w)}) scale(${f(h * 135) / 100})">${mien('M-16-10L10-14L22 4L34 26L18 34L22 58L2 46L-8 66L-18 34L-30 30L-20 8Z', AOV)}${vach('M-2 6L4 40M12 6L16 26', AOV_DAM, 4)}</g>` + cham(DINH[0] + 4, DINH[1] - 4, 7, '#6f7674') } }
          { const c = (ta - X) / 0.35; if (c > 0 && c < 1) { const [cx, cy] = Q(LO); s += vach(Array.from({ length: 9 }, (_, i) => { const g1 = (i / 9) * 2 * PI + 0.3, r0 = 120 + 90 * c, r1 = r0 + 70 * (1 - c); return `M${f(cx + C(g1) * r0)} ${f(cy + S(g1) * r0 * 0.9)}L${f(cx + C(g1) * r1)} ${f(cy + S(g1) * r1 * 0.9)}` }).join(''), M.trang, 11) } }
          // Tay thò qua lỗ vẫy vẫy.
          const tay = khoang(ta, 2.95, 4.75, 0.3); if (tay > 0.02) { const A = Q([LO[0] - 1, LO[1] + 4]), w = S((ta - 3.2) * 11) * kep((ta - 3.2) / 0.15) * kep((4.5 - ta) / 0.15), B = [A[0] + 60 * tay, A[1] - 40 * tay], D = [A[0] + (118 + 34 * w) * tay, A[1] - 190 * tay + 8 * Math.abs(w)]; const d = khucTua(A, [B[0] + 58 * tay, B[1] + 40 * tay], D, (t) => 25 - 9 * t + Math.exp(-(((t - 0.93) / 0.15) ** 2)) * 12); s += `<path d="${d}" fill="${M.muc}"/>` + E(A[0] + 6, A[1] + 2, 36, 30, M.muc) }
          // Rồi một con mắt to ghé vào lỗ, đảo qua đảo lại nhìn ta.
          const mat = khoang(ta, 5.15, 7.35, 0.2); if (mat > 0.02) { const nx = khoa(ta, [[5.4, 0], [5.6, -13], [6, -13], [6.2, 13], [6.5, 13], [6.65, 0]]), nh = Math.max(0.08, 1 - xung(ta, 5.95, 6.15) - xung(ta, 6.95, 7.12)), [cx, cy] = Q([LO[0] + 0.5, LO[1] - 1]); s += `<g transform="translate(${f(cx + nx * 0.7)} ${f(cy)}) scale(${f(mat * 100) / 100} ${f(mat * nh * 100) / 100})">${cham(0, 0, 44, M.trang)}${cham(f(nx), 1, 23, M.muc)}${cham(f(nx - 8), -8, 7.5, M.trang)}</g>` }
          // Bàn tay túm hai vai áo, vẽ trước mặt áo.
          if (ta > 0.05 && h > 0.3) for (const z of [-1, 1]) { const [X1, Y1] = Q([z * 32, -73]); s += E(X1, Y1, 17, 23, M.muc, `transform="rotate(${z * 24} ${f(X1)} ${f(Y1)})"`) }
          ghi(g, s)
        }
      },
    },
  })

  /* ---------- 坏: tivi nhiễu, tắt ngấm, vỗ mãi không lên ---------- */
  const LV = 5, XV = 632, YV = 868, TIVI = '#3b8279', TIVI_DAM = '#2b655e'
  const TAT = 1.3, VO1 = [2.15, 2.6, 3.05], VO2 = [3.75, 4.1], SANG = [4.3, 5.35] // bấm nút, vỗ, sáng lên một nhịp rồi chết hẳn
  const coDien = (t) => (t < TAT ? 1 : t > SANG[0] && t < SANG[1] ? 1 : 0), nhieu = (t) => (t < TAT ? kep((t - 0.4) / 0.5) : t < SANG[0] + 0.25 ? 1 : kep((t - 5) / 0.3)), lucTat = (t) => (t >= TAT && t < TAT + 0.32 ? (t - TAT) / 0.32 : t >= SANG[1] && t < SANG[1] + 0.32 ? (t - SANG[1]) / 0.32 : -1)
  Object.assign(NHAN_VAT, {
    tivi: vat('Tivi cũ', 132, 104, goc([[-66, -104, 11], [66, -104, 11], [66, -8, 11], [48, -8, 2], [52, 0, 2], [40, 0, 2], [34, -8, 2], [-34, -8, 2], [-40, 0, 2], [-52, 0, 2], [-48, -8, 2], [-66, -8, 11]]), { giua: 15, x: 17, y: -57, to: 2 }, () => [
      { lop: 'sau', thu: 1, goc: [6, -104], lac: 0.9, ve: '', song: (g, t) => { const x = len(t, SANG[1], 0.35), r = 9 * rung(t, SANG[1], 15, 2.5) + 7 * rung(t, VO2[0], 20, 5) + 7 * rung(t, VO2[1], 20, 5); ghi(g, `<g transform="rotate(${f(-r)} 2 -104)">${vach('M2-104L-20-140', '#59605e', 3)}${cham(-20, -140, 4, '#59605e')}</g><g transform="rotate(${f(r + 52 * x)} 10 -104)">${vach('M10-104L32-142', '#59605e', 3)}${cham(32, -142, 4, '#59605e')}</g>` + mien('M-8-102Q6-114 20-102Z', '#59605e')) } },
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: mien('M-70-14H70V4H-70Z', TIVI_DAM) },
      { lop: 'than', thu: 0, goc: [15, -57], san: 1, ve: hop(-29, -98, 60, -19, 12, '#efe3c6') + hop(-24, -93, 55, -24, 10, '#33383a') },
      { lop: 'than', thu: 0, goc: [15, -57], san: 1, ve: '', song: (g, t) => {
        const id = (g.idc ??= maId('mh')), p = coDien(t), n = nhieu(t), u = lucTat(t); let s = ''
        if (p) { s = mien('M-24-93H55V-24H-24Z', '#bfe0ea') + cham(40, -80, 8, '#f2b632') + mien('M-24-42Q-4-54 16-42Q36-32 55-44V-24H-24Z', '#8fb56e')
          if (n > 0.02) { const i0 = Math.floor(t * 16); for (let r = 0; r < 12; r++) for (let c = 0; c < 9; c++) { const v = le(r * 9 + c, i0 % 97); if (v < n * 0.72) s += `<path d="M${f(-24 + c * 8.8 + 4 * le(r, i0 % 31))} ${f(-93 + r * 5.8)}h${f(5 + 6 * v)}v3.600h-${f(5 + 6 * v)}z" fill="${['#33383a', '#f4f1e6', '#8f9592'][(r + c + i0) % 3]}"/>` } } }
        else if (u >= 0) s = E(15.5, -58, u < 0.5 ? 40 * (1 - 0.1 * u) : 40 * (1 - u) * 2 * 0.95, u < 0.5 ? tron(34, 1.6, muot(u / 0.4)) : 2.2, '#f4f6ee')
        ghi(g, `<clipPath id="${id}"><path d="${goc([[-24, -93, 10], [55, -93, 10], [55, -24, 10], [-24, -24, 10]])}"/></clipPath><g clip-path="url(#${id})">${s}</g>` + vach('M-17-80C-16-85-13-87-9-87.500', M.trang, 3))
      } },
      // Núm vặn, nút bấm, khe loa ở bên trái, phía con mực.
      { lop: 'than', thu: 1, goc: [-47, -60], san: 1, ve: '', song: (g, t) => { const b = Math.max(...VO1.map((a) => xung(t, a - 0.07, a + 0.13))); ghi(g, cham(-47, -84, 8.5, '#efe3c6') + vach(`M-47-84L-43-89`, '#59605e', 3) + cham(-47, -61, 7.4, TIVI_DAM) + cham(-47, -61, 5.8 - 1.2 * b, b > 0.4 ? '#a32c22' : M.son) + vach('M-55-44H-39M-55-37H-39M-55-30H-39', TIVI_DAM, 3)) } },
      // Lò xo bật ra khỏi nắp lúc chết hẳn.
      { lop: 'sau', thu: 1, goc: [-34, -104], ve: '', song: (g, t) => { const k = nay((t - SANG[1]) / 0.25) * (1 - muot((t - 8.6) / 0.3)); if (k < 0.02) { ghi(g, ''); return } const r = 14 * rung(t, SANG[1], 11, 1.3), H = 34 * k + 6 * rung(t, SANG[1], 17, 2); let d = 'M-34-100'; for (let i = 1; i <= 40; i++) { const a = i / 40; d += `L${f(-34 + 7 * S(a * 31) + r * a * a)} ${f(-100 - H * a)}` } ghi(g, vach(d, '#7f898c', 3) + cham(f(-34 + r), f(-102 - H), 5, M.nghe)) } },
    ], { mau: { mau: TIVI } }),
  })
  Object.assign(CANH, {
    坏: {
      lon: LV, dat: YV, D: 9.4, vai: { tivi: { ai: 'tivi', x: XV }, muc: { x: 211, y: 894, lon: 0.82 } },
      dien: ['0.2 tivi mat vui 0.45', '0.3 muc nhin tivi', '0.35 muc mat vui 0.5', '0.65 tivi mat xoay 0.65', '0.95 muc mat tron 0.9', '1.3 tivi mat xx 3', '4.3 tivi mat vui 0.75', '4.35 muc mat vui 0.95', '5.05 tivi mat xoay 0.3', '5.35 tivi mat xx 4.1', '5.35 muc mat hoang 1', '6.4 muc mat buon 2.9', '8.4 muc nhin ta'],
      sua(the, ta, vai) {
        const v = the.tivi, p = the.muc, m = vai.tivi.m; nin(m, v, ta, this.D); v.dau = 0; for (const a of VO2) { v.rot += 2.6 * rung(ta, a, 24, 6); v.q += 0.07 * rung(ta, a, 24, 7) } v.rot += 0.9 * S(ta * 60) * (khoang(ta, 0.6, TAT, 0.2) + khoang(ta, 5.05, 5.35, 0.1)); v.q += 0.09 * rung(ta, SANG[1], 18, 4) + 0.05 * len(ta, SANG[1] + 0.1, 0.5) * (1 - len(ta, 8.8, 0.3))
        // Bấm nút ba cái, vỗ nóc hai cái, reo mừng một nhịp, rồi buồn thiu vỗ về cái tivi.
        const N = m.raSan(v, [-47, -61]), T = m.raSan(v, [-50, -104]), b = Math.max(...VO1.map((a) => xung(ta, a - 0.12, a + 0.14))), vo = Math.max(...VO2.map((a) => 1 - Math.abs(ta - a) / (ta < a ? 0.22 : 0.13))), ve = khoang(ta, 6.9, 8.7, 0.35)
        p.nhinRot *= 0.7; p.rot += 4 * khoang(ta, 1.8, 4.2, 0.3) + 5 * ve; p.dx += 4 * khoang(ta, 1.8, 4.2, 0.3)
        tayToi(vai, the, 'muc', 'P', [N[0] - 52 + 30 * b, N[1] + 4], khoang(ta, 1.8, 3.35, 0.25), { k: 0.5, tr: 1 }); tayToi(vai, the, 'muc', 'P', [T[0] - 6, T[1] - 14 - 110 * (1 - muot(kep(vo)))], khoang(ta, 3.4, 4.3, 0.2), { k: 0.6, tr: 1 }); tayToi(vai, the, 'muc', 'P', [T[0] + 8 + 26 * S(ta * 4.5), T[1] - 6], ve, { k: 0.6, tr: 1 })
        const reo = khoang(ta, 4.4, 5.3, 0.15); p.dy -= 9 * Math.abs(S((ta - 4.4) * 7.5)) * reo; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 36, -92], k: 0.9, dai: 58 }, reo); p.q += 0.08 * len(ta, 6.3, 0.5) * (1 - len(ta, 8.7, 0.4))
      },
      dung(x) {
        const san = datSan(x, 790), g = el(x.sau, 'g'), t1 = el(x.truoc, 'g'), m = x.vai.tivi.m
        return (ta, the, { hien }) => {
          san(hien); m.g.style.setProperty('--mat', coDien(ta) ? M.muc : '#e9e6d8'); let s = ''
          // Khói xám bốc từ nóc, sau lần tắt cuối thì dày hơn.
          const k1 = khoang(ta, TAT + 0.05, 4.2, 0.4) * 0.8 + khoang(ta, SANG[1], 9, 0.35) * 1.25; if (k1 > 0.02) for (let i = 0; i < 12; i++) { const u = (ta * 0.42 + i / 12) % 1, [X, Y] = m.raSan(the.tivi, [i % 2 ? -34 : 44, -100]); s += cham(f(X + 34 * S(u * 6 + i) * u + 30 * u), f(Y + 10 - 215 * u), f((10 + 34 * u) * kep((1 - u) / 0.45) * k1), i % 3 ? '#8f8a80' : '#aaa497') } ghi(g, s); s = ''
          for (const a of [TAT, SANG[1]]) { const c = (ta - a) / 0.4; if (c > 0 && c < 1) { const [X, Y] = m.raSan(the.tivi, [-30, -106]); s += [-70, -35, 0, 35, 70].map((d) => `<path transform="translate(${f(X)} ${f(Y)}) rotate(${d}) translate(0 ${f(-30 - 80 * c)}) scale(${f((1 - c) * 100) / 100})" d="M-4-36L12-8L2-6L10 22L-12-4L-2-8Z" fill="${M.nghe}"/>`).join('') } }
          for (const a of VO2) { const c = (ta - a) / 0.25, [X, Y] = m.raSan(the.tivi, [-50, -108]); if (c > 0 && c < 1) s += vach([-60, -20, 20, 60].map((d) => { const r = (d * PI) / 180; return `M${f(X + S(r) * (40 + 30 * c))} ${f(Y - C(r) * (40 + 30 * c))}l${f(S(r) * 26)} ${f(-C(r) * 26)}` }).join(''), M.trang, 9) } ghi(t1, s)
        }
      },
    },
  })

  /* ---------- 烂: quả táo thối dần, xẹp, sâu chui ra chào ---------- */
  const LL = 6.3, YL = 846, P0 = [[0, -82, 0.6], [22, -92], [44, -82], [54, -56], [47, -26], [29, -4], [12, 0], [0, -4, 0.8], [-13, 0], [-31, -5], [-48, -28], [-53, -57], [-43, -83], [-21, -91]], P1 = [[2, -58, 0.6], [22, -71], [47, -66], [59, -42], [57, -17], [37, -1], [13, 0], [0, -1, 0.8], [-14, 0], [-38, -1], [-59, -15], [-61, -40], [-49, -68], [-24, -72]]
  const daXep = (k) => outline(P0.map((p, i) => [tron(p[0], P1[i][0], k), tron(p[1], P1[i][1], k), p[2]])), so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), phaMau = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  const xep = (t) => 0.3 * len(t, 0.7, 1) + 0.7 * len(t, 1.9, 2.2), NAU = '#7a4b2b', NAU_DAM = '#54321f'
  const DOMTHOI = [[-30, -30, 13, 9, 0.35], [30, -66, 11, 8, 0.6], [22, -20, 15, 9, 0.9], [-34, -60, 9, 8, 1.2], [-6, -12, 12, 6, 1.6], [46, -40, 9, 11, 1.9]], LOSAU = [35, -48]
  const cuongTao = (t) => vach(`M1 ${f(-76 + 21 * xep(t))}C1 ${f(-90 + 21 * xep(t))} 4 ${f(-98 + 22 * xep(t))} 10 ${f(-106 + 24 * xep(t))}`, '#5c3a24', 5.4)
  Object.assign(NHAN_VAT, {
    taothoi: vat('Quả táo thối', 122, 72, outline(P1), { x: 14, y: -36, to: 1.35 }, () => [], { mau: { mau: NAU } }),
    taoheo: vat('Quả táo đang héo', 104, 92, outline(P0), { x: 14, y: -47, to: 1.45 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -80], ve: '', song: (g, t) => ghi(g, cuongTao(t)) },
      { lop: 'than', thu: 1, goc: [6, -88], vien: 1, ve: '', song: (g, t) => { const k = xep(t), m = phaMau(M.luc, '#8a6b34', k * 1.2); ghi(g, `<g transform="translate(0 ${f(21 * k)}) rotate(${f(46 * k)} 5 -92) scale(${f((1 - 0.18 * k) * 100) / 100})">${mien('M4-92C10-110 28-117 47-112C43-95 25-85 4-92Z', m)}${vach('M12-96C22-99 30-103 38-108', phaMau('#46703a', '#6b4f22', k * 1.2), 2)}</g>`) } },
      { lop: 'than', thu: 0, goc: [-34, -60], ve: vach('M-40-60C-39-70-34-76-27-79', '#e58a78', 4), sang: (t) => 1 - len(t, 0.8, 0.9) },
      { lop: 'ao', thu: 0, goc: [0, -40], san: 1, ve: '', song: (g, t) => { const k = xep(t); ghi(g, DOMTHOI.map(([x, y, a, b, t0], i) => { const z = len(t, t0, 1.5); return z > 0.02 ? `<g transform="translate(${f(x * (1 + 0.12 * k))} ${f(y * (1 - 0.24 * k))}) scale(${f(z * 100) / 100}) rotate(${i * 23})">${mien(vetTron(a * 1.25, b * 1.25, i), phaMau('#8c4a2c', NAU_DAM, len(t, t0 + 0.4, 1.8)))}</g>` : '' }).join('') + [[-44, -22], [-24, -44], [12, -28], [4, -58], [48, -24], [-10, -22]].map(([x, y], i) => { const z = len(t, 2.6 + i * 0.22, 0.7); return z > 0.02 ? cham(f(x), f(y * (1 - 0.2 * k)), f((3.4 + (i % 3)) * z), '#b9b78c') + cham(f(x + 5), f(y * (1 - 0.2 * k) + 3.500), f(2 * z), '#cfccaa') : '' }).join('')) } },
      { lop: 'than', thu: 0, goc: LOSAU, ve: '', song: (g, t) => { const z = nay((t - 3.15) / 0.3); ghi(g, z > 0.02 ? E(LOSAU[0] + 4, -39, 10 * z, 8.5 * z, '#2e1b12') : '') } },
      { lop: 'than', thu: 0, goc: [0, -20], ve: vach('M-32-13Q-20-8-6-9M6-7Q24-6 38-12', NAU_DAM, 2.6), sang: (t) => len(t, 2.8, 0.8) },
    ], { mau: { mau: M.son } }),
  })
  /** Vết thâm tròn méo, nửa bề ngang a, nửa bề dọc b. */
  function vetTron(a, b, h) { return outline(Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * 2 * PI, k = 0.85 + 0.3 * le(i, h + 41); return [C(g) * a * k, S(g) * b * k] })) }
  Object.assign(CANH, {
    烂: {
      lon: LL, dat: YL, D: 9.4, vai: { tao: { ai: 'taoheo', x: 492, hoa: { ai: 'taothoi', t: 9.06, giay: 0.26 } } }, SAU: 3.3,
      dien: ['0.2 tao mat vui 0.4', '0.6 tao nhin xuong', '0.75 tao mat tron 0.8', '1.6 tao mat buon 1.7', '2.2 tao nhin ta', '3.3 tao mat tron 0.6', '3.35 tao nhin phai', '4 tao mat lo 2', '6 tao nhin len', '6.05 tao mat buon 1.1', '7.1 tao nhin phai', '7.2 tao mat lo 1.8'],
      sua(the, ta, vai) {
        const p = the.tao, m = vai.tao.m, k = xep(ta); p.nhinRot *= 0.3; p.dat = 1 - len(ta, 2.2, 0.8) * (1 - len(ta, 8.8, 0.2)); doiDang(m, daXep(k)); m.mat.forEach((e) => (e.parentNode.dy = 11 * k)); m.gMat.style.transform = `translate(0, ${f(11 * k)}px)`
        // Từng nấc xẹp xuống như bánh hỏng, thở hắt ra.
        for (const a of [1.7, 2.7, 3.7]) p.q += 0.045 * rung(ta, a, 15, 4); p.dx += 1.4 * S(ta * 36) * khoang(ta, 2.95, 3.35, 0.1)
      },
      dung(x) {
        const san = datSan(x, 770), vung = el(x.sau, 'g'), mui = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.tao.m, NUOC = '#a07a3e'
        const chay = document.createElementNS(NS, 'g'); vung.append(chay); chay.innerHTML = mien('M190 858C220 832 330 842 420 838C540 832 700 836 800 846C852 852 858 880 806 890C700 904 380 906 260 894C200 888 170 878 190 858Z', NUOC) + E(330, 876, 50, 6, '#c29b5a') + E(720, 880, 34, 5, '#c29b5a')
        return (ta, the, { hien }) => {
          san(hien); const c = phaMau(phaMau(M.son, '#94452a', len(ta, 0.45, 1.2)), NAU, len(ta, 1.5, 2.2)); if (m.mauNay !== c) { m.mauNay = c; m.g.style.setProperty('--muc', c) } const T = the.tao, Q = (P) => m.raSan(T, P)
          const v = len(ta, 2.2, 2.6) * kep(hien) * 1.22;  chay.setAttribute('transform', `translate(512 868) scale(${f(v * 100) / 100}) translate(-512 -868)`); vung.style.display = v > 0.01 ? '' : 'none'; let s = ''
          // Mùi hôi bốc lên thành sợi lượn.
          const h = khoang(ta, 1.9, 9, 0.5); if (h > 0.02) for (let i = 0; i < 4; i++) { const X = 330 + i * 122, Y = 400 + 34 * (i % 2) + 40 * xep(ta), P = (j) => [X + S(j * 0.75 - ta * 3 + i * 1.9) * (6 + j * 2.4), Y - (190 * h * j) / 9]; s += vach('M' + Array.from({ length: 10 }, (_, j) => P(j).map(f).join(' ')).join('L'), '#a3a85c', 12) } ghi(mui, s); s = ''
          // Con sâu chui ra khỏi lỗ, ngóc đầu, cúi chào hai cái.
          const z = nay((ta - this.SAU) / 0.7) * (1 - muot((ta - 8.5) / 0.35)); if (z > 0.02) {
            const O = Q([LOSAU[0] + 4, -39]), chao = khoang(ta, 4.6, 6.6, 0.25), w = S((ta - 4.6) * 6.2) * chao, dai = 300 * z, P = (u) => { const a = u * 1.5 + 0.25 * w * u; return [O[0] + dai * 0.42 * S(a), O[1] - dai * (0.72 * u * u + 0.1 * u) + 16 * w * u] }
            for (let i = 0; i <= 6; i++) { const [X, Y] = P(i / 6 * 0.86); s += cham(f(X), f(Y), f(29 + (i % 2) * 4), i % 2 ? '#8fb03f' : '#a5c552') } const [X, Y] = P(1), n = Math.max(0.12, 1 - xung(ta, 5.5, 5.68) - xung(ta, 7.3, 7.48)), nx = khoa(ta, [[4, 0], [4.2, 4], [6.6, 4], [6.8, -5]])
            s += vach(`M${f(X - 12)} ${f(Y - 30)}Q${f(X - 20)} ${f(Y - 56)} ${f(X - 34 + 5 * w)} ${f(Y - 62)}M${f(X + 12)} ${f(Y - 30)}Q${f(X + 20)} ${f(Y - 56)} ${f(X + 34 + 5 * w)} ${f(Y - 62)}`, '#5f7f2c', 7) + cham(f(X - 34 + 5 * w), f(Y - 64), 8, M.son) + cham(f(X + 34 + 5 * w), f(Y - 64), 8, M.son) + cham(f(X), f(Y), 44, '#a5c552') + (chao > 0.3 && Math.abs(w) > 0.2 || ta > 6.8 ? [-14, 14].map((d) => vach(`M${f(X + d + nx - 8)} ${f(Y - 1)}q8-10 16 0`, M.muc, 5)).join('') : [-14, 14].map((d) => E(X + d + nx, Y - 3, 6, 6 * n, M.muc)).join('')) }
          // Ruồi bay quanh, một con đậu hẳn lên đầu táo.
          const rv = khoang(ta, 1.5, 8.9, 0.5); if (rv > 0.02) { for (const [i, [r1, r2, v1, py]] of [[350, 60, 1.5, 330], [290, 70, -1.9, 230], [400, 50, 1.15, 430]].entries()) { const a = ta * v1 + i * 2.2, X = 512 + r1 * C(a) + 20 * S(ta * 5 + i), Y = py + r2 * S(a * 1.6 + i); s += `<g transform="translate(${f(X)} ${f(Y)}) scale(${S(a) * v1 > 0 ? -1 : 1} 1) translate(${f(-X)} ${f(-Y)})">${ruoi(X, Y, ta, 1.6 * rv, 8 * S(ta * 6 + i))}</g>` } }
          const [DX, DY] = Q([-26, -86 + 20 * xep(ta)]), d = len(ta, 4.6, 0.8), bay = muot((ta - 8.2) / 0.6); if (d > 0 && bay < 1) s += ruoi(tron(tron(60, DX, d), 200, bay), tron(tron(150, DY, d) - 60 * S(d * PI), 120, bay), d < 1 || bay > 0 ? ta : 1, 1.8 * (1 - bay)); ghi(g, s)
        }
      },
    },
  })

  /* ---------- 清: bể nước đục ngầu, cặn lắng xuống, trong veo ---------- */
  const DUC = '#8f7d5a', TRONG = '#a5d6e6', YM = 128, YCAT = 868
  const DBE = `M-576 ${YM - 1088}C-420 ${YM - 1100}-300 ${YM - 1076}-150 ${YM - 1088}C0 ${YM - 1100} 130 ${YM - 1076} 280 ${YM - 1088}C400 ${YM - 1098} 480 ${YM - 1080} 576 ${YM - 1088}L576 0L-576 0Z`
  const SOI = [[96, 918, 44, 30, '#8f9592'], [196, 946, 34, 23, '#d58a6a'], [292, 912, 30, 21, '#f3ead6'], [404, 950, 46, 30, '#6f8f94'], [520, 916, 32, 22, '#c9a24a'], [640, 948, 40, 27, '#f3ead6'], [742, 914, 46, 31, '#b5786a'], [846, 950, 34, 23, '#8f9592'], [934, 916, 42, 29, '#7fa07a']]
  const dayBe = () => mien(`M-576 ${YCAT - 1088}Q-420 ${YCAT - 1110}-240 ${YCAT - 1090}T120 ${YCAT - 1088}T576 ${YCAT - 1096}V0H-576Z`, '#e6c27a')
  Object.assign(NHAN_VAT, {
    nuocduc: vat('Bể nước đục', 1152, 960, DBE, { x: 0, y: -500, to: 0 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: mien('M-600-1100H600V20H-600Z', TRONG) + dayBe() }], { mau: { mau: DUC } }),
    nuoctrong: vat('Bể nước trong', 1152, 960, DBE.replaceAll(' 0L', ' 6L').replace(' 0Z', ' 6Z'), { x: 0, y: -500, to: 0 }, () => [], { mau: { mau: TRONG } }),
  })
  Object.assign(CANH, {
    清: {
      lon: 1, dat: 1088, D: 9.2, vai: { nuoc: { ai: 'nuocduc', x: 512, hoa: { ai: 'nuoctrong', t: 8.86, giay: 0.26 } }, ca2: { ai: 'conca', x: 800, y: 380, lon: 1.75, mau: '#e9b23c', rieng: 1 }, ca3: { ai: 'conca', x: 196, y: 720, lon: 1.5, mau: '#d9748a', rieng: 1 }, ca: { ai: 'conca', x: 500, y: 640, lon: 3.7, rieng: 1 } },
      dien: ['0.3 ca mat ngu 1.6', '1.9 ca mat tron 0.9', '2 ca nhin len', '2.9 ca nhin xuong', '3.7 ca nhin ta', '3.8 ca mat vui 1.3', '5.9 ca mat vui 1.2', '1.4 ca2 mat tron 0.8', '2.6 ca2 mat vui 1', '4.6 ca3 mat vui 1', '5.4 ca2 nhin ca', '7.4 ca nhin ta', '7.6 ca mat vui 0.9'],
      /** Mép đục đã lắng xuống tới đâu. */
      mep: (t) => tron(YM - 60, YCAT + 40, 0.42 * len(t, 0.45, 1.1) + 0.58 * len(t, 1.2, 2.9)),
      sua(the, ta, vai) {
        nin(vai.nuoc.m, the.nuoc, ta, this.D); the.nuoc.dat = 0
        const hien = ta > 0.03 ? 1 - muot((ta - 8.5) / 0.3) : 0
        for (const [k, pha, n] of [['ca', 0, 5], ['ca2', 2, 7], ['ca3', 4, 7.5]]) { const p = the[k], z = khoang(ta, 1.2, 8.4, 0.8), a = S(ta * n + pha) * 15 * (0.35 + 0.65 * z); DO_CANH.cuDong(vai[k], { them: [{ f: (X, Y) => { const w = muot((X - 12) / 38); return [28 + (X - 28) * (1 - 0.14 * Math.abs(a / 15) * w), Y + a * 0.55 * w * ((X - 28) / 38)] } }] }); p.hien = hien; p.dat = 0; p.nhinRot = 0; const L = vai[k].m.s; p.dx += (18 * S(ta * 0.9 + pha) * z) / L; p.dy += (14 * S(ta * 1.5 + pha)) / L; p.rot += 3.5 * C(ta * 1.5 + pha) }
        // Nước trong rồi: cá lớn khoan khoái lộn một vòng, cá nhỏ bơi đuổi nhau ngang qua.
        const v = muot((ta - 5) / 1.15), c = the.ca; c.xoay = -360 * v; c.dy -= (70 * S(v * PI)) / 3.7; const q = muot((ta - 5.6) / 2.2); the.ca2.dx -= (560 * q) / 1.75; the.ca2.dy -= (70 * S(q * PI)) / 1.75; the.ca3.dy -= (30 * len(ta, 4.4, 1)) / 1.5
      },
      dung(x) {
        const nuoc = x.vai.nuoc.m, trongBe = document.createElementNS(NS, 'g'); nuoc.gThan.append(trongBe)
        // Tia nắng, rong và sỏi nằm trong nước, sau lưng cá.
        trongBe.innerHTML = `<g transform="translate(-512 -1088)"><g>${[[150, 90, 70], [420, 120, 90], [760, 80, 60]].map(([X, a, b]) => mien(`M${X} ${YM + 14}H${X + a}L${X + a - 150} ${YCAT}H${X - b - 170}Z`, '#ffffff', 'opacity=".22"')).join('')}</g><g></g><g>${SOI.map(([X, Y, a, b, m]) => E(X, Y, a, b, m) + `<path d="M${X - a * 0.55} ${Y - b * 0.35}Q${f(X - a * 0.3)} ${f(Y - b * 0.75)} ${X} ${f(Y - b * 0.72)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join('')}</g><g></g><path d="M-20 ${YM}H1044" /></g>`
        const [tia, rong, , matSoi] = trongBe.firstChild.children, g = el(x.truoc, 'g'), LOP = [0, 1, 2].map((i) => el(g, 'path', { fill: ['#a39069', DUC, '#84714f'][i], opacity: [0.5, 0.72, 0.86][i] })), hat = el(g, 'path', { fill: '#6e5c3e' }), tr = el(x.truoc, 'g'), mat = el(x.truoc, 'path', { fill: 'none', stroke: '#e6f4f7', 'stroke-width': 12, 'stroke-linecap': 'round' })
        return (ta, the, { hien }) => {
          const ket = muot((ta - 8.55) / 0.28), ra = 1 - ket; trongBe.style.opacity = f(ra * 100) / 100; const Y = this.mep(ta), LAP = [0, 60, 130]
          LOP.forEach((e, i) => { const y0 = Y + LAP[i] - 40 * (1 - len(ta, 0.45, 0.6)), a = 16 + 12 * i; e.style.display = y0 < 1030 && ta < 8 ? '' : 'none'; let d = ''; for (let k = 0; k <= 16; k++) { const X = -20 + k * 67; d += `${k ? 'L' : 'M'}${X} ${f(Math.max(YM - 4 + 6 * S(X * 0.022), y0 + a * S(X * 0.011 + ta * 1.3 + i * 2) + a * 0.5 * S(X * 0.027 - ta * 1.9 + i)))}` } e.setAttribute('d', d + 'L1060 1044L-30 1044Z'); e.style.opacity = f((1 - len(ta, 3.5, 1.1)) * 100) / 100 * [0.5, 0.72, 0.86][i] })
          // Cặn chìm theo mép đục, đung đưa, nằm xuống giữa sỏi.
          let d = ''; for (let i = 0; i < 38; i++) { const X = 30 + 964 * le(i, 51), v = 0.55 + 0.45 * le(i, 52), y = Math.min(YCAT + 30 + 80 * le(i, 53), YM + 40 + 760 * le(i, 54) * 0.55 + 330 * Math.max(0, ta - 0.4) * v), r = (4 + 5 * le(i, 55)) * (1 - len(ta, 4.4 + le(i, 56), 0.8)); if (r > 0.4) d += `M${f(X + 14 * S(ta * 2 + i) - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z` } hat.setAttribute('d', d)
          tia.style.opacity = f(len(ta, 2.6, 1.2) * (0.8 + 0.2 * S(ta * 1.3)) * 100) / 100
          const lx = [[60, 260, 0], [116, 190, 1.4], [884, 300, 2.6], [950, 210, 0.7]]; ghi(rong, lx.map(([X, H, k]) => { const q = (v) => `${f(X + S(v * 4 - ta * 1.6 + k) * 20 * v)} ${f(YCAT + 24 - H * v)}`; return `<path d="M${q(0)}L${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => q(i / 8)).join('L')}" fill="none" stroke="${k > 1 ? '#79a566' : M.luc}" stroke-width="22" stroke-linecap="round"/>` }).join(''))
          // Viên sỏi giữa bể cũng mở mắt nhìn quanh.
          const n = nay((ta - 4) / 0.3) * Math.max(0.1, 1 - xung(ta, 5.2, 5.36) - xung(ta, 7.1, 7.26)), nx = khoa(ta, [[4.3, 0], [4.5, 6], [5.4, 6], [5.6, -6], [7, -6], [7.2, 0]]); ghi(matSoi, n > 0.05 ? E(390 + nx, 943, 6.5, 6.5 * n, M.trang) + E(418 + nx, 943, 6.5, 6.5 * n, M.trang) : '')
          let s = ''; const A = x.vai.ca.m.raSan(the.ca, [-50, -52]); for (let i = 0; i < 8; i++) { const u = (ta - 3 - i * 0.62) / 1.9; if (u <= 0 || u >= 1) continue; const X = 262 + 30 * S(u * 8 + i) + 16 * (i % 3), y = 460 - (460 - YM - 24) * u; s += `<circle cx="${f(X)}" cy="${f(y)}" r="${f((11 + (i % 3) * 7) * kep(u * 6) * kep((1 - u) * 9))}" fill="#dff2f7" fill-opacity=".6" stroke="${M.trang}" stroke-width="5"/>` }
          for (const [a, X, y, r] of [[3.6, 700, 250, 46], [4, 330, 330, 54], [4.5, 884, 560, 50], [6.6, 640, 220, 50], [7.4, 180, 300, 44]]) s += sao(X, y, r * xung(ta, a, a + 0.8), M.trang); ghi(tr, s)
          let w = ''; for (let k = 0; k <= 26; k++) { const X = -20 + k * 41; w += `${k ? 'L' : 'M'}${X} ${f(YM + 6 * S(X * 0.022) + 3 * S(X * 0.03 + ta * 2))}` } mat.setAttribute('d', w); mat.style.opacity = f(kep(hien) * ra * 100) / 100
        }
      },
    },
  })

  /* ---------- 湿: ướt như chuột lột, vắt áo ra cả dòng nước ---------- */
  const NUOC1 = '#5b9fd0', NUOC2 = '#b9dcf0', AOU = '#e0803c', AOU_DAM = '#b85f22', LS = 5.2, YS = 850, COI = 2.45
  const { mon: monAo, ...thanAo } = NHAN_VAT.mucao, vetNuoc = { lop: 'ao', thu: 0, goc: [0, -60], ve: '', song: (g, t) => ghi(g, [[-24, -98, 0], [-9, -116, 0.4], [13, -110, 0.75], [25, -92, 0.2], [-19, -60, 0.6], [21, -58, 0.9]].map(([x, y, o]) => { const u = (t * 0.55 + o) % 1, Y = y + 44 * u * u; return vach(`M${x} ${f(Y - 10 * S(u * PI))}V${f(Y)}`, NUOC1, f(3.6 * S(u * PI) + 0.4)) + cham(x, f(Y + 1), f(2.9 * S(u * PI)), NUOC2) }).join('')) }
  Object.assign(NHAN_VAT, {
    mucuot: { ...thanAo, ten: 'Mực ướt sũng', tay: { mau: { ao: AOU_DAM, ngan: 24, rong: [6, 6.6] } }, mon: () => [{ ...vetNuoc }, { lop: 'than', thu: 0, goc: [0, -44], vien: 1, sang: (t) => (t < COI ? 1 : 0), dong: (t) => { const u = len(t, COI - 0.3, 0.3); return `translate(0 ${f(-30 - 4 * u)}) scale(${f((1 + 0.12 * u) * 100) / 100} ${f((1 - 0.68 * u) * 100) / 100}) translate(0 30)` }, ve: mien('M-32-53Q0-42 32-53L36-42C37-32 38-22 37-14Q34-4 28-9Q20-15 13-8Q6-2-1-9Q-9-15-16-8Q-24-2-29-9Q-35-6-37-14C-38-22-37-32-36-42Z', AOU) + mien('M-15.500-55H15.500V-49Q0-33-15.500-49Z', M.muc) + vach('M-15.500-48.500Q0-33 15.500-48.500', '#f1b27a', 2.4) + vach('M-24-38Q-20-28-25-17M-6-30Q-3-22-7-14M14-33Q19-25 15-15M28-40Q25-30 28-20', AOU_DAM, 2.4) }] },
  })
  Object.assign(CANH, {
    湿: {
      lon: LS, dat: YS, D: 9.4, VAT: [[3.15, 4.1], [4.45, 5.55]], vai: { muc: { ai: 'mucuot', x: 512 }, ca: { ai: 'conca', x: 800, y: 930, lon: 0.27, rieng: 1 } },
      dien: ['0 muc mat buon 1.7', '1.7 muc nhin xuong', '2.2 muc mat ngu 0.35', '3.1 muc mat chat 1', '4.4 muc mat chat 1.15', '4.1 muc nhin xuong', '5.75 muc nhin ca', '5.95 muc mat tron 1', '7 muc mat vui 1.5', '7.1 ca nhin muc', '7.2 ca mat vui 1.2', '8.5 muc nhin ta'],
      vat1(t) { return Math.max(...this.VAT.map(([a, b]) => khoang(t, a, b, 0.22))) },
      sua(the, ta, vai) {
        const p = the.muc, v = this.vat1(ta), ret = khoang(ta, 0.3, 2.2, 0.2) + 0.6 * khoang(ta, 7.9, 8.8, 0.2); p.nhinRot *= 0.5; p.dx += 1.1 * S(ta * 46) * ret; p.q += 0.07 * khoang(ta, 0.05, 2.3, 0.3) + 0.05 * v; p.dat = 0
        // Đứng co ro nhỏ nước, rồi cởi áo, xoắn chặt hai đầu mà vắt.
        for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -34 + 2 * S(ta * 46)], k: 0.8 }, ret); const cam = khoang(ta, COI - 0.4, 8.7, 0.3); p.tay[t] = phaTay(p.tay[t], { c: [s * (49 + 3 * v), -42 + 5 * S((ta + s * 0.12) * 13) * v - 34 * xung(ta, COI, COI + 0.5)], k: 1, dai: 50, tr: 1 }, cam) } p.rot += 2.4 * S(ta * 13) * v
        // Con cá con nằm trong vũng quẫy lên hai lần.
        const c = the.ca, u = (ta - 5.6) / 0.75, w = (ta - 6.75) / 0.6; c.hien = ta > 5.6 && ta < 8.7 ? nay((ta - 5.6) / 0.2) * (1 - muot((ta - 8.4) / 0.3)) : 0; c.dat = 0; c.nhinRot = 0; const m = vai.ca.m; m.y = 918 - (u > 0 && u < 1 ? 330 * 4 * u * (1 - u) * 0.8 : w > 0 && w < 1 ? 150 * 4 * w * (1 - w) : 0); m.x = 716 + 94 * muot(kep(u)); if (u < 1) c.rot += tron(50, -40, kep(u)); else c.rot += 14 * S(ta * 15) * khoang(ta, 6.35, 7, 0.1) - 6
        DO_CANH.cuDong(vai.ca, { them: [{ f: (X, Y) => { const z = muot((X - 12) / 38), a = 15 * S(ta * 14); return [X, Y + a * 0.55 * z * ((X - 28) / 38)] } }] })
      },
      dung(x) {
        const san = datSan(x, 770), vung = el(x.sau, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc
        return (ta, the, { hien }) => {
          san(hien); const h = kep(hien), v = this.vat1(ta), P = [512, 884], R = (170 + 60 * len(ta, 0.4, 2) + 120 * len(ta, 3.3, 1) + 100 * len(ta, 4.6, 1)) * h; let s = ''
          s += mien(outline(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * PI, k = 1 + 0.07 * S(i * 2.4) + 0.012 * S(ta * 3 + i * 1.7); return [P[0] + C(a) * R * k, P[1] + 4 + S(a) * R * 0.155 * k + 0.02 * R] })), NUOC1)
          for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1, r = R * (0.2 + 0.62 * u); s += `<ellipse cx="${P[0]}" cy="${P[1] + 6}" rx="${f(r)}" ry="${f(r * 0.145)}" fill="none" stroke="${NUOC2}" stroke-width="${f(6 * (1 - u))}"/>` } ghi(vung, s); s = ''
          const q = m.m, T = the.muc, tayAo = ta < COI ? '' : 'none'; for (const t of 'TP') q.tay[t].ao.style.display = tayAo
          const A = q.raSan(T, T.tay.T.o ?? T.tay.T.c), B = q.raSan(T, T.tay.P.o ?? T.tay.P.c), ao = khoang(ta, COI - 0.06, 8.75, 0.08)
          // Nước nhỏ tong tong từ vây, tay và gấu áo.
          for (let i = 0; i < 16; i++) { const lau = 0.62, u = ((ta + i * 0.173) % 1.1) / lau; if (u >= 1 || ta < 0.25 || ta > 8.9) continue; const [px, py] = [[-31, -88], [31, -88], [-46, -20], [46, -20], [-26, -9], [-8, -8], [10, -8], [28, -9]][i % 8], [X, Y] = q.raSan(T, [px, py]); s += giotNho(X, tron(Y, 900, u * u), 13 * kep(u * 6), NUOC1) }
          if (ao > 0.02) {
            const X0 = A[0], X1 = B[0], L = X1 - X0, xoan = ta * 9 * v, W = (t) => (42 - 13 * v) * (0.8 + 0.2 * Math.abs(S(t * PI * 4 + xoan * 0.4))) + 5 * S(t * PI), Y = (t) => tron(A[1], B[1], t) + (34 - 26 * v) * S(t * PI), K = Array.from({ length: 21 }, (_, i) => i / 20)
            // Dòng nước trút xuống từ khúc áo đang xoắn, toé khi chạm vũng.
            const d1 = Math.max(...this.VAT.map(([a, b]) => khoang(ta, a + 0.12, b + 0.18, 0.2))); if (d1 > 0.02) { const Yv = 886, XX = 512, W0 = 46 * d1, xg = (y, k) => 5 * S(y * 0.03 - ta * 26 + k); let tr = '', ph = ''; for (let i = 0; i <= 8; i++) { const y = tron(Y(0.5), Yv, i / 8), w = W0 * (1 - 0.35 * S((i / 8) * PI * 0.8)); tr += `${i ? 'L' : 'M'}${f(XX - w + xg(y, 0))} ${f(y)}`; ph = `L${f(XX + w + xg(y, 2))} ${f(y)}` + ph } s += mien(tr + ph + 'Z', NUOC1) + vach(`M${f(XX - W0 * 0.35)} ${f(Y(0.5) + 40)}V${f(Yv - 30)}M${f(XX + W0 * 0.3)} ${f(Y(0.5) + 70)}V${f(Yv - 60)}`, NUOC2, 8 * d1)
              for (const [t0, w, o] of [[0.24, 13, 0], [0.76, 13, 1]]) { const xx = tron(X0, X1, t0); s += mien(`M${f(xx - w * d1)} ${f(Y(t0))}L${f(xx + w * d1)} ${f(Y(t0))}L${f(xx + w * 0.6 * d1 + xg(800, o))} ${Yv}L${f(xx - w * 0.6 * d1 + xg(800, o))} ${Yv}Z`, NUOC1) }
              for (let i = 0; i < 14; i++) { const u = (ta * 2.1 + i * 0.618) % 1, k = (i % 2 ? 1 : -1) * (0.3 + 0.7 * le(i, 61)); s += giotNho(XX + k * (50 + 190 * u), Yv - 4 * (70 + 80 * le(i, 62)) * u * (1 - u), 14 * d1 * kep((1 - u) * 5), i % 3 ? NUOC1 : NUOC2, k * 50) } }
            const vai1 = (X, z) => mien(`M${f(X)} ${f(Y(z < 0 ? 0 : 1) - 18)}C${f(X + z * 34)} ${f(Y(0) - 40)} ${f(X + z * 62)} ${f(Y(0) - 10)} ${f(X + z * 58)} ${f(Y(0) + 38)}Q${f(X + z * 42)} ${f(Y(0) + 26)} ${f(X + z * 34)} ${f(Y(0) + 54)}Q${f(X + z * 14)} ${f(Y(0) + 30)} ${f(X)} ${f(Y(0) + 18)}Z`, AOU_DAM)
            s += `<g opacity="${f(ao * 100) / 100}">` + vai1(X0, -1) + vai1(X1, 1) + `<path d="M${K.map((t) => `${f(X0 + L * t)} ${f(Y(t) - W(t))}`).join('L')}L${K.slice().reverse().map((t) => `${f(X0 + L * t)} ${f(Y(t) + W(t))}`).join('L')}Z" fill="${AOU}" stroke="${GIAY}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"/>`
            const nep = []; for (let i = -1; i < 8; i++) { const t = (i + ((xoan * 0.16) % 1)) / 7.5; if (t > 0.03 && t < 0.9) nep.push(`M${f(X0 + L * t)} ${f(Y(t) + W(t) * 0.86)}Q${f(X0 + L * (t + 0.03))} ${f(Y(t))} ${f(X0 + L * (t + 0.085))} ${f(Y(t + 0.085) - W(t + 0.085) * 0.86)}`) } s += vach(nep.join(''), AOU_DAM, 8) + E(X0 + 4, A[1], 22, 27, M.muc) + E(X1 - 4, B[1], 22, 27, M.muc) + '</g>'
          }
          for (const a of [5.62, 6.35, 7.35]) { const u = (ta - a) / 0.5; if (u > 0 && u < 1) { const X = a < 6 ? 716 : 806; for (let i = 0; i < 7; i++) { const k = (i - 3) / 3; s += giotNho(X + k * (30 + 90 * u), 900 - 4 * 130 * (1 - 0.65 * k * k) * u * (1 - u), 13 * kep(u * 5) * kep((1 - u) * 5), NUOC1, k * 50) } } }
          ghi(g, s)
        }
      },
    },
  })
}
