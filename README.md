# DOSSIER · Hệ thống hồ sơ vụ án · React + Vite

Phiên bản ReactJS (Vite), bắt đầu từ `ho_so_vu_an_02.html`, nay có **trang danh mục chung**, hồ sơ **HS-02/2025 · Bí Mật Phòng Kín Biệt Thự Đồi Thông**, **HS-03/2025 · Chuyến Tàu Ma Đêm Sương Mù** và **HS-04/2025 · Bóng Ma Dưới Hầm Rượu Vang Cổ**. Giao diện và hành vi hồ sơ 2 không bị thay đổi; HS-03 dùng flow 3 chặng; HS-04 dùng **5 chặng + 5 tập hồ sơ**. Các hồ sơ dùng chung `CaseInvestigation`, `EndingScreen`, board, lightbox, verdict, NVR-04, tin nhắn; dữ liệu không trộn. File HTML gốc không bị thay đổi.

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

Kết quả production nằm trong thư mục `dist/ho_so_vu_an_02/`; app chung chứa cả hai hồ sơ. Nếu tách riêng build theo hồ sơ, dùng một `CASE_ID` riêng và output `dist/<CASE_ID>/`, ví dụ `dist/ho_so_vu_an_01/`, `dist/ho_so_vu_an_02/`, `dist/ho_so_vu_an_03/`, để tránh nhầm lẫn và không ghi đè hồ sơ khác.

## Trang chung + routes

- `#/` — `CaseCatalog`, danh sách hồ sơ; **Hồ sơ 02 + Hồ sơ 03 + Hồ sơ 04**; nhấn card mở đúng trải nghiệm.
- `#/ho-so-vu-an-2` — `Case02Markup` + `initCase02`.
- `#/ho-so-vu-an-3` — `Case03Markup` + `initCase03`.
- `#/ho-so-vu-an-4` — `Case04Markup` + `initCase04`.
- Alias được chấp nhận: `ho-so-vu-an-02`, `ho-so-vu-an-03`, `ho-so-vu-an-04`, `case-02`, `case-03`, `case-04`, `case-2`, `case-3`, `case-4`, `case4`.
- Hash router không cần server rewrite; production `server.mjs`, Vite dev/preview và Kiri đều chạy trực tiếp.
- CSS `caseCatalog.css`, `case3.css`, `case4.css`; trang chung không sửa nội dung CSS hồ sơ 2.

## Hồ sơ vụ án số 03

Nguồn nội dung:

```text
ho_so_vu_an/ho_so_vu_an_3/
├─ picture/                 # 13 ảnh JPG thật
└─ h_s_v_n_s_03_chuy...md   # plot, nhân vật, chứng cứ, câu hỏi
```

**Case:** HS-03/2025 · Chuyến Tàu Ma Đêm Sương Mù · Đà Lạt · nạn nhân Lê Hoàng Minh · bị can Đỗ Bảo Vy.

**3 chặng:**

1. Ngộ độc Cyanide phản ứng chậm + bẫy hẹn giờ; tử vong ~23:20; tiếng máy đánh chữ/đồng hồ 23:55 là hiệu ứng giả.
2. Camera NVR-04 kênh 2 + kênh 4 + Zalo/Messenger; lời khai **riêng từng người**; bác bỏ mâu thuẫn.
3. Viên nang Cyanide + sáp ong + Bluetooth + đá khô + AFIS + sáp bảo tồn + Ấn Ngọc Hoàng Triều giả; kết luận động cơ + hung thủ.

**Chặng mở đầu cho hồ sơ 3:** `phaseShift → phaseRing → NHẤC MÁY → phaseCall`; `callTranscript`, typewriter, **Nghe lại giọng báo án**, **Mở bàn chuyên án**, **Từ chối**, **Bỏ qua**; ring tone Web Audio; giọng `vi-VN`, ưu tiên Vietnamese Nam + fallback `/api/vietnamese-tts`; dọn dẹp khi unmount.

**Assets:** 13 JPG từ `picture/` được copy sang `public/case3/`, phục vụ `/case3/...`; output `dist/ho_so_vu_an_02/case3/`. Nguồn ảnh context `.png` trong markdown được map sang `.jpg` file thực tế.

**Màn kết riêng:** `EndingScreen` nhận props; HS-03 hiển thị bị can, cơ chế, động cơ, chuỗi chứng cứ, điểm, `3 / 3`, nút xem bản kết luận/chơi lại/đóng; `finalReportMask`, in A4.

## Hồ sơ vụ án số 04

Nguồn:

```text
ho_so_vu_an/ho_so_vu_an_4/
├─ bg4_winery.png
├─ char4_*.png
├─ cam4_*.png
├─ photo4_*.png
└─ h_s_v_n_s_04_....md
```

