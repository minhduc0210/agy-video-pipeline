# Episode 3 (`ep03`) — Handoff Context (2026-12-16)

## 1. Tóm tắt quá trình thử nghiệm hôm nay (16/12/2026)

### A. Phân tích video mẫu Miko (`i6uMvou3VYI`) ở mật độ 3 fps
- Đã tách 24s đầu của `i6uMvou3VYI` ở mật độ **3 fps** (`0.33s/frame`) và đối chiếu với các clip Google Flow.
- **Kết luận:** Miko thực chất là **2D tách lớp + Limited Animation / Stop-motion** (giữ mặt đơ, thay dáng tay/chân giật cục, thêm Ghost Outline nét trắng, Impact Frame đen-trắng 1–2 frame, cắt siêu nhanh `1.0s–2.0s/shot`), **không phải** AI Video (vốn nội suy mượt 24fps).

### B. Các hướng đã test thử
1. **Google Flow + Dual Anchor (`assets/char_sheet.png` + `assets/bg_stadium.png`):**
   - Tạo được 3 clip (`clip1_wait.mp4`, `clip2_crouch.mp4`, `clip3_sprint.mp4`) đồng bộ nhân vật & bối cảnh rất tốt, ghép trong HyperFrames ổn, **nhưng**:
     - Không giống chất stop-motion/vẽ tay hỗn loạn của Miko (nghiêng về Anime/Sakuga mượt kiểu **TOI / IFNation**).
     - Dính **logo Gemini** ở góc dưới phải (nếu dùng phải crop/delogo).
2. **HyperFrames Stop-motion từ PNG tách nền (`char_sheet.png`):**
   - Thử dựng cảnh rơi từ vũ trụ xuống sân vận động ở 12fps, nhưng kéo cả tấm PNG nguyên khối khiến nhân vật và bối cảnh bị đơ cứng như cắt giấy -> **đã loại bỏ**.
3. **3D Toon-shaded + 2D-in-3D theo `cartoon-shorts-kit` (`videos/ep03/golem_prototype/`):**
   - Tech stack: **Remotion 4 + Three.js + React Three Fiber + `kit/ink.ts` (inverted-hull outline) + `kit/light.ts`**.
   - Đã dựng thử phân cảnh **`GolemField`** (`examples/pirate_ship/GolemField.tsx`, ảnh kết quả tại `out/golem_test.png`):
     - Đồng cỏ vàng 11,000 ngọn (`InstancedMesh`) đung đưa theo gió.
     - Cụm nhà làng, hàng rào gỗ, vách đá mờ trong sương hoàng hôn (`FogExp2`).
     - Golem khổng lồ bước nặng về phía làng + khói bụi 3D + rung camera nhẹ + nhân vật chính tí hon đứng trước.
   - **Đánh giá:** Hướng này **rất có triển vọng (khả thi)** để clone những phân cảnh ngắn chất lượng cao bằng 100% code, cần thảo luận thêm để chốt scope & workflow cho EP03.

## 2. Cấu trúc thư mục `videos/ep03/` hiện tại
- `assets/char_sheet.png`, `assets/bg_stadium.png`: 2 ảnh Anchor dùng cho Google Flow (nếu cần).
- `golem_prototype/`: Bộ prototype `cartoon-shorts-kit` đã lọc sạch `node_modules` & `public` nặng, gồm:
  - `kit/`, `checkers/`, `references/`, `scripts/fetch_assets.mjs`, `SKILL.md`
  - `examples/pirate_ship/GolemField.tsx` (cảnh Golem test) + `out/golem_test.png`

## 3. Cách chạy lại `GolemField` trên máy khác
```powershell
cd d:\agy-video-pipeline\videos\ep03\golem_prototype
npm install
npm run fetch-assets
npm run studio
```
Mở `http://localhost:3000` → chọn **`GolemField`** ở cột bên trái.

## 4. Việc cần chốt tiếp ở phiên sau
- Thảo luận & chốt hướng sản xuất chính thức cho **EP03**:
  - **Phương án 1:** Dùng stack **`cartoon-shorts-kit` (`Remotion + Three.js + kit/ink.ts`)** để clone một đoạn ngắn làm tutorial.
  - **Phương án 2:** Dùng **Google Flow (`char_sheet` + `bg_stadium`) + HyperFrames** theo style **TOI / IFNation**.
  - **Phương án 3:** Kết hợp hoặc chọn kịch bản cụ thể cho video đầu tiên của EP03.
