/** Why the microphone would not open, in words. Shared by Mực lướt thanh and the older tone trainer. */
import type { EngineError } from '../types'

const ERROR_TEXT: Record<EngineError, { title: string; body: string }> = {
  'permission-denied': {
    title: 'Micro đang bị chặn',
    body: 'Bấm biểu tượng ổ khoá (hoặc micro) cạnh thanh địa chỉ → Quyền trang web → Micro → Cho phép, rồi tải lại trang.',
  },
  'no-microphone': {
    title: 'Không tìm thấy micro',
    body: 'Hãy cắm tai nghe có micro hoặc bật micro của máy, rồi thử lại.',
  },
  'mic-busy': {
    title: 'Micro đang được dùng hoặc không mở được',
    body: 'Có ứng dụng khác (cuộc gọi, Zoom, Meet, tab khác) đang giữ micro, hoặc micro vừa bị rút/ngắt kết nối. Đóng ứng dụng đó, thử cắm lại tai nghe, rồi bấm Thử lại.',
  },
  'mic-ended': {
    title: 'Micro bị ngắt ngay khi mở',
    body: 'Có thể ứng dụng hoặc cuộc gọi khác vừa chiếm micro, hoặc thiết bị đang đổi chế độ âm thanh. Hãy đóng cuộc gọi/ứng dụng đang dùng micro, rút rồi cắm lại tai nghe Bluetooth, rồi bấm Thử lại.',
  },
  'insecure-context': {
    title: 'Cần kết nối bảo mật (HTTPS)',
    body: 'Trình duyệt chỉ cho dùng micro trên trang HTTPS hoặc localhost. Hãy mở ứng dụng qua địa chỉ https://.',
  },
  unsupported: {
    title: 'Trình duyệt chưa hỗ trợ',
    body: 'Trình duyệt này không có Web Audio / micro. Nếu bạn đang mở trong Zalo, Facebook hay Messenger, hãy chọn “Mở bằng trình duyệt”. Hoặc dùng Chrome, Edge, Firefox, Safari bản mới.',
  },
  unknown: {
    title: 'Không mở được micro',
    body: 'Có thể micro đang được ứng dụng khác dùng. Đóng ứng dụng đó rồi thử lại.',
  },
}

export function errorText(e: EngineError): { title: string; body: string } {
  const base = ERROR_TEXT[e]
  if (typeof navigator === 'undefined') return base
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  const android = /Android/i.test(ua)
  const inApp = /FBAN|FBAV|Instagram|Zalo|Line\//i.test(ua)
  if (e === 'permission-denied') {
    if (inApp) return { ...base, body: 'Trình duyệt trong ứng dụng (Zalo, Facebook, ...) chặn micro. Chạm ⋯ → Mở bằng trình duyệt (Safari/Chrome), rồi cho phép micro.' }
    if (ios) return { ...base, body: 'Chạm “aA” (hoặc biểu tượng ⋯) ở thanh địa chỉ → Cài đặt trang web → Micro → Cho phép, rồi bấm Thử lại. Hoặc Cài đặt iPhone → Safari → Micro → Hỏi/Cho phép.' }
    if (android) return { ...base, body: 'Chạm biểu tượng ổ khoá/cài đặt cạnh địa chỉ → Quyền → Micro → Cho phép, rồi bấm Thử lại. Nếu vẫn bị chặn: Cài đặt điện thoại → Ứng dụng → Chrome → Quyền → Micro.' }
  }
  if (e === 'mic-ended' && ios) return { ...base, body: `${base.body} Nếu vẫn lỗi, hãy tải lại trang.` }
  if (e === 'unknown' && inApp) return { ...base, body: 'Trình duyệt trong ứng dụng có thể không cho dùng micro. Chạm ⋯ → Mở bằng trình duyệt (Safari/Chrome) rồi thử lại.' }
  return base
}

/** Retrying cannot help when the page or the browser itself is the problem. */
export const canRetry = (e: EngineError): boolean => e !== 'insecure-context' && e !== 'unsupported'
