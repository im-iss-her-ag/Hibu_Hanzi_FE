/* CẢNH. Thêm một cảnh là thêm vài dòng: ai đứng đâu, ai nắm tay ai, và kịch bản theo giây.
   lon   cỡ chung (số đơn vị sân cho một đơn vị của Mực bố, sân rộng 1024)      dat   mặt đất
   vai   { tên: { x: chỗ đứng, ai: nhân vật (bỏ trống thì lấy theo tên), the: { T: …, P: … } tư thế tay, them: [đồ thêm] } }. Ai ghi sau đứng trước.
   nam   'bo P emtrai T' là tay phải của bố nắm tay trái của em trai (T là bên trái màn hình, P là bên phải)
   net   nét chữ nào hoá thành ai (đếm từ 0). Bỏ trống thì máy tự chia theo chỗ gần nhất.
   dien  'giây  vai  động tác  tham số'. Danh sách động tác ở VIEC trong khung.js. Giây tính từ lúc thân mực vừa thành hình, quần áo bung xong lúc khoảng 1.2.
   D     độ dài màn diễn
   dung  (x) => …  dựng đồ của cảnh, x = { sau, truoc, kieu, vai, el } (sau, truoc là nhóm SVG phía sau và phía trước nhân vật).
         Trả về hàm (ta, the, { hien }) chạy mỗi khung hình, hien từ 0 tới 1 là độ bung ra và thu lại.
   sua   (the, ta, vai) => …  chỉnh tư thế sau khi tính động tác, trước khi vẽ. the[tên]: dx, dy (đơn vị của mực), rot, q, gx, gy, tay, chan, hien, mo.
         the[tên].chan = (i, c) => [x, y] đổi chỗ đầu chân thứ i (c là chỗ cũ), để bước đi.
   Thêm trong vai: mau (màu thân riêng, mực đang chảy ngả dần sang màu ấy)
                   rieng: 1 (không nhận nét chữ, ẩn cho tới khi sua() đặt the[tên].hien từ 0 lên 1. mo từ 0 tới 1 là độ đậm)
                   cuoi: { x, y } (chỗ đứng lúc hết màn, mực chảy về chữ từ đó, nằm ngoài khung cũng được)
                   hoa: { ai: 'nhân vật mới', t: giây bắt đầu, giay: 0.9 } (thân chảy liền mạch thành người khác rồi về chữ từ dáng mới) */
