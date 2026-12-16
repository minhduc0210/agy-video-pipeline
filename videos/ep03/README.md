# EP03 — Loose-Coupled Batch Architecture

## Rules (Learned from EP01 & EP02)
1. **One HTML + One JS per Batch:** Store each batch's standalone HTML in `batches/batchX.html` and timeline in `batches/batchX.js` (never overwrite a single `index.html` without saving the batch's own HTML!).
2. **Continuous Channel Background:** Every batch runs `antigravity_bg.js` with `BG_OFFSET = sum(previous_batch_durations)` so background particles flow seamlessly across cuts.
3. **Zero-Gravity Pip:** Every batch uses `pip_float.js` (`createPipFloater`) so Pip drifts organically along the outer margins.
4. **Per-Batch Audio Sync:** Slice `assets/audio_batchX.wav` from `audio.wav` using `timestamps.json`, render each batch to `output/batchX.mp4`, then concat with FFmpeg.
