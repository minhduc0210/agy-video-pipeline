# Project Handoff & Current State Context

Updated: 2026-12-03

## 1. Brand & Technical Identity (Locked)
- **Channel:** Pip's AI Tips (Faceless Tech & AI channel, English, 16:9 `1920x1080`, `60fps`).
- **Concept:** Light-Tech Blueprint + Antigravity HUD (`#F4F6F8` background, `#111827` ink/borders, `#00A896` Electric Cyan accent, `#E11D48` Coral Red alerts).
- **Signature Background:** `brand/antigravity_bg.js` — Full-screen 4-color Google Antigravity Ripple Particle Canvas (`#4285F4`, `#EA4335`, `#FBBC05`, `#34A853`) + HUD Corner Brackets + Dynamic HUD Section Tag + 2px `#00A896` Progress Bar + subtle radial vignette.
- **Mascot:** **Pip** (Minimalist Floating AI Bot) with 10 Kaomoji LED expressions (`assets/mascot/pip_expressions.md`).
- **Voiceover:** Locked 4-voice Kokoro-82M blend in `brand/build_channel_voice.py` (`45% am_puck + 25% af_bella + 15% af_heart + 15% am_adam`, `speed=1.10`) → outputs `brand/channel_voice.pt`.
- **Production Rules:**
  - Always work in **Batches** (`Batch 1`, `Batch 2`, ...), `/grill-me` before coding, and never leave visuals static >2–3s.
  - No on-screen subtitles (use `subtitles.srt` / `timestamps.json` strictly for exact audio-visual sync).

## 2. Episode 01 (`videos/ep01_50_ai_videos_trap/`) — Current Progress
- **Topic:** *Why "50 AI Videos a Day" Tools Kill Your YouTube Channel* (~4m 12s, `251.65s`).
- **Script & Exact Timestamps:** `script.md`, `gen_voice.py`, `subtitles.srt` (50 lines), `timestamps.json`.
- **Completed:**
  - ✅ **Batch 1 (`01 // THE_TRAP`, 0:00.000 – 0:29.425):** Complete & approved (`batch1.html` / `index.html`). Includes `1-Click: 50 AI Videos` button, YouTube Dark Mode 6-card feed with 3 generated AI Slop thumbnails (`thumb_stoic.jpg`, `thumb_money.jpg`, `thumb_brain.jpg`), YouTube Studio `Upload videos` modal (`9.87s`), 3 red stamps (`0 VIEWS`, `NO REACH`, `$0 MONEY`), and Pip's debut intro (`18.22s`).
- **Next Up:**
  - ⏭️ **Batch 2 (`02 // STAYED_TO_WATCH`, 0:30.325 – 1:27.300):** Run `/grill-me` first, then build & render `batch2_draft.mp4`.
  - ⏭️ **Batches 3–6:** Continue batch-by-batch, then merge all batches onto the continuous Antigravity background for `final.mp4`.

## 3. Regenerate Voice & Batch 1 Video on a New Machine
```powershell
# 1. Rebuild locked Pip voice profile
python brand/build_channel_voice.py

# 2. Generate Episode 01 audio.wav + subtitles.srt + timestamps.json
python videos/ep01_50_ai_videos_trap/gen_voice.py

# 3. Render Batch 1 (29.5s, 60fps)
cd videos/ep01_50_ai_videos_trap
npx hyperframes render --fps 60 --quality draft -o batch1_draft.mp4
```
