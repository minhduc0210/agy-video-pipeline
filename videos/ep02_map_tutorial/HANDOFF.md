# Episode 2 (`ep02_map_tutorial`) — Handoff Context (2026-12-14)

## 1. Đã hoàn thành trong phiên tối 14/12
- **Batch 1 (`batch1.html`, `batches/batch1.js`):**
  - Hoàn thiện phần intro quay màn hình `@MAPFUSIONYT` (giữ `scale: 1` để không bị rung lắc, thêm hiệu ứng khoanh tròn 2 con số `13M` và `9.9M`).
  - Bổ sung phân cảnh so sánh 3 AI (`claude.svg`, `gemini.svg`, `openai-chatgpt.svg`) khen ngợi Antigravity & Gemini.
  - Đã render thành công ở chất lượng cao (`renders/batch1.mp4`, ~66.9s, 31.4 MB).
- **Batch 6 (`batch6.html`, `batches/batch6.js`):**
  - Cập nhật cảnh Call To Action cuối video: Pip to hơn ở giữa, hiệu ứng lắc lư nhẹ trước CTA và phấn khích (`#pip-excited-eyes`) khi thao tác.
  - Con trỏ chuột trắng (`#cursor-cta`) click nút Comment (hiện khung chat dấu `...` động kiểu Messenger `#comment-pop`) rồi di sang click nút Subscribe (đổi màu hồng `#EC4899` + pháo hoa `#sub-fw` rồi về xám `#F1F5F9`).
  - Đã render thành công ở chất lượng cao (`renders/batch6.mp4`, ~58.3s, 61.5 MB).
- **Lưu trữ:** Người dùng đã backup `renders/batch1.mp4` và `renders/batch6.mp4` lên Google Drive.

## 2. Vấn đề gặp phải & Việc cần làm tiếp trên máy kia
- **Batch 2 → Batch 5:** Trên máy này thiếu các file `batch2.html`–`batch5.html` gốc (chỉ có `batches/batch2.js`–`batch5.js` được commit trước đó). Đã thử dựng tạm `batch2.html`–`batch5.html` nhưng layout/CSS không khớp bản gốc nên video ghép bị lỗi ở đoạn batch 2–5 (đã xóa các file dựng tạm này để tránh ghi đè nhầm).
- **Việc cần làm trên máy kia:**
  1. `git pull` để lấy bản mới nhất của `batch1` và `batch6` + `HANDOFF.md`.
  2. Tải `batch1.mp4` và `batch6.mp4` từ Google Drive đặt vào `videos/ep02_map_tutorial/renders/`.
  3. Kiểm tra lại `batch2` → `batch5` trên máy kia, render ở `--quality high`:
     ```powershell
     npx hyperframes render . -o "renders/batch2.mp4" --quality high
     # tương tự cho batch3, batch4, batch5
     ```
  4. Ghép cả 6 batch thành `final_ep02.mp4` bằng FFmpeg (giữ audio riêng của từng batch):
     ```powershell
     ffmpeg -y -i renders/batch1.mp4 -i renders/batch2.mp4 -i renders/batch3.mp4 -i renders/batch4.mp4 -i renders/batch5.mp4 -i renders/batch6.mp4 -filter_complex "[0:v][0:a][1:v][1:a][2:v][2:a][3:v][3:a][4:v][4:a][5:v][5:a]concat=n=6:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k final_ep02.mp4
     ```
