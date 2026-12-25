// node ten.cjs [VAT,DEO,CAM,TT,DONG] : liệt kê mọi tên đang có trong kho
const vm=require('vm'),fs=require('fs');const O=require('path').join(__dirname,'..')+'/';
const ctx={console,document:{createElementNS(){return{}},createElement(){return{style:{}}},head:{append(){}},documentElement:{}},matchMedia:()=>({matches:false,addEventListener(){}}),performance};ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx)
let src='';for(const f of ['muc','kho','vat','san','bo-sung/h3','bo-sung/h4','bo-sung/h5','bo-sung/them','bo-sung/h1'])src+=fs.readFileSync(O+f+'.js','utf8')+'\n;';src+='\n;globalThis.__k={TT,DEO,CAM,VAT,DONG}'
vm.runInContext(src,ctx);const k=ctx.__k;for(const n of (process.argv[2]?.split(',')??Object.keys(k)))console.log('\n'+n+' ('+Object.keys(k[n]).length+'):',Object.keys(k[n]).join(' '))
