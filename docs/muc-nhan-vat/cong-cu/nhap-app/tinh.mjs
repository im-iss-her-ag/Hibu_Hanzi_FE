import fs from 'fs'; const d=JSON.parse(fs.readFileSync('dep.json')),z=JSON.parse(fs.readFileSync('size.json')); const loi=new Set(['khung','nhan-vat','do-canh','chu','canh'])
const clo=(st)=>{const s=new Set(st),q=[...s];while(q.length)for(const y of d.load[q.pop()]??[])if(!s.has(y)){s.add(y);q.push(y)}return s}
const br=(s)=>[...s].filter(t=>!loi.has(t)).reduce((a,t)=>a+z[t].br,0)
const L=[];for(const[c,r]of Object.entries(d.out)){const s=clo([d.own[c],...r].filter(Boolean));L.push([c,br(s),[...s].filter(t=>!loi.has(t)).length,d.own[c]])}
L.sort((a,b)=>a[1]-b[1]);const q=(p)=>L[Math.floor(p*(L.length-1))];console.log('KB br mỗi chữ (chưa kể lõi):',[0,.1,.25,.5,.75,.9,.99,1].map(p=>{const x=q(p);return `${p}:${(x[1]/1024).toFixed(0)}KB/${x[2]}tệp ${x[0]}`}).join('  '))
// tệp được nhiều tệp khác cần
const cnt={};for(const[c,r]of Object.entries(d.out))for(const t of clo([d.own[c],...r].filter(Boolean)))cnt[t]=(cnt[t]??0)+1
console.log(Object.entries(cnt).filter(([t])=>!loi.has(t)).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([t,n])=>`${t}:${n}(${(z[t].br/1024).toFixed(0)}K)`).join(' '))
console.log('lõi br',['khung','nhan-vat','do-canh','canh'].reduce((a,t)=>a+z[t].br,0)/1024)
// học mười chữ liên tiếp / cả một phần
for(const n of d.nhom){}
console.log('tb tệp',Object.entries(z).filter(([t])=>!loi.has(t)).reduce((a,[,v])=>a+v.br,0)/120/1024)
