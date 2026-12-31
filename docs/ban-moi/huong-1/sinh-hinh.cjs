// Chạy: node sinh-hinh.cjs (cần Chrome của playwright, xem docs/muc-dien/cong-cu/chrome.cjs).
// Vẽ sẵn các hình đứng yên từ máy diễn thành SVG độc lập: trang chính chỉ dời/phóng ảnh (không vẽ lại mỗi khung hình).
const {mo}=require('../../muc-dien/cong-cu/chrome.cjs')
const fs=require('fs'),vm=require('vm'),path=require('path'),os=require('os')
const GOC=path.join(__dirname,'../../muc-nhan-vat/'), G='file://'+encodeURI(GOC), OUT=__dirname+'/', TAM=path.join(os.tmpdir(),'huong1-build.html')
const F=['khung','nhan-vat','do-canh','@','canh',...'3 4 5 6 7 8 9 10 11 12 13 13b 14 14b 15 16 16b 16c 17 17b 18 18b 18c'.split(' ').map(n=>'nhom/'+n)]
const LIST='mattroi mattrang dammay mayxam saovang nuigiua nuiphai nuitrai giotnuoc khomco caytao hoahong hoatrang hoatim conmeo cho conca conchim conngua'.split(' ')
const CHI_MO='ngoinha noi ghe xeoto quyensach contho traitim dongho cauvom caythong'.split(' ')
// 1) Trích chữ cần dùng ra chu-con.js
{
const ctx={console};vm.createContext(ctx)
vm.runInContext(fs.readFileSync(GOC+'chu.js','utf8')+'\n;this.__={NHOM,CHU,NET_THEM}',ctx)
const {NHOM,CHU,NET_THEM}=ctx.__, CHUNG={}
const want=[...'树花猫山水日月云草鱼狗马雨星鸟']
const sub={},chung={};for(const c of want){sub[c]=CHU[c];if(CHUNG[c])chung[c]=CHUNG[c]}
const nhom=NHOM.map(n=>({ten:n.ten,n:[...n.chu].length}))
fs.writeFileSync(OUT+'chu-con.js',
 '/* Trích từ docs/muc-nhan-vat/chu.js: chỉ những chữ bản dựng này dùng (đỡ tải 3 MB). */\n// CHUNG nằm ở canh.js\nconst CHU = new Proxy('+JSON.stringify(sub)+', { get: (t, k) => t[k] ?? (typeof k === "string" ? { net: [] } : undefined) })\nconst NHOM = []\nconst NET_THEM = '+JSON.stringify(NET_THEM)+'\n')
}
// 2) Vẽ hình ra hinh.js
;(async()=>{
 fs.writeFileSync(TAM,'<!doctype html><meta charset=utf-8><link rel=stylesheet href="'+G+'kieu.css"><style>.mau{--giay:transparent!important}</style><body>'+F.map(t=>`<script src="${t==='@'?'file://'+OUT+'chu-con.js':G+t+'.js'}"></script>`).join(''))
 const b=await mo(), p=await b.newPage(); p.on('pageerror',e=>console.log(String(e)))
 await p.goto('file://'+TAM)
 const R=await p.evaluate(([LIST,CHI_MO])=>{
  const P=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','paint-order','opacity','fill-rule','fill-opacity','stroke-opacity']
  const out={}
  for(const ten of LIST){
   if(!NHAN_VAT[ten]){console.log('thiếu '+ten);continue}
   const o={}
   for(const [k,mat] of (CHI_MO.includes(ten)?[['mo',null]]:[['mo',null],['nham','ngu'],['vui','vui']])){
    const holder=document.createElement('div');document.body.append(holder)
    const s=el(holder,'svg',{width:600,height:600,viewBox:'-300 -450 600 600'}), san=el(s,'g',{class:'san mau'})
    const m=new Muc(san,ten,'mau',{x:0,y:0,lon:1});const pose=new Vai(m,[],{}).tinh(0.5);pose.mat=mat;pose.q=0;m.ve(pose,{t:0,tho:0,dat:0})
    m.gVien.remove(); m.bong.remove()
    if(!o.box){const bb=m.g.getBBox(), t=m.g.transform.baseVal.consolidate().matrix
      // bbox trong hệ sân (đã nhân ma trận của con mực)
      const pts=[[bb.x,bb.y],[bb.x+bb.width,bb.y],[bb.x,bb.y+bb.height],[bb.x+bb.width,bb.y+bb.height]].map(([x,y])=>[t.a*x+t.c*y+t.e,t.b*x+t.d*y+t.f])
      const X=pts.map(q=>q[0]),Y=pts.map(q=>q[1]);o.box=[Math.floor(Math.min(...X)-6),Math.floor(Math.min(...Y)-6),Math.ceil(Math.max(...X)+6),Math.ceil(Math.max(...Y)+6)]}
    const ALL=[...s.querySelectorAll('*')], CS=new Map(ALL.map(e=>{const c=getComputedStyle(e);return [e,{display:c.display,getPropertyValue:(v=>(a)=>v[a])(Object.fromEntries(P.map(a=>[a,c.getPropertyValue(a)])))}]}))
    for(const e of ALL){ if(!e.isConnected)continue
      const cs=CS.get(e); if(cs.display==='none'){e.remove();continue}
      if(e.tagName!=='clipPath'&&!e.closest('clipPath')&&e.tagName!=='stop'&&!e.tagName.includes('radient')) for(const a of P){let v=cs.getPropertyValue(a); if(v===''||v==null)continue; v=v.replace('rgba(0, 0, 0, 0)','none').replace(/px/g,'')
        if((a==='opacity'||a.endsWith('-opacity'))&&v==='1'){e.removeAttribute(a);continue} if(a==='stroke'&&v==='none'){e.removeAttribute(a);continue} if(a==='paint-order'&&v==='normal'){e.removeAttribute(a);continue} if(a==='stroke-dasharray'&&v==='none')continue
        if(e.tagName==='g'&&a==='opacity'&&v==='1')continue; e.setAttribute(a,v)}
      e.removeAttribute('style');e.removeAttribute('class') }
    const [x0,y0,x1,y1]=o.box
    o[k]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" width="${(x1-x0)*4}" height="${(y1-y0)*4}">${s.innerHTML.replace(/ id="i\d+"/g,'').replace(/(-?\d+\.\d{3,})/g,(n)=>(+n).toFixed(2))}</svg>`
    holder.remove()
   }
   const [x0,y0,x1,y1]=o.box; out[ten]={w:x1-x0,h:y1-y0,ax:-x0,ay:-y0,mo:o.mo,nham:o.nham,vui:o.vui}
  }
  return out},[[...LIST,...CHI_MO],CHI_MO])
 fs.writeFileSync(OUT+'hinh.js','/* Sinh từ máy diễn (khung.js, nhom/*.js) bằng huong-1/sinh-hinh.cjs. w,h,ax,ay theo đơn vị của Mực bố; chân ở (ax, ay). */\nconst HINH = '+JSON.stringify(R)+'\n')
 console.log(Object.entries(R).map(([k,v])=>k+' '+v.w+'x'+v.h+' '+Math.round(v.mo.length/1024)+'k').join(', '))
 await b.close()})()
