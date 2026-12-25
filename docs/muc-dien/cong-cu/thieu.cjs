// liệt kê tên còn thiếu theo cấp: node thieu.cjs 2 3
const vm=require('vm'),fs=require('fs');const O=require('path').join(__dirname,'..')+'/';
const ctx={window:{},console,document:{createElementNS(){return{}},createElement(){return{style:{}}},head:{append(){}},documentElement:{}} ,matchMedia:()=>({matches:false,addEventListener(){}}),performance};ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx)
let src='';for(const f of ['muc','kho','vat','san','bo-sung/h3','bo-sung/h4','bo-sung/h5','bo-sung/them','bo-sung/h1'])src+=fs.readFileSync(O+f+'.js','utf8')+'\n;';src+='\n;globalThis.__k={TT,DEO,CAM,VAT,DONG,phanTich}'
try{vm.runInContext(src,ctx)}catch(e){console.log('LỖI',e.message)}
const {TT,DEO,CAM,VAT,DONG,phanTich}=ctx.__k
for(const L of process.argv.slice(2)){const T={TT:{},DO:{},VAT:{},DONG:{}};for(const l of fs.readFileSync(O+`canh/h${L}.txt`,'utf8').trim().split('\n')){const [c,,v,x]=l.split('|');for(const tk of (v+' '+x).split(' ').filter(Boolean)){let r;try{r=phanTich(tk)}catch(e){console.log(c,tk,e.message);continue}const add=(k,n)=>((T[k][n]??=[]).push(c));
 if(r.dong&&!DONG[r.dong])add('DONG',r.dong)
 if(r.gan){if(!DEO[r.ten]&&!CAM[r.ten]&&!VAT[r.ten])add('DO',r.ten)}
 else if(/(^|:|_)M\./.test(tk)){const tt=tk.match(/M\.([^+@~^<#*!]+)/)[1];if(!TT[tt])add('TT',tt);for(const d of (tk.split(/[@~^<]/)[0].split('+').slice(1)))
  {const n=d.replace(/[*!#].*$/,'');if(!DEO[n]&&!CAM[n]&&!VAT[n]&&!/^dem\d+$/.test(n))add('DO',n)}}
 else{const n=tk.replace(/^[\d,\-]+:/,'').replace(/^_/,'').split(/[@~^<#*!+]/)[0];if(n&&n!=='='&&!VAT[n]&&!/^dem\d+$/.test(n))add('VAT',n)}}}
 console.log('H'+L);for(const k in T)console.log(' ',k,Object.keys(T[k]).length,Object.entries(T[k]).map(([n,c])=>n+':'+c.join('')).join(' '))}
