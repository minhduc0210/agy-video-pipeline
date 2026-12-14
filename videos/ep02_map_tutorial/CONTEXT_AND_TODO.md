# Context Thay Đổi & Danh Sách Cần Check Lại
Cập nhật: 2026-12-08

---

## 1. Các thay đổi đã hoàn thành

### A. Episode 1 (`videos/ep01_50_ai_videos_trap/`)
- Hoàn thiện toàn bộ 6 batch (`batch1.html` → `batch6.html`), đồng bộ audio & hiệu ứng (bao gồm giao diện YouTube Desktop đầy đủ ở Batch 6, hàng 3 video cam kết, và Pip bay vòng quanh màn hình).
- Render và ghép nối hoàn chỉnh `ep01_final.mp4` (`04:07`, `1920x1080`) dùng audio riêng từng batch để đảm bảo sync 100%.
- Tạo thumbnail `thumbnail_ep01.png` (`1280x720`) + Title, Description, Timestamps, Tags.
- Dọn sạch 25 file/thư mục tạm, xóa toàn bộ `.mp4` nặng khỏi repo và thêm `*.mp4` vào `.gitignore` (chỉ giữ lại các file cốt lõi).

### B. Phân tích đối thủ & Định hướng Episode 2
- Bóc tách video tham chiếu `nkjOl_9gSwQ` (`28K views`, 41 contact sheets) và Shorts `@MAPFUSIONYT` (`0Cl_gPyA34M`, `~10M views`, 2 contact sheets) bằng `tools/yt.py watch`.
- Chốt hướng Episode 2: **Tutorial làm Map Animation kiểu `@MAPFUSIONYT` miễn phí 100% bằng Google Antigravity + nâng cấp với giọng kể chuyện ElevenLabs (để tránh bị quét reused/low-effort content và gắn link affiliate tự nhiên)**.

### C. Bản Demo Map Shorts (`videos/ep02_map_shorts_demo/`)
- **V1 (`index.html` ban đầu):** Bản đồ vệ tinh ESRI + MapLibre GL + GeoJSON biên giới các nước + khối 3D `fill-extrusion` (chưa có cờ).
- **V2 (`v2_flags.html` & `index.html` hiện tại):**
  - Nạp 14 lá cờ thật (`flags/*.png`: `irn`, `ach`, `prt`, `prte`, `kaz`, `kaze`, `tha`, `siam`, `khm`, `khme`, `syr`, `umy`, `bra`, `brae`).
  - Dùng `<canvas id="flag-overlay">` + `ctx.clip()` để vẽ **đúng 1 lá cờ duy nhất** căn giữa tâm lãnh thổ (sửa lỗi lặp gạch `fill-pattern` và bỏ 2 lớp viền thừa).
  - Sửa lãnh thổ **Khmer Empire** (bỏ Việt Nam) và **Portuguese Empire** (`PRT, BRA, AGO, MOZ, IND, MYS` + camera lia từ Nam Mỹ sang Châu Á).
  - Thêm hiệu ứng **aura farming** (nháy sáng `#aura-flash` + rung giật màn hình `auraHit`) ở cả 7 nhịp chuyển sang đế chế.

### D. Kịch bản & Audio Episode 2 (`videos/ep02_map_tutorial/`)
- Viết kịch bản hoàn chỉnh [script.md](file:///d:/agy-video-pipeline/videos/ep02_map_tutorial/script.md) (~930 từ, đã kèm Disclaimer về bản đồ/cờ lịch sử).
- Tạo giọng đọc Kokoro TTS: [audio.wav](file:///d:/agy-video-pipeline/videos/ep02_map_tutorial/audio.wav) (**518.52s = 8 phút 38 giây**), [subtitles.srt](file:///d:/agy-video-pipeline/videos/ep02_map_tutorial/subtitles.srt), [timestamps.json](file:///d:/agy-video-pipeline/videos/ep02_map_tutorial/timestamps.json).
- Tạo [HANDOFF.md](file:///d:/agy-video-pipeline/videos/ep02_map_tutorial/HANDOFF.md) trong `ep02_map_tutorial/` (đã xóa `HANDOFF.md` ở root).

---

## 2. Những thứ chưa làm (Pending)
1. **Viết file `map_animation_skill.md` + Starter Prompt** để bạn tải lên trang Notion (có gắn link affiliate ElevenLabs).
2. **Quay 3 clip màn hình thật** lưu vào `videos/ep02_map_tutorial/footage/`:
   - Clip 1 (`~63s`): Kênh `@MAPFUSIONYT` & Short 10M views.
   - Clip 2 (`~91s`): Tạo folder trên Antigravity, cài HyperFrames, mở Notion kéo `map_animation_skill.md` vào.
   - Clip 3 (`~167s`): Chạy prompt V1 → thêm `/flags` gặp lỗi nhân bản cờ/2 viền → sửa thành V2.
3. **Tạo đoạn Audio Demo ElevenLabs (Before vs. After)** cho Phần 04 (`334.4s → 429.6s`) để người xem nghe sự khác biệt giữa bản không lời và bản có giọng kể chuyện ElevenLabs.
4. **Dựng & Render Episode 2 (`ep02_map_tutorial`)** trên HyperFrames + làm Thumbnail & Title/Description/Tags cho EP02.

---

## 3. Những thứ cần Confirm / Check lại
- [ ] **Quay bản V1 trước khi quay V2:** Hiện tại `ep02_map_shorts_demo/index.html` đang là **V2**. Nếu bạn chưa quay màn hình bản **V1** (chỉ có khối màu 3D, chưa có cờ) thì cần khôi phục tạm V1 để quay Clip 3 cho đúng mạch *"từ V1 lỗi → sửa sang V2"*.
- [ ] **Độ dài `audio.wav` (`8m 38s`):** Đã dài hơn mục tiêu 6 phút (`518.52s`), cần check lại xem có đoạn nào muốn cắt ngắn bớt không trước khi quay màn hình theo Shot List.
- [ ] **Kiểm tra lại bản đồ & cờ V2 trên HyperFrames Studio** (`http://localhost:3002/#project/ep02_map_shorts_demo`) trên máy mới xem 14 lá cờ load đủ hết chưa và nhịp `auraHit` đã ưng ý chưa.
- [ ] **Link Notion & Link Affiliate ElevenLabs:** Xác nhận link Notion chính thức để chèn vào Description và CTA cuối video EP02.