Nguồn có **15 ảnh PNG thật ngay trong thư mục gốc**, không có thư mục `picture/`. Tất cả đã copy sang `public/case4/`, phục vụ `/case4/...`; output `dist/ho_so_vu_an_02/case4/`.

**Case:** HS-04/2025 · Bóng Ma Dưới Hầm Rượu Vang Cổ · Château B'Lao · Bảo Lộc · Lâm Đồng · nạn nhân Trần Đại Nghĩa · kẻ thế thân Hoàng Quốc Việt · hung thủ chủ mưu Vũ Minh Khuê · **SIÊU KHÓ · ÁN LỒNG ÁN · HUNG THỦ KÉP**.

**5 chặng:**

1. `Sodium Fluoroacetate` không đủ; Nạn nhân nhổ + đập ly; cái chết thật là `Nitơ N₂`, thiếu Oxy; O₂ `20,9% → 4,2%`; tử vong ~`00:08`.
2. `Bypass Override` khí Nitơ + khóa hồi lưu + van xả từ Phòng Kỹ Thuật; Hầm số 03 khóa sinh trắc vẫn chết vì khí trơ; `BL-05/09`, Ảnh 2.
3. CAM-01 kênh 1 Việt; kênh 2 Lan; kênh 3 Khuê phòng kỹ thuật; kênh 4 Tùng; hình ảnh + nhật ký, không tự biết tên; `CAM-01`.
4. Zalo/Messenger `UFED-01`; nickname; Khuê gài Việt làm `kẻ thế thân`; `Sodium Fluoroacetate`; cung cấp + lộ vị trí; hủy báo cáo giải trình tự gen; bán `Saccharomyces B'Lao-75`; Khuê sát hại Nghĩa thay.
5. Ảnh 3/4/5 + `BL-10`; sợi lụa xanh ngọc; găng Nitrile + dầu van + cờ-lê; AFIS `12/12`; lọ Sodium Fluoroacetate của Việt; O₂ `4,2%`; tin nhắn + motive; khóa Khuê kép.

**5 tập:** HS-01 hiện trường/pháp y; HS-02 5 lời khai riêng + BL-08; HS-03 kỹ thuật; HS-04 camera + tin nhắn; HS-05 vi vết. **3 mâu thuẫn** ở BL-03 gốc được làm rõ/bác bỏ: Khuê `không bước phòng kỹ thuật`, Khuê `ly chưa vào dạ dày`, Việt `không liên quan ai`; nguồn thật không sửa lời khai sai.

**Màn kết `HS-04`:** `EndingScreen totalStages={5}`; `5 / 5`, bị can Vũ Minh Khuê + kẻ thế thân Hoàng Quốc Việt, cơ chế + motive + evidence; Bản Kết Luận A4 `BL-01–BL-10`, `CAM-01`, `UFED-01`, `ẢNH 01–05`; in + chơi lại + đóng. Màn mở đầu `phaseShift → phaseRing → NHẤC MÁY → phaseCall`, typewriter + giọng + ring + replay.

## Docker Compose · Kiri

Dự án có `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `server.mjs`. Image production không chỉ serve static: Node server phục vụ `dist/ho_so_vu_an_02`, ảnh, 6 file nhạc và endpoint `/api/vietnamese-tts`. Server lắng nghe `8080`, compose map `${APP_PORT:-8080}:8080`.

```bash
cd ho_so_vu_an_2/react-vite
kiri setup
kiri compose up --build -d
```

Trên Kiri cũng có thể dùng `docker compose up --build -d` sau khi Docker context `kiri` kết nối được `npipe:////./pipe/kiri`. Mở `http://localhost:8080` hoặc port `APP_PORT`. Kiểm tra:

```bash
kiri doctor
kiri compose ps
kiri compose logs -f app
```

Dừng:

```bash
kiri compose down
```

Chạy production server không qua container:

```powershell
npm run build
$env:PORT = '8080'
$env:HOST = '0.0.0.0'
node server.mjs
```

## Kiểm tra

```bash
npm run lint
```

## Cấu trúc

- `src/App.jsx` — ghép hồ sơ vào khung tái sử dụng.
- `src/CaseInvestigation.jsx` — component khung tái sử dụng cho nhiều hồ sơ; nhận `markup` và hàm `initCase`, hỗ trợ cleanup khi component unmount.
- `src/Case02Markup.jsx` — markup JSX của hồ sơ số 02, giữ nguyên `id`, `class`, inline style và nội dung.
- `src/EndingScreen.jsx` — màn kết riêng sau hoàn thành chặng 3; hiển thị kết quả, điểm, bị can, diễn biến, động cơ, chứng cứ; có **Xem bản kết luận**, **Chơi lại**, **Đóng**. Component nhận props để tái sử dụng cho hồ sơ khác.
- `src/case02Original.js` — luồng tương tác, dữ liệu vụ án, tài liệu, camera, lời khai và báo cáo của hồ sơ số 02.
- `src/case02.css` — toàn bộ CSS gốc; chỉ bổ sung kích thước cho `#root` của Vite.
- `public/case2/` — ảnh hiện trường, nhân vật, camera và vật chứng Hồ sơ 02; phục vụ `/case2/...`.
- `public/case3/` — ảnh hiện trường, nhân vật, camera và vật chứng Hồ sơ 03; phục vụ `/case3/...`.
- `public/music/` — nhạc; `public/favicon.svg`, `public/icons.svg` — icon chung.
- `vite.vietnameseTtsProxy.js` — proxy tiếng Việt `/api/vietnamese-tts` dùng cho Vite dev/preview.

