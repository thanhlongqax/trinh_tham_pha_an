# Hồ sơ vụ án · React + Vite

Phiên bản ReactJS (Vite) của `../ho_so_vu_an_02.html`, giữ nguyên giao diện, CSS, nội dung và hành vi của hồ sơ **HS-02/2025 · Bí Mật Phòng Kín Biệt Thự Đồi Thông**. File HTML gốc không bị thay đổi.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra trong terminal, thường là `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

Kết quả production nằm trong thư mục `dist/`.

## Kiểm tra

```bash
npm run lint
```

## Cấu trúc

- `src/App.jsx` — ghép hồ sơ vào khung tái sử dụng.
- `src/CaseInvestigation.jsx` — component khung tái sử dụng cho nhiều hồ sơ; nhận `markup` và hàm `initCase`, hỗ trợ cleanup khi component unmount.
- `src/Case02Markup.jsx` — markup JSX của hồ sơ số 02, giữ nguyên `id`, `class`, inline style và nội dung.
- `src/case02Original.js` — luồng tương tác, dữ liệu vụ án, tài liệu, camera, lời khai và báo cáo của hồ sơ số 02.
- `src/case02.css` — toàn bộ CSS gốc; chỉ bổ sung kích thước cho `#root` của Vite.
- `public/` — ảnh hiện trường, nhân vật, camera và vật chứng được sao chép từ kho ảnh dùng chung.
- `vite.vietnameseTtsProxy.js` — proxy tiếng Việt `/api/vietnamese-tts` dùng cho Vite dev/preview.

## Giọng đọc tiếng Việt Nam

- Ưu tiên `SpeechSynthesisVoice` tiếng Việt (`vi`, `vi-VN`); ở trạng thái `Sĩ quan: Nam`, ưu tiên giọng **Nam** hoặc `male`, rồi mới chọn giọng Vietnamese khác.
- `SpeechSynthesisUtterance.lang` luôn là `vi-VN`; phần đọc được tách thành câu ngắn và giọng Nam dùng `pitch` thấp hơn.
- Nếu máy không có giọng Vietnamese Nam, app kiểm tra các giọng Vietnamese khác, rồi fallback sang **Vietnamese TTS tiếng Việt** qua `/api/vietnamese-tts`.
- Proxy server-side gọi nguồn Vietnamese `tl=vi`, trả `audio/mpeg`, cache một số đoạn ngắn. Nút **Thử giọng** ở màn hình mở đầu kiểm tra đường này.
- Khi triển khai production `dist/`, cần phơi một endpoint `/api/vietnamese-tts` tương đương hoặc proxy tới nguồn Vietnamese TTS; `vite preview` đã bật sẵn. Ứng dụng vẫn ưu tiên giọng tiếng Việt Nam có sẵn trên thiết bị trước khi dùng fallback.

## Âm nhạc & hiệu ứng (Web Audio, không cần file nhạc bản quyền)

Âm nhạc được tổng hợp trực tiếp bằng Web Audio API, và luôn đi qua nút **ÂM THANH**:

- `investigation` — nhạc nền noir nhẹ, nhịp trầm/arp giai điệu trong lúc điều tra, tránh lấn giọng.
- `answer` — nhạc căng thẳng khi mở câu hỏi, đối chiếu và chọn câu trả lời.
- `correct` — stinger điệu thắng khi trả lời đúng; chuyển lại nhạc điều tra ở chặng sau.
- `wrong` — stinger cảnh báo khi trả lời sai; giữ nhạc `answer` để chọn lại.
- `hint`, `paper`, `pin`, `stamp`, phòng chuông và foley hiện có vẫn hoạt động.
- Khi có giọng đọc, `musicMaster.gain` được hạ nhỏ (`duckMusic`) và khôi phục sau khi đọc xong; tắt âm thanh sẽ dừng nhạc, giọng và phòng chuông.
- Component `CaseInvestigation` hủy nhạc/giọng khi unmount.

## Tái sử dụng cho hồ sơ khác

```jsx
import CaseInvestigation from './CaseInvestigation.jsx';
import Case03Markup from './Case03Markup.jsx';
import { initCase03 } from './case03.js';

export default function Case03() {
  return <CaseInvestigation markup={Case03Markup} initCase={initCase03} />;
}
```

`initCase` được gọi sau khi DOM đã mount. Nếu hồ sơ khác dùng logic React hoàn toàn, có thể truyền một component `markup` không cần `initCase`; khung ngoài không giới hạn số chặng, số hồ sơ hay kiểu chứng cứ.
