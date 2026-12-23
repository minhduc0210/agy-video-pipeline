# EP04 Production Handoff — Helium vs Neon vs Carbon (Antigravity Test)

**Status:** COMPLETED (`ep04_final.mp4` rendered & merged: `06:57.60`, `1920x1080`, `30fps`)  
**Master Output:** `videos/ep04/ep04_final.mp4`  
**Base Script:** `videos/ep04/script_base.md`

---

## 1. Experiment Setup & Benchmark Results
Tested 3 Antigravity models on the **exact same prompt, engine (`styles/kurzgesagt-cosmos`), and 36s ElevenLabs demo voiceover** (`ep04_demo_voiceover.mp3`):

| Model | Tier | Execution Time | 5-Hour Quota Used | Weekly Quota Used | Visual & Animation Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Helium** | Free ($0) | **5m 10s** (`00:30 → 05:40`) | — | **20%** (`99% → 79%`) | Solid backgrounds & colors, but character frozen in 1 stiff pose with faint wireframe lines; no Earth cracks in Scene 4. |
| **Neon** | Pro | **7m 00s** (`00:18 → 07:18`) | **4%** (`90% → 86%`) | **2%** (`82% → 80%`) | **Sweet Spot / Winner.** Dynamic 5+ character poses, smooth vortex warping, tight audio beat sync, minimal quota burn. |
| **Carbon** | Pro | **15m 48s** (`00:17 → 16:05`) | **23%** (`85% → 62%`) | **5%** (`80% → 75%`) | 20+ poses, chapter title pills, synced subtitles, sharper multi-ring details—but ~6x Neon's session quota cost. |

---

## 2. Production Workflow & Assets
- **Voiceover (Narrator):** Generated per-batch with **Kokoro** (`brand/channel_voice.pt`, `speed=1.03`) via `videos/ep04/gen_voice_batch1.py` → `gen_voice_batch7.py`.
- **Screen Recordings:** Cleaned "Activate Windows" watermark using `#070707` overlay (`01_helium_execution_clean.mp4`, `03_neon_execution_clean.mp4`, `04_carbon_execuation_clean.mp4`).
- **Shared Media:** `assets/media/` (`antigravity-icon.svg`, `claude.svg`, `openai-chatgpt.svg`, `gemini.svg`, `elevenlabs-logo.svg`).
- **Engine:** HyperFrames (`--quality high` rendered per batch so state is never lost).

---

## 3. Batch Breakdown (7 Batches)
1. **Batch 1 (`25.0s`):** 3-way split-screen hook (first ~6–7s smooth playback + reverse), transitioning to Antigravity icon reveal.
2. **Batch 2 (`53.0s`):** Shared SVG assets (`Spaceman4.svg`, `coin.svg`, `earth.svg`), shared code-based animation engine (`settings-svgrepo-com.svg`), and ElevenLabs screen recording with synced waveform.
3. **Batch 3 (`80.0s`):** Helium Free tier walkthrough (`helium_exec.mp4`), zoomed frame checks, recolored SVG character extraction, and 20% weekly quota breakdown.
4. **Batch 4 (`73.5s`):** Neon Pro walkthrough (`03_neon_execution_clean.mp4`), planning box zoom, `140% 60%` demo zoom, and animated quota UI meter (`90% → 86%`, `82% → 80%`).
5. **Batch 5 (`73.0s`):** Carbon Pro walkthrough (`04_carbon_execuation_clean.mp4`), planning highlight, zoomed demo with red circles on title pills & bottom subtitles, and quota comparison vs Neon.
6. **Batch 6 (`77.0s`):** Head-to-head 36s ElevenLabs comparison (`ep04_demo_voiceover_90.mp3` at 90% volume; blurred `00:00` frame + centered model badges during `0s–11.2s` intro; 2s pause at `47.17s → 49.5s`) followed by Self-Grade vs Creator Grade.
7. **Batch 7 (`38.2s`):** Full-bleed Sweet Spot Radar Diagram (`SPEED · QUALITY · EFFICIENCY`), Antigravity Trending + Token Burn (`Claude`, `ChatGPT`, `Antigravity` icons) + `gemini_student.png` (`STUDENT → PRO`), YouTube Description UI (`antigravity-video-kit` & ElevenLabs links), and Subscribe click + Comment vote CTA.

---

## 4. Final Merge
- Script: `videos/ep04/merge_ep04.py`
- Merged all 7 high-quality renders using FFmpeg `xfade=transition=dissolve:duration=0.35` and `acrossfade=d=0.35:c1=tri:c2=tri` into `videos/ep04/ep04_final.mp4`.