const CANH = {
  爸: {
    lon: 5.2, dat: 866, vai: { bo: { x: 366 }, emtrai: { x: 776 } }, nam: ['bo P emtrai T'], net: { bo: [0, 1, 2, 3], emtrai: [4, 5, 6, 7] },
    dien: [
      '1.25 bo nhin emtrai', '1.7 emtrai nhin bo', '1.95 emtrai nhun', '2.75 bo nhin ta', '3.05 bo vay T 3', '3.5 bo mat vui 0.95',
      '3.7 emtrai nhin ta', '5.45 emtrai nhin bo', '5.75 bo nhin emtrai', '5.95 bo gat', '6.75 bo nhin ta', '6.9 emtrai nhin ta',
    ],
  },
  奶: {
    lon: 5, dat: 852, vai: { ba: { x: 336 }, emtrai: { x: 768, the: { P: 'keothap' }, them: ['keomut P'] } }, nam: ['ba P emtrai T'],
    dien: [
      '1.3 emtrai nhin ba', '1.45 ba nhin emtrai', '1.75 ba gat', '2.8 ba nhin ta', '3.1 ba vay T 3', '3.55 ba mat vui 0.95',
      '3.8 emtrai nhin ta', '4.6 emtrai nhin keo', '5.5 ba nhin emtrai', '5.7 emtrai nhin ba', '5.95 emtrai nhun 1.2', '6.85 ba nhin ta', '7 emtrai nhin ta',
    ],
  },
  他: {
    lon: 5.05, dat: 896, vai: { muc: { x: 236 }, anhay: { x: 768 } },
    dien: [
      '1.2 muc nhin anhay', '1.55 anhay nhin muc', '2.05 muc nhin ta', '2.2 muc chi P 4', '2.45 muc noi "Anh ấy là mực!" 3.9', '3.05 anhay giatminh', '3.75 anhay nhin ta', '4.2 anhay gat',
      '4.75 muc nhin anhay', '5.35 muc nhin ta', '5.6 anhay nhin muc', '6.5 anhay nhin ta',
    ],
  },
}
/* ---------- 1. Gia đình, họ hàng ---------- */
{
  /** Giấu món đang cầm sẵn trong tay của một nhân vật (kẹo mút của em gái) khi cảnh cần tay trống hoặc cầm thứ khác. */
  const bo = (v, tay) => { const q = v.m.mon.find((x) => x.lop === 'cam' && x.tay === tay); if (q) q.sang = () => 0 }
  /** Tay đang giơ cao thì vẽ trước mái tóc, để thấy rõ mẹ vẫy. */
  const tayNgoai = (p, t) => { if (p.tay[t].c[1] < -46) p.tay[t] = { ...p.tay[t], tr: 1 } }
  /** Gậy của ông: buông tay thì gậy ngả vào người từ giây a, tới giây b ông cầm lại. */
  const gay = (v, a, b) => { v.m.mon.find((x) => x.lop === 'cam').dong = (t) => `rotate(${f(-15 * (nay((t - a) / 0.42) - muot((t - b) / 0.34)))} 46 -1)` }
  Object.assign(CANH, {
    妈: {
      lon: 5.05, dat: 866, vai: { me: { x: 374 }, emtrai: { x: 778 } }, nam: ['me P emtrai T'],
      dien: [
        '1.25 emtrai nhin me', '1.6 me nhin emtrai', '1.85 me nghieng 5 0.8', '2.8 me nhin ta', '3.05 me vay T 3', '3.5 me mat vui 0.95',
        '3.7 emtrai nhin ta', '5.4 me nhin emtrai', '5.6 emtrai nhin me', '5.85 emtrai nhun 1.1', '6.75 me nhin ta', '6.9 emtrai nhin ta',
      ],
      sua: (the) => tayNgoai(the.me, 'T'),
    },
    娘: {
      lon: 4.9, dat: 884, vai: { me: { x: 366, ai: 'meco' }, con: { x: 770, ai: 'emtraico' } }, nam: ['me P con T'],
      dien: [
        '1.35 me nhin con', '1.7 con nhin me', '1.95 con cui P 10 0.2', '2.4 me gat', '3 me nhin ta', '3.2 me vay T 3', '3.65 me mat vui 0.95',
        '3.8 con nhin ta', '5.6 me nhin con', '5.8 con nhin me', '6.8 me nhin ta', '6.95 con nhin ta',
      ],
      sua: (the) => tayNgoai(the.me, 'T'),
    },
    爷: {
      lon: 5.1, dat: 866, vai: { emtrai: { x: 246 }, ong: { x: 640 } }, nam: ['ong T emtrai P'],
      dien: [
        '1.3 emtrai nhin ong', '1.5 ong nhin emtrai', '1.8 ong gat', '2.8 ong nhin ta', '3.1 ong vay P 3', '3.55 ong mat vui 0.95',
        '3.8 emtrai nhin ta', '5.6 ong nhin emtrai', '5.75 emtrai nhin ong', '6 emtrai nhun 1.1', '6.85 ong nhin ta', '7 emtrai nhin ta',
      ],
      sua: (the, ta, v) => gay(v.ong, 3.2, 5.15),
    },
    婆: {
      lon: 5.5, dat: 880, vai: { emtrai: { x: 184, y: 876, lon: 0.94 }, ba: { x: 616, y: 776 } },
      dien: [
        '1.2 ba nhin xuong', '1.5 emtrai nhin ba', '2.9 emtrai nhun 0.8', '3.7 ba nhin emtrai', '3.95 emtrai nhin ta', '4 ba mat vui 1', '5.1 ba nhin xuong', '5.2 emtrai nhin ba', '6.7 ba nhin ta', '6.85 emtrai nhin ta',
      ],
      sua: (the, ta) => {
        // Hai tay đan thay phiên nhau, ngẩng lên nói chuyện với cháu thì tay chậm lại.
        const p = the.ba, w = ta * 9, k = muot((ta - 1.1) / 0.4) * (1 - 0.8 * muot((ta - 3.7) / 0.3) * (1 - muot((ta - 5.1) / 0.3))) * (1 - muot((ta - 7.1) / 0.4)), z = muot((ta - 0.35) / 0.5) * (1 - muot((ta - 7.55) / 0.3))
        p.dat = 0; p.chan = (i, c) => [c[0] * 0.92, c[1] + 6 + S(ta * 2 + i) * 0.8]
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (13 + S(w + s) * 2.2 * k), -25 - C(w + s * 1.3) * 2.6 * k], k: 1.2, dai: 50, tr: 1 }, z)
      },
      dung: ({ sau, truoc, vai }) => {
        const go = '#a8703c', goDam = '#7d4f28', L = 5.5, len = M.son, lenDam = '#9c2b21'
        const ghe = el(sau, 'g'); ghe.innerHTML = '<ellipse class="dat" cx="0" cy="1" rx="50" ry="7"/>' + doi(() => vach('M24-22L31-1.500', goDam, 6.5)) + vach('M-26-12H26', goDam, 4) + mien('M-40-25.500Q0-28 40-25.500Q43-21 39-17.500Q0-15.500-39-17.500Q-43-21-40-25.500Z', go)
        const soi = el(sau, 'path', { fill: 'none', stroke: len, 'stroke-width': 8, 'stroke-linecap': 'round' }), cuon = el(sau, 'g'), dan = el(truoc, 'g'), ngon = el(truoc, 'g', { fill: 'var(--muc)' }), ng = [0, 1].map(() => el(ngon, 'ellipse', { rx: 22, ry: 18 }))
        cuon.innerHTML = '<ellipse class="dat" cx="0" cy="66" rx="68" ry="9"/><g>' + cham(0, 0, 66, len) + vach('M-52-32C-22-54 24-50 50-24M-62-6C-30-32 26-30 60 2M-56 26C-30-2 20-4 48 38M-20 60C-34 26-12-10 30-56M8 62C-6 32 10 0 50-34', lenDam, 5) + '</g>'
        dan.innerHTML = '<path/><path/>' + '<g></g>'; const [tam, vien] = dan.children, que = dan.children[2]; que.innerHTML = vach('M0 0', M.nghe, 8) + vach('M0 0', M.nghe, 8) + cham(0, 0, 9, M.nghe) + cham(0, 0, 9, M.nghe)
        tam.setAttribute('fill', len); vien.setAttribute('fill', 'none'); vien.setAttribute('stroke', lenDam); vien.setAttribute('stroke-width', 4.5); vien.setAttribute('stroke-linecap', 'round')
        return (ta, the, { hien }) => {
          const hg = kep(hien, 0, 1.1), m = vai.ba.m, A = m.raSan(the.ba, the.ba.tay.T.c), B = m.raSan(the.ba, the.ba.tay.P.c), hd = muot((ta - 0.85) / 0.4) * hien
          ghe.style.display = hien > 0.01 ? '' : 'none'; ghe.setAttribute('transform', `translate(616 880) scale(${f(L * (0.6 + 0.4 * hg) * 100) / 100} ${f(L * hg * 100) / 100})`)
          const cx = 904 + S(ta * 1.5) * 9, cy = 890 - 58; cuon.style.display = soi.style.display = hien > 0.01 ? '' : 'none'; cuon.setAttribute('transform', `translate(${f(cx)} ${cy}) scale(${f(hg * 90) / 100})`); cuon.lastChild.setAttribute('transform', `rotate(${f(-ta * 26 + S(ta * 4.5) * 7)})`)
          const X = (A[0] + B[0]) / 2, Y = (A[1] + B[1]) / 2, r = S(ta * 9) * 5; soi.setAttribute('d', `M${f(cx - 24)} ${f(cy - 44)}C${f(cx - 60)} ${f(cy - 130 + r)} ${f(X + 190)} ${f(Y + 150 - r * 2)} ${f(B[0] + 4)} ${f(B[1] + 4)}`); soi.style.opacity = kep(hd)
          dan.style.display = ngon.style.display = hd > 0.02 ? '' : 'none'; const h = 82 + ta * 3, l = S(ta * 2.2) * 4, w = 56
          tam.setAttribute('d', `M${f(X - w)} ${f(Y - 14)}L${f(X + w)} ${f(Y - 14)}L${f(X + w + 3 + l)} ${f(Y + h * hd)}Q${f(X + l)} ${f(Y + (h + 9) * hd)} ${f(X - w - 2 + l)} ${f(Y + h * hd)}Z`)
          let d = ''; for (let j = 0; j < 3; j++) { const y = Y + (12 + j * 25) * hd; for (let i = 0; i < 5; i++) { const x = X - w + 11 + i * 22.5 + (l * j) / 4; d += `M${f(x - 6)} ${f(y - 5)}L${f(x)} ${f(y + 4)}L${f(x + 6)} ${f(y - 5)}` } } vien.setAttribute('d', d)
          const Q = [[A, 1], [B, -1]].map(([p, s]) => [p, [p[0] + s * 118 * hd, p[1] - 74 * hd], [p[0] - s * 34 * hd, p[1] + 20 * hd]]), c = que.children
          Q.forEach(([, a, b], i) => { c[i].setAttribute('d', `M${f(b[0])} ${f(b[1])}L${f(a[0])} ${f(a[1])}`); c[i + 2].setAttribute('cx', f(b[0])); c[i + 2].setAttribute('cy', f(b[1])) })
          ng.forEach((e, i) => { const p = [A, B][i]; e.setAttribute('cx', f(p[0])); e.setAttribute('cy', f(p[1])) })
        }
      },
    },
    哥: {
      lon: 5.35, dat: 862, vai: { anh: { x: 312 }, emgai: { x: 730 } },
      dien: [
        '1.3 emgai nhin anh', '1.5 anh nhin emgai', '1.75 anh gat', '2.6 anh nhin ta', '2.85 anh vay T 3', '3.3 anh mat vui 0.95', '3.6 emgai nhin ta', '4.6 emgai nhin keo', '5.3 emgai nhin anh', '5.45 anh nhin emgai', '5.7 emgai nhun', '6.7 anh nhin ta', '6.85 emgai nhin ta',
      ],
    },
    兄: {
      lon: 5.05, dat: 868, vai: { anh: { x: 316, ai: 'anhco', the: { P: 'cam' }, them: ['sach P son co'] }, emgai: { x: 758, the: { T: 'nghi' }, them: ['keoholo P'] } },
      dien: [
        '1.3 emgai nhin anh', '2.5 anh nhin ta', '2.8 anh vay T 3', '3.25 anh mat vui 0.95', '3.7 emgai nhin ta', '4.7 emgai nhin keo', '5.3 anh nhin emgai', '5.5 emgai nhin anh', '5.75 emgai nhun', '6.7 anh nhin ta', '6.85 emgai nhin ta',
      ],
      sua: (the, ta, v) => bo(v.emgai, 'P'),
    },
    姐: {
      lon: 5.7, dat: 866, vai: { chi: { x: 338 }, emtrai: { x: 760 } },
      dien: [
        '1.3 emtrai nhin chi', '1.5 chi nhin emtrai', '1.75 chi nghieng 5 0.7', '2.7 chi nhin ta', '2.95 chi vay T 3', '3.4 chi mat vui 0.95', '3.7 emtrai nhin ta', '5.3 chi nhin emtrai', '5.5 emtrai nhin chi', '5.75 emtrai nhun', '6.7 chi nhin ta', '6.85 emtrai nhin ta',
      ],
    },
    弟: {
      lon: 5.9, dat: 800, vai: { emgai: { x: 734 }, emtrai: { x: 334 } },
      dien: [
        '1.25 emtrai nhin ta', '1.5 emgai nhin emtrai', '1.75 emtrai nhay 2 26', '3 emtrai vay T 3', '3.05 emtrai nhay 2 20', '3.4 emtrai mat vui 1.1', '3.9 emgai nhin ta', '5.3 emtrai nhin emgai', '5.5 emgai nhin emtrai', '5.75 emgai nhun', '6.6 emtrai nhin ta', '6.8 emgai nhin ta',
      ],
    },
    妹: {
      lon: 5.15, dat: 866, vai: { anh: { x: 770, y: 840 }, emgai: { x: 348, lon: 1.14 } },
      dien: [
        '1.3 emgai nhin anh', '1.5 anh nhin emgai', '1.8 emgai nhun', '2.6 emgai nhin ta', '2.85 emgai vay T 3', '3.3 emgai mat vui 1', '3.8 anh nhin ta', '5.1 emgai nhin keo', '5.5 anh nhin emgai', '6 emgai nhin anh', '6.8 emgai nhin ta', '6.95 anh nhin ta',
      ],
    },
    叔: {
      lon: 5.7, dat: 934, vai: { chu: { x: 512 } },
      dien: ['1.2 chu nhin trai', '1.7 chu nhin ta', '1.9 chu vay T 3', '2.15 chu noi "Tôi là chú!" 4.1', '2.9 chu mat vui 0.9', '4.6 chu gat', '6.4 chu nhin phai', '7 chu nhin ta'],
    },
    姑: {
      lon: 5.6, dat: 934, vai: { co: { x: 512 } },
      dien: ['1.2 co nhin phai', '1.7 co nhin ta', '1.9 co vay T 3', '2.15 co noi "Tôi là cô!" 4.1', '2.9 co mat vui 0.9', '4.7 co nghieng 6 0.9', '6.4 co nhin trai', '7 co nhin ta'],
    },
    姨: {
      lon: 4.1, dat: 800, vai: { me: { x: 424, the: { P: 'nghi' } }, emtrai: { x: 160, y: 816 }, di: { x: 732 } },
      dien: [
        '1.3 me nhin di', '1.35 emtrai nhin di', '1.6 di nhin me', '1.85 di gat', '2.7 di nhin ta', '2.95 di vay P 3', '3.4 di mat vui 0.95', '3.8 me nhin ta', '4 emtrai nhin ta', '5.4 di nhin emtrai', '5.6 emtrai nhin di', '5.85 emtrai nhun', '6.7 di nhin ta', '6.9 emtrai nhin ta',
      ],
    },
    夫: {
      lon: 4.1, dat: 800, vai: { me: { x: 802, y: 788, lon: 0.9 }, bo: { x: 304, y: 826, lon: 1.06 }, emtrai: { x: 572, y: 816 } }, nam: ['bo P emtrai T', 'me T emtrai P'],
      dien: [
        '1.3 bo nhin me', '1.55 me nhin bo', '1.7 emtrai nhin bo', '2.7 bo nhin ta', '3 bo vay T 3', '3.45 bo mat vui 0.95', '3.7 emtrai nhin ta', '3.85 me nhin ta', '5.4 bo nhin me', '5.6 me nhin bo', '5.85 bo gat', '6.7 bo nhin ta', '6.85 me nhin ta',
      ],
    },
    妻: {
      lon: 4.1, dat: 800, vai: { bo: { x: 222, y: 788, lon: 0.92 }, me: { x: 702, y: 826, lon: 1.06 }, emtrai: { x: 440, y: 816 } }, nam: ['bo P emtrai T', 'me T emtrai P'],
      dien: [
        '1.3 me nhin bo', '1.55 bo nhin me', '1.7 emtrai nhin me', '2.7 me nhin ta', '3 me vay P 3', '3.45 me mat vui 0.95', '3.7 emtrai nhin ta', '3.85 bo nhin ta', '5.4 me nhin bo', '5.6 bo nhin me', '5.85 me nghieng -5 0.7', '6.75 me nhin ta', '6.9 bo nhin ta',
      ],
      sua: (the) => tayNgoai(the.me, 'P'),
    },
    儿: {
      lon: 4.1, dat: 780, vai: { bo: { x: 222, y: 716 }, me: { x: 794, y: 716 }, emtrai: { x: 526, y: 888, lon: 1.4, the: { P: 'keothap' }, them: ['keomut P'] } },
      dien: [
        '1.3 bo nhin emtrai', '1.45 me nhin emtrai', '1.8 emtrai nhun', '2.4 emtrai vay T 4', '2.9 emtrai mat vui 1.1', '4 bo nhin me', '4.2 me nhin bo', '4.9 emtrai nhin keo', '5.3 bo nhin emtrai', '5.4 me nhin emtrai', '5.9 emtrai nhin ta', '6.1 emtrai nhun', '6.8 bo nhin ta', '6.95 me nhin ta',
      ],
    },
    子: {
      lon: 5.1, dat: 866, vai: { bo: { x: 744, y: 846 }, emtrai: { x: 324, lon: 1.12 } }, nam: ['bo T emtrai P'],
      dien: [
        '1.3 emtrai nhin bo', '1.5 bo nhin emtrai', '1.8 emtrai nhun', '2.6 emtrai nhin ta', '2.8 emtrai vay T 4', '3.3 emtrai mat vui 1.1', '5.2 emtrai nhin bo', '5.45 bo gat', '5.75 emtrai nhun', '6.6 emtrai nhin ta', '6.8 bo nhin ta',
      ],
    },
    孙: {
      lon: 4.8, dat: 866, vai: { ong: { x: 690, y: 846 }, emgai: { x: 330, lon: 1.14, the: { P: 'nghi' } } }, nam: ['ong T emgai P'],
      dien: [
        '1.3 emgai nhin ong', '1.5 ong nhin emgai', '1.8 emgai nhun', '2.6 emgai nhin ta', '2.8 emgai vay T 4', '3.3 emgai mat vui 1.1', '5.2 emgai nhin ong', '5.45 ong gat', '5.75 emgai nhun', '6.6 emgai nhin ta', '6.8 ong nhin ta',
      ],
      sua: (the, ta, v) => bo(v.emgai, 'P'),
    },
    孩: {
      lon: 4.95, dat: 850, vai: { bantrai: { x: 322, y: 536 }, bangai: { x: 700, y: 536 }, emtrai: { x: 718, y: 916, lon: 1.08 }, emgai: { x: 338, y: 916, lon: 1.08 } },
      dien: [
        '1.2 emtrai nhin emgai', '1.4 emgai nhin emtrai', '1.6 bantrai nhin bangai', '1.7 bangai nhin bantrai', '2 emtrai nhin ta', '2.1 emgai nhin ta', '2.3 bantrai nhin ta', '2.4 bangai nhin ta',
        '2.2 emtrai vay P 5 0.74', '2.45 emgai vay T 5', '2.7 bantrai vay T 4', '2.9 bangai vay P 4', '2.9 emtrai nhay 2 14', '3.2 emgai mat vui 1.1', '3.5 bangai nhay 2 9', '3.6 bantrai mat vui 1', '3.9 emtrai mat vui 1',
        '5.7 emtrai nhin emgai', '5.8 emgai nhin emtrai', '6 bantrai nhin emgai', '6.1 emtrai nhun', '6.3 bangai nhun', '6.8 emtrai nhin ta', '6.9 emgai nhin ta', '7 bantrai nhin ta',
      ],
    },
    亲: {
      lon: 3.3, dat: 850, vai: { bo: { x: 390, y: 590 }, me: { x: 640, y: 590 }, ong: { x: 238, y: 776, the: { P: 'nghi' } }, ba: { x: 786, y: 776 }, emtrai: { x: 650, y: 906, lon: 1.1 }, emgai: { x: 404, y: 906, lon: 1.1 } },
      dien: [
        '1.3 bo nhin me', '1.4 me nhin bo', '1.5 ong nhin emgai', '1.6 ba nhin emtrai', '1.6 emtrai nhin ba', '1.75 emgai nhin ong', '2.4 emtrai nhin ta', '2.45 emgai nhin ta', '2.5 bo nhin ta', '2.55 me nhin ta', '2.6 ong nhin ta', '2.65 ba nhin ta',
        '2.6 emtrai vay P 5 0.74', '2.75 emgai vay T 5', '2.9 bo vay T 4 1.36', '3 me vay P 4 1.36', '3.1 ong vay T 4', '3.2 ba vay P 4',
        '3.4 emtrai mat vui 1.1', '3.55 emgai mat vui 1.1', '3.7 bo mat vui 1', '3.75 me mat vui 1', '3.9 ong mat vui 1', '3.95 ba mat vui 1', '5.9 emtrai nhin emgai', '6 emgai nhin emtrai', '6.1 ong nhin ba', '6.2 ba nhin ong', '6.2 emtrai nhun', '7 emtrai nhin ta', '7 emgai nhin ta', '7.1 ong nhin ta', '7.1 ba nhin ta',
      ],
      // Gậy của ông nằm khuất sau nơ em gái, chỉ thò ra một mẩu, nên cất đi.
      sua: (the, ta, v) => { tayNgoai(the.me, 'P'); bo(v.ong) },
    },
    家: {
      lon: 3.2, dat: 930, vai: { bo: { x: 246 }, me: { x: 776 }, emtrai: { x: 528, y: 944, lon: 1.16 } }, nam: ['me T emtrai P'],
      dien: [
        '1.5 bo nhin emtrai', '1.55 emtrai nhin bo', '1.6 me nhin emtrai', '2.3 bo nhin ta', '2.35 emtrai nhin ta', '2.4 me nhin ta', '2.6 emtrai vay T 5', '2.8 bo vay T 4', '3 me vay P 4',
        '3.4 emtrai mat vui 1.1', '3.6 bo mat vui 1', '3.7 me mat vui 1', '5.6 bo nhin me', '5.7 me nhin bo', '6 emtrai nhun', '6.8 bo nhin ta', '6.9 me nhin ta',
      ],
      sua: (the) => tayNgoai(the.me, 'P'),
      // Cửa để ngỏ, đèn trong nhà sáng. Bỏ hai cánh cửa vì đứng sau đầu bố mẹ thì trông như mọc tai.
      dung: (x) => { const nha = DO_CANH.datNha(x.sau, x.kieu, { x: 512, y: 862, lon: 2.44, rong: 290 }); for (const e of x.sau.querySelectorAll('.canh')) e.style.display = 'none'; return (ta, the, { hien }) => nha(hien, 0, ta) },
    },
  })
}