## Giọng đọc tiếng Việt Nam

- Ưu tiên `SpeechSynthesisVoice` tiếng Việt (`vi`, `vi-VN`); ở trạng thái `Sĩ quan: Nam`, ưu tiên giọng **Nam** hoặc `male`, rồi mới chọn giọng Vietnamese khác.
- `SpeechSynthesisUtterance.lang` luôn là `vi-VN`; phần đọc được tách thành câu ngắn và giọng Nam dùng `pitch` thấp hơn.
- Nếu máy không có giọng Vietnamese Nam, app kiểm tra các giọng Vietnamese khác, rồi fallback sang **Vietnamese TTS tiếng Việt** qua `/api/vietnamese-tts`. Server cloud trả `audio/mpeg`; nếu Google TTS không kết nối hoặc `429`, Docker production fallback sang **`espeak-ng` Vietnamese offline** trả `audio/wav`, `vi`, `vi-VN`.
- Proxy server-side gọi nguồn Vietnamese `tl=vi`, trả `audio/mpeg`, cache một số đoạn ngắn. Nút **Thử giọng** ở màn hình mở đầu kiểm tra đường này.
- Khi triển khai production `dist/ho_so_vu_an_02/`, cần phơi một endpoint `/api/vietnamese-tts` tương đương hoặc proxy tới nguồn Vietnamese TTS; `vite preview` đã bật sẵn. Ứng dụng vẫn ưu tiên giọng tiếng Việt Nam có sẵn trên thiết bị trước khi dùng fallback.

## Âm nhạc & hiệu ứng

File nguồn nằm trong `music/`. Bản build copy chúng sang `public/music/`, phát qua `/music/...`, và output `dist/ho_so_vu_an_02/music/`. Tất cả luôn đi qua nút **ÂM THANH**.

| Phân đoạn | File | Chế độ phát | Âm lượng | Thời lượng khuyến nghị |
|---|---|---:|---:|---:|
| Vào đầu trò chơi (`introScreen1 → introScreen3`) | `bgm_intro.mp3` | Lặp lại | `55%`, hạ còn `16%` khi có giọng đọc | 1:30 – 2:00 |
| Lúc điều tra (bảng, CCTV, soi kính lúp) | `bgm_investigation.mp3` | Lặp lại | `38%` | 2:30 – 3:30 |
| Lúc chọn đáp án (đối chất & lineup nghi phạm) | `bgm_verdict.mp3` | Lặp lại | `50%` | 1:30 – 2:00 |
| Hoàn thành chặng (`✓ CHÍNH XÁC!`) | `sfx_stage_clear.mp3` | Phát 1 lần | `85%` | 5 – 8 giây |
| Chọn không chính xác (`✕ CHƯA CHÍNH XÁC`) | `sfx_stage_fail.mp3` | Phát 1 lần | `85%` | 4 – 6 giây |
| Kết thúc vụ án (Bản Kết Luận Điều Tra) | `bgm_ending.mp3` | Lặp lại | `55%` | 1:30 – 2:30 |

- Kênh nhạc nền `musicAudio`, kênh hiệu ứng `sfxAudio` và kênh giọng đọc `ttsAudio` tách biệt; `sfx_stage_clear` / `sfx_stage_fail` không bị `stopMusic` cắt ngang.
- `hint`, `paper`, `pin`, `stamp`, phòng chuông và foley được tổng hợp bằng Web Audio và vẫn hoạt động.
- Khi có giọng đọc, `duckMusic` hạ nhạc và khôi phục sau khi đọc xong; intro dùng `55% → 16%`. Các cảnh khác hạ nhẹ để không át giọng.
- Chuyển cảnh: `intro → investigation → answer → correct/wrong → investigation`, và `answer → correct → ending` khi hoàn tất vụ án. Chặng đúng trước khi kết thúc chuyển lại `investigation`. Sau chặng 3 đúng, `EndingScreen` mở trước Bản Kết Luận A4; nút **Xem bản kết luận** mở `finalReportMask`, không thay thế màn kết hay bản in.
- Tắt âm thanh sẽ dừng nhạc, SFX, giọng và phòng chuông. Bật lại khôi phục cảnh phù hợp. Component `CaseInvestigation` hủy nhạc/giọng/SFX khi unmount.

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
