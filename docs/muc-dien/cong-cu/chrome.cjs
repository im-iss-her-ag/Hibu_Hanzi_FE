// Dùng chung: mở Chrome không giao diện. Ảnh ghi vào thư mục đang đứng (process.cwd()).
const path=require('path'),pw=require(process.env.PLAYWRIGHT||'/mnt/sda1/hieubm/EOV-RiceApp-FE (Copy 10)/node_modules/playwright-core')
exports.mo=()=>pw.chromium.launch({executablePath:process.env.CHROME||'/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome'})
exports.trang=(t)=>'file://'+encodeURI(path.join(__dirname,t))
exports.ra=(n)=>path.join(process.cwd(),n+'.png')
