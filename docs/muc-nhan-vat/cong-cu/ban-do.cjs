// Đo mỗi chữ cần những tệp nhóm nào và những nét chữ nào khác, ghi ra src/scenes/map.json (app dùng bản đồ này để chỉ tải đúng tệp).
// Chạy lại mỗi khi sửa bộ vẽ:  node docs/muc-nhan-vat/cong-cu/ban-do.cjs   rồi kiểm bằng cong-cu/so-app.cjs.
// Cách đo: bọc các bảng tên chung bằng Proxy, diễn thử từng chữ (mỗi 0,2 giây, cả lúc chảy đi và chảy về), ghi lại bảng nào bị đọc và tệp nào đã khai món ấy.
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const R = path.join(__dirname, '..') + '/', OUT = path.join(R, '../../src/scenes/map.json'), { mo } = require(R + '../muc-dien/cong-cu/chrome.cjs')
const REG = ['DO_CANH', 'NHAN_VAT', 'DO_THEM', 'CANH', 'CHUNG', 'VIEC', 'THE_TAY', 'NHIN', 'MAT', 'MAU_SAC'], STROKE = ['CHU', 'NET_THEM'], CORE = ['khung', 'nhan-vat', 'do-canh', 'chu', 'canh']
;(async () => {
  const T = fs.readFileSync(R + 'nap.js', 'utf8').match(/\[('.*?')\]/s)[1].match(/'[^']+'/g).map((s) => s.slice(1, -1))
  const src = T.map((t) => fs.readFileSync(R + t + '.js', 'utf8'))
  // Phải khớp sourceHash() trong scripts/vite-plugin-scenes.ts.
  const hash = src.reduce((h, s, i) => h.update(T[i] + '\n').update(s), crypto.createHash('sha256')).digest('hex').slice(0, 16)
  const b = await mo(), p = await b.newPage(); p.on('pageerror', (e) => console.log('LỖI TRANG', e.message.slice(0, 200)))
  await p.setContent('<div id=d style="width:400px;height:400px"></div>')
  await p.addScriptTag({ content: `
 var __cur='',__own=new Map(),__load={},__run=null,__ex=null,__self=null,__exload={}
 var __hit=(id)=>{const o=__own.get(id); if(!o)return; if(__run){for(const x of o)__run.add(x)} else if(__cur){for(const x of o) if(x!==__cur)(__load[__cur]??=new Set()).add(x)}}
 var __wrap=(o,name,deep)=>{ for(const k of Object.keys(o)){__own.set(name+'.'+k,new Set([__cur])); if(deep&&o[k]&&Object.getPrototypeOf(o[k])===Object.prototype)o[k]=__wrap(o[k],name+'.'+k,false)}
  return new Proxy(o,{get(t,k){if(typeof k==='string')__hit(name+'.'+k);return t[k]},has(t,k){return k in t},
  set(t,k,v){ if(deep&&v&&typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype&&!v.__p)v=__wrap(v,name+'.'+k,false); __own.set(name+'.'+k,new Set([__cur])); t[k]=v; return true}})}
 var __net=(o)=>new Proxy(o,{get(t,k){if(typeof k==='string'&&k!==__self&&k in t){if(__ex)__ex.add(k); else if(__cur)(__exload[__cur]??=new Set()).add(k)} return t[k]}})
 ` })
  for (const [i, t] of T.entries()) {
    let s = src[i]; for (const n of [...REG, ...STROKE]) s = s.replace(new RegExp('^const ' + n + ' =', 'm'), 'let ' + n + ' =')
    await p.evaluate(`__cur=${JSON.stringify(t)}`); await p.addScriptTag({ content: s })
    for (const n of REG) if (new RegExp('^let ' + n + ' =', 'm').test(s)) await p.addScriptTag({ content: `${n}=__wrap(${n},'${n}',${n === 'DO_CANH'})` })
    for (const n of STROKE) if (new RegExp('^let ' + n + ' =', 'm').test(s)) await p.addScriptTag({ content: `${n}=__net(${n})` })
  }
  const all = await p.evaluate(() => NHOM.flatMap((n) => [...n.chu])), r = { out: {}, extra: {}, err: {} }
  for (let i = 0; i < all.length; i += 100) {
    const part = await p.evaluate((list) => {
      const s = (window.__s ??= new San(document.getElementById('d'), 'mau')), o = { out: {}, extra: {}, err: {} }
      for (const c of list) {
        __run = new Set(); __ex = new Set(); __self = c
        try {
          s.vao(c); const D = s.K.D
          for (const u of [0, 0.3, 0.62, 0.7, 0.8, 0.9, 0.97]) s.ve({ u, ta: 0 })
          for (let t = 0; t < D; t += 0.2) s.ve({ u: 1, ta: t })
          s.ve({ u: 1, ta: D - 0.001 }); s.ve({ u: 1, ta: s.K.yenAnh ?? 4.1 })
          for (const u of [0.97, 0.9, 0.8, 0.7, 0.62, 0.3, 0]) s.ve({ u, ta: D, ve: 1 })
        } catch (e) { o.err[c] = e.message; continue }
        CANH[CHUNG[c] ?? c]; o.out[c] = [...__run]; o.extra[c] = [...__ex]
      }
      __run = __ex = __self = null; return o
    }, all.slice(i, i + 100))
    for (const k in r) Object.assign(r[k], part[k])
    process.stdout.write(`\r${Math.min(i + 100, all.length)}/${all.length}`)
  }
  const { load, exload, nhom } = await p.evaluate(() => ({ load: Object.fromEntries(Object.entries(__load).map(([k, v]) => [k, [...v]])), exload: Object.fromEntries(Object.entries(__exload).map(([k, v]) => [k, [...v]])), nhom: NHOM }))
  await b.close()
  const errs = Object.entries(r.err); if (errs.length) { console.log('\nLỖI', errs.length, errs.slice(0, 10)); process.exit(1) }
  const files = T.filter((t) => !CORE.includes(t))
  const closure = (start) => { const s = new Set(start), q = [...s]; while (q.length) for (const y of load[q.pop()] ?? []) if (!s.has(y)) { s.add(y); q.push(y) } return files.map((_, i) => i).filter((i) => s.has(files[i])) }
  // Gom các chữ cần cùng một bộ tệp (và cùng các nét phụ): [số thứ tự tệp, nét phụ, chữ].
  const sets = new Map(), extras = new Set()
  for (const c of all) {
    const need = closure(r.out[c]), ex = new Set(r.extra[c]); for (const i of need) for (const x of exload[files[i]] ?? []) ex.add(x)
    ex.delete(c); for (const x of ex) extras.add(x)
    const key = need.join(' ') + '|' + [...ex].sort().join(''); sets.set(key, (sets.get(key) ?? '') + c)
  }
  const rows = [...sets].map(([key, chars]) => { const [f, x] = key.split('|'); return JSON.stringify([f, x, chars]) })
  fs.writeFileSync(OUT, `{"hash":"${hash}","files":${JSON.stringify(files)},"sets":[\n${rows.join(',\n')}\n]}\n`)
  console.log(`\n${all.length} chữ trong ${nhom.length} phần, ${rows.length} bộ tệp, nét phụ: ${[...extras].join('')} → ${OUT} (${fs.statSync(OUT).size} byte)`)
})()
