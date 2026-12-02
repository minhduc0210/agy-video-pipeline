# HyperFrames YouTube Studio

Automated faceless Tech & AI YouTube video production pipeline powered by **Google Antigravity**, **HyperFrames** (programmatic HTML/GSAP/Canvas video engine), and **local Kokoro TTS** (CPU).

## Visual Identity
- **Concept:** Light-Tech Blueprint + Antigravity HUD (`#F4F6F8` background, `#111827` text/borders, `#00A896` Electric Cyan accent, `#E11D48` Coral Red alerts).
- **Background:** Full-screen Antigravity Ripple Particle Canvas (4 Google Antigravity colors).
- **Mascot:** Minimalist Floating AI Bot with 10 Kaomoji LED expressions (`brand/ai_bot_expressions.md`).
- **Frame Rate:** `60fps` (`--quality draft` for previews, `--quality delivery` for final exports).

## Workspace Structure
- `brand/` — `BRAND_GUIDELINES.md`, `ai_bot_expressions.md`, `about_me/`, `build_channel_voice.py`
- `assets/sfx/` & `assets/media/` — Shared sound effects, icons, and reusable media
- `tools/` — YouTube research (`yt.py`), transcription, captioning, and HyperFrames `edit_kit/`
- `videos/<episode>/` — Self-contained folder per video (`script.md`, `audio.wav`, `index.html`, `draft.mp4`, `final.mp4`)

## New Machine Setup
See [SETUP_NEW_MACHINE.md](SETUP_NEW_MACHINE.md) to verify and install Node.js, FFmpeg, Python (`kokoro`, `soundfile`, `pedalboard`, `yt-dlp`), and HyperFrames.