/* ---------- 2. Xưng hô: mực cơ bản, không phụ kiện ---------- */
Object.assign(THE_TAY, {
  /** nhún vai: hai tay xoè ngang vai */
  nhunvai: (s) => ({ c: [s * 45, -56], k: 1, dai: 50 }),
  /** chỉ người đứng sát bên */
  chigan: (s) => ({ c: [s * 49, -38], k: 0.5, chi: 1 }),
  /** chỉ vượt qua đầu người đứng cạnh */
  chicao: (s) => ({ c: [s * 80, -112], k: 0.6, dai: 96, chi: 1 }),
})
/** Chỉ vào mình: tay phải cong ra ngoài thân rồi trỏ ngược vào ngực, từ giây tu tới giây den. Chỉ khúc bàn tay có viền giấy, còn vai thì liền với thân.
    Gọi hàm trả về trong dung(), mỗi khung hình: ve(ta, the). */
DO_CANH.chiMinh = (x, ten, tu, den) => {
  const g = el(x.truoc, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), m = x.vai[ten].m
  return (ta, the) => {
    const z = Math.min(nay((ta - tu) / 0.4), muot((den - ta) / 0.4)), p = the[ten]; g.style.display = z > 0 ? '' : 'none'; if (z <= 0) return
    const c0 = p.tay.P.c, q = (a, b) => [tron(a[0], b[0], z), tron(a[1], b[1], z)], choc = S(kep((ta - tu - 0.55) / 0.7) * 2 * PI) ** 2 * 2.5
    const a = q([21, -38], [26, -41]), b = q([44, -33], [61, 1]), c = q(c0, [3 + choc * 0.7, -37 + choc * 0.7]), w = rongTay(3.9, 2.7, 1.9)
    d.setAttribute('d', khucTua(a, b, c, w)); v.setAttribute('d', z > 0.3 ? khucTua(a, b, c, w, 0.58, 1) : ''); g.setAttribute('transform', `matrix(${m.maTran(p).map((n) => n.toFixed(3)).join(' ')})`)
    p.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
  }
}
Object.assign(CANH, {
  我: {
    dung: (x) => DO_CANH.chiMinh(x, 'muc', 2, 6.9),
    lon: 6.1, dat: 940, vai: { muc: { x: 512 } },
    dien: ['1 muc nhin trai', '1.45 muc nhin phai', '1.9 muc nhin ta', '2.25 muc noi "Tôi là mực!" 4.2', '2.5 muc nhun', '3.3 muc mat vui 1', '4.7 muc gat', '7 muc nhin ta'],
  },
  你: {
    dung: (x) => DO_CANH.chiMinh(x, 'ban', 3.6, 6.6),
    lon: 5.05, dat: 896, vai: { muc: { x: 236 }, ban: { x: 768, ai: 'muc' } },
    dien: [
      '1.2 muc nhin ban', '1.5 ban nhin muc', '2 muc chi P 4.1', '2.25 muc noi "Bạn là mực!" 4', '2.9 ban giatminh', '3.7 ban nhin xuong', '4.3 ban nhin muc', '4.5 ban gat', '4.75 ban mat vui 1', '4.9 muc mat vui 0.9', '6.8 muc nhin ta', '6.9 ban nhin ta',
    ],
  },
  您: {
    lon: 4.95, dat: 850, vai: { ngai: { x: 776 }, muc: { x: 226 } },
    dien: [
      '1.3 muc nhin ngai', '1.6 ngai nhin muc', '2.1 muc tay T ep 0.3', '2.1 muc tay P ep 0.3', '2.3 muc cui P 24 1.3', '3.4 ngai gat', '4.6 muc nhin ngai', '4.9 ngai mat vui 0.9', '5.1 muc mat vui 0.9', '6.5 muc nhin ta', '6.7 ngai nhin ta',
    ],
    // Cúi thì chân vẫn đứng nguyên trên đất.
    sua: (the) => { const p = the.muc, g = ((p.rot + p.nhinRot) * PI) / 180, c = C(g), s = S(g); p.chan = (i, [x, y]) => [x * c + y * s, y * c - x * s]; p.tay.P = phaTay(p.tay.P, { c: [31, -27], k: 0.6, dai: 30 }, muot(p.rot / 20)) },
  },
  她: {
    lon: 4.95, dat: 896, vai: { muc: { x: 236 }, coay: { x: 740 } },
    dien: [
      '1.2 muc nhin coay', '1.55 coay nhin muc', '2.05 muc nhin ta', '2.2 muc chi P 4', '2.45 muc noi "Cô ấy là mực!" 3.9', '3.05 coay giatminh', '3.75 coay nhin ta', '4.1 coay nghieng 6 0.8', '4.2 coay mat vui 0.9',
      '4.75 muc nhin coay', '5.35 muc nhin ta', '5.6 coay nhin muc', '6.5 coay nhin ta',
    ],
  },
  它: {
    lon: 4.85, dat: 890, vai: { muc: { x: 222 }, cho: { x: 728, lon: 1.02 } },
    dien: [
      '1.2 muc nhin cho', '1.5 cho nhin muc', '2.05 muc nhin ta', '2.2 muc chi P 4', '2.45 muc noi "Nó không phải mực!" 3.9', '3.2 cho nghengdau 14 1.1', '4.5 cho nhin ta', '4.7 cho mat vui 1', '4.75 cho nhay 2 14', '5.3 muc nhin cho', '6.3 cho nhin muc', '6.8 muc nhin ta', '7 cho nhin ta',
    ],
  },
  咱: {
    lon: 4.5, dat: 890, vai: { trai: { x: 224, ai: 'muc', the: { P: 'ep' } }, phai: { x: 800, ai: 'muc', the: { T: 'ep' } }, giua: { x: 512, ai: 'muc', the: { T: 'ep', P: 'ep' } } },
    dien: [
      '1.2 giua nhin trai', '1.35 trai nhin giua', '1.7 giua nhin phai', '1.8 phai nhin giua', '2.3 giua nhin ta', '2.4 trai nhin ta', '2.45 phai nhin ta', '2.6 giua noi "Chúng mình là mực!" 4', '3.2 trai mat vui 1.1', '3.3 phai mat vui 1.1', '3.4 giua mat vui 1.1', '5.2 trai nhin giua', '5.3 phai nhin giua', '6.4 trai nhin ta', '6.5 phai nhin ta',
    ],
    // Khoác vai (cùng cách với 朋, 伙), rồi cả ba lắc lư cùng nhịp.
    sua: (the, ta) => { const lac = S((ta - 2.6) * 3) * 3.2 * muot((ta - 2.6) / 0.5) * (1 - muot((ta - 6.2) / 0.6)); for (const k in the) { the[k].rot += lac; the[k].dx += lac * 0.5 } },
    dung: (x) => DO_CANH.khoacVai(x, ['trai P giua 0.4 7.6', 'giua P phai 0.5 7.6', 'giua T trai 0.5 7.6', 'phai T giua 0.6 7.55']),
  },
  们: {
    lon: 4.3, dat: 850, vai: { b: { x: 390, y: 622, ai: 'muc' }, c: { x: 634, y: 622, ai: 'muc' }, a: { x: 208, y: 880, ai: 'muc' }, d: { x: 816, y: 880, ai: 'muc' } },
    dien: [
      '1.2 a nhin b', '1.3 d nhin c', '1.4 b nhin c', '1.5 c nhin b', '2 a nhin ta', '2.05 b nhin ta', '2.1 c nhin ta', '2.15 d nhin ta', '2.2 a nhay 1 14', '2.45 b nhay 1 20', '2.7 c nhay 1 20', '2.95 d nhay 1 14',
      '3.8 a mat vui 1', '3.85 b mat vui 1', '3.9 c mat vui 1', '3.95 d mat vui 1', '4.9 d nhay 1 14', '5.15 c nhay 1 20', '5.4 b nhay 1 20', '5.65 a nhay 1 14', '6.5 b nhin c', '6.7 c nhin b', '7.1 b nhin ta', '7.2 c nhin ta',
    ],
  },
  谁: {
    lon: 4.2, dat: 880, D: 9.2, vai: { a: { x: 558, ai: 'muc' }, b: { x: 828, ai: 'muc' }, hoi: { x: 192, ai: 'muc' } },
    dien: [
      '1.2 hoi nhin a', '1.6 a nhin hoi', '1.7 b nhin hoi', '1.75 hoi noi "Ai là mực?" 5.6', '1.8 hoi tay P chitay 0.34', '2.4 a giatminh', '2.95 a nhin phai', '3.2 a nhin trai', '3.45 a nhin phai', '3.75 a nhin ta',
      '4 hoi nhin b', '4.1 hoi tay P chicao 0.34', '4.1 a nhin len', '5.75 a nhin b', '4.6 b giatminh', '5.1 hoi tay P nghi 0.35', '5.2 b tay T chigan 0.3', '5.3 b nhin a', '5.7 a giatminh', '6.1 a nhin hoi', '6.2 a tay T chitay 0.3', '6.1 hoi nhin a', '6.6 hoi giatminh', '7.1 hoi nhin ta', '7.2 hoi tay T nhunvai 0.3', '7.2 hoi tay P nhunvai 0.3',
      '8 hoi tay T nghi 0.35', '8 hoi tay P nghi 0.35', '8.1 a tay T nghi 0.35', '8.15 b tay T nghi 0.35', '8.2 a nhin ta', '8.25 b nhin ta',
    ],
    // Con giữa thụp xuống cho ngón tay chỉ qua đầu, xong lại bật lên.
    sua: (the, ta) => { the.a.q += 0.16 * (nay((ta - 3.95) / 0.3) - nay((ta - 5.45) / 0.35)) },
  },
})


/** Chữ dùng lại nguyên cảnh của chữ khác. */
const CHUNG = { 父: '爸', 母: '妈', 妇: '妻', 己: '我', 自: '我' }

function layCanh(c) {
  const g = CANH[CHUNG[c] ?? c]; if (!g) throw new Error('Chưa có cảnh cho chữ ' + c)
  const doc = (d) => { const q = d.match(/"[^"]*"|\S+/g).map((x) => (x[0] === '"' ? x.slice(1, -1) : isNaN(x) ? x : +x)); return { t: q[0], vai: q[1], viec: q[2], a: q.slice(3) } }
  const dien = g.dien.map(doc); for (const e of dien) { if (!VIEC[e.viec]) throw new Error(`${c}: không có động tác ${e.viec}`); if (!g.vai[e.vai]) throw new Error(`${c}: không có vai ${e.vai}`) }
  return { dat: 884, D: 7.9, ...g, net: CHUNG[c] ? null : g.net, dien, nam: (g.nam ?? []).map((n) => n.split(' ')) }
}
