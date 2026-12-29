const fs=require('fs'),R='/mnt/sda1/hieubm/Hibu_Hanzi/FE/docs/muc-nhan-vat/',{mo}=require(R+'../muc-dien/cong-cu/chrome.cjs')
const REG=['DO_CANH','NHAN_VAT','DO_THEM','CANH','VIEC','THE_TAY','NHIN','MAT','MAU_SAC','NET_THEM']
;(async()=>{
 const T=fs.readFileSync(R+'nap.js','utf8').match(/\[('.*?')\]/s)[1].match(/'[^']+'/g).map(s=>s.slice(1,-1))
 const b=await mo(),p=await b.newPage(); p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 await p.setContent('<link rel=stylesheet><div id=d style="width:400px;height:400px"></div>')
 await p.addScriptTag({content:`
 var __cur='',__own=new Map(),__load={},__run=null
 var __hit=(id)=>{const o=__own.get(id); if(!o)return; if(__run){for(const x of o)__run.add(x)} else if(__cur){for(const x of o) if(x!==__cur)(__load[__cur]??=new Set()).add(x)}}
 var __wrap=(o,name,deep)=>{ for(const k of Object.keys(o)){__own.set(name+'.'+k,new Set([__cur])); if(deep&&o[k]&&Object.getPrototypeOf(o[k])===Object.prototype)o[k]=__wrap(o[k],name+'.'+k,false)}
  return new Proxy(o,{get(t,k){if(typeof k==='string')__hit(name+'.'+k);return t[k]},has(t,k){return k in t},
  set(t,k,v){ if(deep&&v&&typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype&&!v.__p)v=__wrap(v,name+'.'+k,false); __own.set(name+'.'+k,new Set([__cur])); t[k]=v; return true}})}
 `})
 for(const t of T){ let s=fs.readFileSync(R+t+'.js','utf8'); for(const n of REG)s=s.replace(new RegExp('^const '+n+' =','m'),'let '+n+' =')
  await p.evaluate(`__cur=${JSON.stringify(t)}`); await p.addScriptTag({content:s})
  const m=REG.filter(n=>new RegExp('^let '+n+' =','m').test(s)); for(const n of m)await p.addScriptTag({content:`${n}=__wrap(${n},'${n}',${n==='DO_CANH'})`}) }
 const r=await p.evaluate(async()=>{ const out={},own={}; const s=new San(document.getElementById('d'),'mau'); const all=NHOM.flatMap(n=>[...n.chu]); const D=[]
  for(const c of all){ __run=new Set(); try{ s.vao(c); const D0=s.K.D; for(let t=0;t<D0;t+=0.4)s.ve({u:1,ta:t}); s.ve({u:.7,ta:0}) }catch(e){out['ERR'+c]=e.message;continue} D.push(s.K.D); const k=CHUNG[c]??c; for(const x of __own.get('CANH.'+k)??[])own[c]=x; out[c]=[...__run]; }
  __run=null; return {out,own,load:Object.fromEntries(Object.entries(__load).map(([k,v])=>[k,[...v]])),nhom:NHOM,D:D.reduce((a,b)=>a+b)/D.length} })
 fs.writeFileSync('dep.json',JSON.stringify({T,...r})); console.log(Object.keys(r.out).length,Object.keys(r.out).filter(k=>k.startsWith('ERR')).length,r.D); await b.close()})()
