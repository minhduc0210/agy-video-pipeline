# Brand Guidelines

## 1. Aspect Ratio & Resolution
- **Default Format:** 16:9 Landscape (`1920x1080`)
- **HyperFrames Init:** `npx hyperframes init . --resolution landscape`

## 2. Color Palette (High-Contrast Light)
- **Background:** Warm Off-White `#F8F7F2`
- **Primary Text:** Deep Charcoal `#1A1A1A`
- **Primary Accent:** Crimson `#C92A42`
- **Secondary Accent:** Teal `#0D9488`

## 3. Typography & Captions
- **Fonts:** Bold modern sans-serif (`Inter` / `Space Grotesk`)
- **Captions:** Word-by-word kinetic highlighting positioned within the safe zone.

## 4. Screen Recording Framing
- **Container:** Floating rounded browser window with subtle drop shadow and padded backdrop.
- **Motion:** Smooth ease-in-out zoom onto active clicks.

## 5. Audio & SFX Rules
- **Voiceover:** Locked Pip Kokoro TTS profile (`brand/channel_voice.pt`: `45% am_puck + 25% af_bella + 15% af_heart + 15% am_adam`, `speed=1.10`).
- **SFX:** Subtle UI clicks and whooshes (`assets/sfx/`), auto-ducked beneath the Kokoro voiceover.

## 6. Compliance & Monetization
- **Affiliate Disclosure:** Every tutorial mentioning affiliate tools (e.g., ElevenLabs) must include an explicit, legible on-screen affiliate disclosure banner during the call-to-action segment.

## 7. Production Rules & Corrections Log
- Always run `npx hyperframes check` before rendering.
- Render previews with `--quality draft` (`output/draft.mp4`) and final exports with `--quality delivery` (`output/final.mp4`) only after approval.
- **[2026-12-02] Video 2 Explainer Style (Locked):**
  - **SVG Mascot:** Include a simple 2D SVG character mascot with 3–4 poses (standing, pointing, waving) to act as the visual narrator.
  - **Neobrutalist / Comic Cards & Stickers:** Use 2–3px `#1A1A1A` borders with solid offset shadows (`4px 4px 0 #1A1A1A`) and rotated pill stickers (`CODE?!`, `FREE!`) for emphasis.
  - **Visual Metaphors:** Prefer visual metaphors (balance scales, menu cards, icebergs, terminal mockups) over plain text slides.
  - **Pacing (1–2s Rule):** Trigger a micro-animation or new visual element every 1–2 seconds so the screen never stays static.
  - **Mascot Animation Rule:** Mascot must have continuous idle breathing/head-sway and active lip-sync mouth movement during voiceover, never static.
  - **Brand Mascot (Minimalist Floating AI Bot — 10-Expression Kit):**
    - Sleek rounded-rectangle floating robot head (`rx="44"`) with thick `#1A1A1A` Neobrutalist border, soft floating shadow beneath, and a 5-bar animated voice waveform.
    - Uses 10 kaomoji LED eye expressions documented in `assets/mascot/pip_expressions.md` (`default`, `happy ^ ^`, `shocked O O`, `skeptical - -`, `excited ★ ★`, `thinking ? ?`, `stressed > <`, `sad T T`, `chill u u`, `error X X`).
  - **Frame Rate:** `60fps` for both `--quality draft` and `--quality delivery` (`--fps 60`).
  - **Background System (Antigravity Workspace Vibe):**
    - **Primary (Light):** Cool Light-Tech `#F4F6F8` with subtle Blueprint grid + **Antigravity HUD Corner Brackets `[ ]`**.
    - **Antigravity Ripple Particle Canvas (`[2026-12-02]` Locked):** Full-screen `1920x1080` HTML5 `<canvas>` dot-grid in subtle grey (`rgba(17, 24, 39, 0.14)`). An autonomous sweeping ripple zone (`dist < 420`) stretches dots into dashes and lights them up in the **4 Google Antigravity colors** (`#4285F4` Blue, `#EA4335` Red, `#FBBC05` Yellow, `#34A853` Green).
    - **HUD & Progress Details (`[2026-12-03]` Locked):** Dynamic top-left HUD section tag (`● AGY // 01_THE_TRAP`), 2px bottom progress bar in `#00A896`, and subtle radial corner vignette.
    - **Contrast (Dark):** Deep Charcoal `#18181B` with subtle dark dot-grid for emphasis, terminal/code, or head-to-head comparison scenes.
  - **3D & Three.js Rule (CPU Optimization):**
    - Use **SVG + CSS 3D (`perspective`, `rotateX/Y`) + GSAP** for 90% of scenes to keep 60fps CPU rendering fast.
    - Reserve **Three.js** (`three`) for short hero/intro highlights (3–5s) where genuine 3D objects/particles add high visual impact.
  - **Icons Rule (`[2026-12-04]` Locked):**
    - **Never use system Emojis** (`♻️`, `🗑️`, `📅`, `⚡`, etc.) in video HTML. Always use **Lucide SVG Icons** (`https://unpkg.com/lucide@latest`) for clean, uniform vector strokes.
  - **[2026-12-03] Motion & Visual Storytelling Rules (from `7Y656bMpANs` breakdown):**
    - **Node Diagrams & Connector Lines:** Connect related cards/steps with dashed or solid Blueprint connector lines and circular joint dots instead of leaving cards floating separately.
    - **Floating Headline (3–5 words max):** Keep on-screen headlines ultra-short (3–5 words, italicizing 1 key word for emphasis); never put full paragraphs on screen.
    - **Side-by-Side Comparison:** Place bad (`✕` red) vs. good (`✓` teal/green) frames side-by-side with a `→` arrow when contrasting workflows.
    - **Density Grid:** When illustrating large scale (e.g., 50 videos, 100 tools), show a dense grid of mini-cards before zooming into the key takeaway.
