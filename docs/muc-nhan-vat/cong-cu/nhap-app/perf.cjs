const fs=require('fs'),R='/mnt/sda1/hieubm/Hibu_Hanzi/FE/docs/muc-nhan-vat/',{mo}=require(R+'../muc-dien/cong-cu/chrome.cjs')
const RATE=+process.argv[2],N=+process.argv[3],PX=+process.argv[4]||360
;(async()=>{const b=await mo(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2.6});await p.goto('file://'+R+'xem.html');await p.waitForTimeout(1200)
 await p.evaluate((PX)=>{document.body.innerHTML='<div id=d style="width:'+PX+'px;height:'+PX+'px"></div>';window.s=new San(document.getElementById('d'),'mau');window.TA=NHOM.flatMap(n=>[...n.chu])},PX)
 const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:RATE})
 const r=await p.evaluate(async(N)=>{const o=[];for(let i=0;i<TA.length;i+=N){const c=TA[i];let t=performance.now();s.vao(c);const vao=performance.now()-t;const js=[];const K=s.K;for(let q=0;q<12;q++){t=performance.now();s.ve({u:1,ta:.6+q*(K.D-1)/12});js.push(performance.now()-t)}js.sort((a,b)=>a-b);
   o.push([c,vao,js[6],js[11]]);await new Promise(r=>setTimeout(r))}return o},N)
 const st=(k)=>{const a=r.map(x=>x[k]).sort((a,b)=>a-b);return [.5,.9,.99,1].map(q=>a[Math.floor(q*(a.length-1))].toFixed(1)).join(' / ')}
 console.log('CPU chậm',RATE,'lần, số chữ',r.length,'| dựng cảnh ms (giữa/90%/99%/max)',st(1),'| tính 1 khung',st(2),'| khung nặng nhất',st(3)); console.log('nặng dựng',r.sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]+x[1].toFixed(0)).join(' '),'nặng khung',r.sort((a,b)=>b[2]-a[2]).slice(0,8).map(x=>x[0]+x[2].toFixed(0)).join(' '))
 await b.close()})()
