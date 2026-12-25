// node soat.cjs 1 2 : chạy trọn vòng diễn của mọi chữ, báo lỗi, số hỏng (NaN), vật bị cắt cụt ở mép sân, cảnh không có gì màu son
const {mo,trang}=require('./chrome.cjs')
;(async()=>{const b=await mo();await Promise.all(process.argv.slice(2).map(async L=>{const p=await b.newPage({viewport:{width:700,height:700}});p.on('pageerror',e=>console.log('H'+L,'LỖI',e.message))
await p.goto(trang('to.html')+'?h='+L+'&a=0&b=1');await p.waitForFunction('window.xong')
const r=await p.evaluate((L)=>{const o=document.createElement('div'),ra=[];o.style.cssText='width:500px;height:500px;position:fixed;left:0;top:0';document.body.append(o)
for(const d of DL[L].filter(d=>d.v)){let s;try{s=new San(o,d);const cat={},v0=o.getBoundingClientRect(),dt=(q)=>Math.max(0,q.width)*Math.max(0,q.height);let nan='',lan=0
for(let T=0;T<12;T+=.115){s.ve(T,vongDien(T));if(!nan&&/NaN|undefined|Infinity/.test(s.svg.innerHTML))nan=T.toFixed(2)}
if(nan)ra.push(`${d.c} NaN lúc ${nan}`)
for(let t=0;t<9;t+=.45){s.tinh=1;s.k0=-1;s.dich=0;s.ve(t,1);lan++;const kh=[...s.vat.map((v,i)=>[v.g.children[1],'vật '+(i+1)]),...s.phu.map((v,i)=>[v.g.children[1],'đồ thêm '+(i+1)]),...s.muc.map((m,i)=>[m.m.ink,'mực '+(i+1)])]
for(const [e,n] of kh){const q=e.getBoundingClientRect(),w=dt(q);if(!w)continue;const x=Math.max(0,Math.min(q.right,v0.right)-Math.max(q.left,v0.left)),y=Math.max(0,Math.min(q.bottom,v0.bottom)-Math.max(q.top,v0.top));(cat[n]??=[]).push(x*y/w)}}
for(const n in cat){const tb=cat[n].reduce((a,c)=>a+c,0)/cat[n].length;if(tb<.8)ra.push(`${d.c} ${n} chỉ thấy ${Math.round(tb*100)}%`)}
}catch(e){ra.push(`${d.c} LỖI ${e.message}`)}s?.svg.remove()}return ra},L)
console.log('H'+L,r.length?r.join(' | '):'sạch')}));process.exit(0)})()
