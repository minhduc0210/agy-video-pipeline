# EP02 Handoff — Map Shorts Tutorial (`ep02_map_tutorial`)
Updated: 2026-12-14

## Current State
- **Script & Voiceover:** `script.md`, `audio.wav` (281.00s), `subtitles.srt` (34 lines), `timestamps.json` are finalized.
- **Reusable Brand Modules:**
  - `brand/antigravity_bg.js` (4-color ripple canvas)
  - `brand/pip_float.js` (Zero-Gravity smooth perimeter floater for Pip)
- **Completed Batches (`batches/`):**
  - **Batch 2 (`batches/batch2.js`):** Setup & One-Skill Prompt (`48.23s – 105.63s` / `audio_batch2.wav` 57.4s) — **Approved**
  - **Batch 3 (`batches/batch3.js`):** Building Draft 1 (`106.53s – 127.28s` / `audio_batch3.wav` 20.75s) — **Approved**
  - **Batch 4 (`batches/batch4.js`):** Reality Check: Bug 1 (`128.18s – 178.15s` / `audio_batch4.wav` 49.98s) — **Approved**
  - **Batch 5 (`batches/batch5.js`):** Reality Check: Bug 2 & V2 (`179.05s – 221.58s` / `audio_batch5.wav` 42.53s) — **Approved**
  - **Batch 6 (`batches/batch6.js`):** Side-by-Side & Outro (`222.48s – 280.75s` / `audio_batch6.wav` 58.28s) — **Approved** (persistent bottom Disclaimer + updated `draft.mp4` with all 16 flags)

## Next Steps on Personal Machine
1. **Copy local `.mp4` assets** (not in Git due to `*.mp4` / 100MB GitHub limit):
   - `videos/ep02_map_tutorial/footage_processed/*.mp4`
   - `videos/ep02_map_tutorial/assets/original_short.mp4` & `assets/draft.mp4`
2. **Build Batch 1 (`01 // HOOK & PROOF`, `0.00s – 47.33s`)** using `original_short.mp4` + `draft.mp4` (4s teaser).
3. **Render each Batch (`1..6`)** to `.mp4` with its own `audio_batchX.wav`, then concat via FFmpeg into `final_ep02.mp4`.
