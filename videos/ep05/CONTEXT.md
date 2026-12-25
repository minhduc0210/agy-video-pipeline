# EP05 Context & Production Plan

**Topic:** Testing the Viral 132-Style AI Video Repo (`doorlessai/explainer-video` — `d:\explainer-video`)  
**Core Positioning:** 100% honest, non-clickbait, real screen-recording workflow. Verify whether the repo delivers on its `README.md` promise (*"One prompt → 132 styles → 1080p MP4 at $0"*).  
**Script Mode:** **Dynamic / Flexible** (placeholders in Batches 3, 4, 5 depend on real test results).

---

## 1. Repo Investigation Findings (`d:\explainer-video`)
- **How it actually works:** Pure-code deterministic engine (`HTML5 Canvas / SVG / Three.js` driven by `t` via `seekTo(t)`). It does **NOT** clone a reference video file or provide a library of standalone 3D/SVG character assets; instead, AI reads `styles/<slug>/STYLE.md` + `demo/index.html` and writes code for a new topic.
- **Core Architecture (3 pillars for non-coders):**
  1. `skills/explainer-video/SKILL.md`: 5-step director workflow (style -> TTS/captions -> deterministic HTML -> `readcheck` QA -> FFmpeg MP4).
  2. `styles/` (132 templates across 8 categories): Visual rules + reference demos.
  3. `core/`: `edge-tts` (`tts_align.py`), 14 procedural Foley SFX, `-14 LUFS` mastering, `readcheck.mjs` (16:9 & 9:16 overlap/clipping QA), and headless Chrome (`playwright-core`) + FFmpeg renderer.
- **Gallery Preview:** `npm run gallery` → `http://127.0.0.1:4173/docs/index.html`.
- **Dependencies:** `npm i` installs `playwright-core` and `three`; rendering MP4 with audio also requires **FFmpeg** and **Python**.
- **Notable Catch:** `README.md` and `SKILL.md` include built-in upsell/fallback links to **Renoise AI** (for styles beyond pure code) and **OpenSpeaker** (for studio TTS).

---

## 2. Selected Test Styles (2 Contrasting Styles)
- **Style 1 (2D — Editorial Documentary):** `vox-halftone` (Inspired by `@Vox` — 12.7M subs)
  - **Topic:** *"Why Tokyo Has Almost Zero Traffic Jams — Despite 37 Million People"* (35s, 16:9, `out/test1_vox.mp4`)
- **Style 2 (3D — Isometric Crime Scene):** `fern-3d-crime-room` (Inspired by `@fern-tv` — 5.77M subs, 760M+ views)
  - **Topic:** *"The 90-Second Museum Heist: How One Open Vent Beat a $10M Laser Grid"* (35s, 16:9, `out/test2_fern.mp4`)

---

## 3. Dynamic 6-Batch Script Framework

### Batch 1: THE HOOK (~25–30s)
- GitHub screen recording: zoom **5.9k stars**, first commit (**Dec 4**).
- Rapid social comment cards (Reddit, Facebook, X, Instagram) showing community hype.
- Zoom **132 styles** & *"$0 AI bills · One prompt → 1080p MP4"* in `README.md` → pose the core question: *"Is it real or overhyped? Let's test it."*

### Batch 2: SETUP & REPO ANATOMY (~60–75s)
- Screen recording: Click **Code** → copy HTTPS → `git clone` in `D:\` (include brief Git install guide for beginners: *"Choose the installer for your OS—I'm on Windows, so I'll click Git for Windows / x64 Setup, download it, and click Next through the setup"*).
- **Important Visual Note (Privacy):** Do NOT show real Windows File Explorer for `D:\` (contains private projects). Recreate the Windows 11 File Explorer (`Local Disk (D:)`) UI in HTML/CSS inside Batch 2 (clean folder list showing `explainer-video` and safe folders) and animate opening `explainer-video`.
- Open in **Antigravity IDE** (*"I use Antigravity IDE, or if you don't know what a code editor is, Antigravity alone is enough"*).
- Visual breakdown of `skills/`, `styles/`, `core/`: **Build 100% in code with custom animations/graphics** (do NOT screen-record clicking sidebar folders—too small/blurry to read).
- Screen recording of both setup methods: `npm i` in terminal **and** asking Antigravity Agent to install all dependencies.

### Batch 3: 132 STYLES GALLERY (`/docs`) & TEST STYLE 1 — 2D (`vox-halftone`, ~7-min raw screen recording)
- **Gallery & Style Intro:** Start with the screen recording searching `vox` in the gallery search bar and clicking the demo video (speed-up + brief commentary on Vox's signature editorial/halftone look).
- **Prompt Overlay:** As typing starts, **blur the screen recording** and overlay a **condensed, clean, easy-to-read version of the prompt** (not the full wall of text). The narrator reads this short prompt—timed to finish right as typing completes and Enter is pressed.
- **Agent Execution (Speed-up + Real Insights):** Speed up the recording while the Agent thinks and executes, adding real insights based on what's on screen (how the Agent plans, checks frames thoroughly before final render, which is why execution takes longer). End the insight commentary right as the Agent finishes and outputs the result.
- **Result Reveal & Critique (Pass 1 — `out/test1_vox.mp4`):**
  - **What worked:** Vox color palette (`#183953`, `#E9DBBE`, `#FFDB26`), Georgia italic typography, paper-fold texture, audio/Foley, zero text overlap. Act 2 (`12% Car` vs `51%+ Rail`) and Act 3 (`Yamanote Loop` with real station names) are genuinely clear and informative.
  - **Critical flaw:** Acts 1, 4, and 5 are over-abstracted—jagged blocky coastline for Tokyo Bay, flat rectangles/dots instead of recognizable cars/streets for *Shako Shomeisho*, and abstract concentric circles at the end. Without narration, visuals alone don't carry the story.
  - **Root cause:** Unlike the repo's Vancouver demo (which embeds 4 real satellite/skyline JPEGs), a fresh pure-code prompt forces the AI to draw maps and architecture from scratch using basic Canvas primitives (`rect`, `circle`, `line`).
- **Pass 2 (Follow-up refinement):** `[TBD — test whether follow-up prompting fixes Acts 1, 4, 5]`

### Batch 4: TEST STYLE 2 — 3D (~85–100s)
- **Transition Hook:** `[PLACEHOLDER based on Batch 3 result]`
- Introduce `[STYLE_2_3D]` (why chosen, benchmark channels).
- **Real Screen Recording:**
  - *Pass 1 (1 prompt):* `[PLACEHOLDER: 3D lighting, camera, geometry issues]`
  - *Pass 2 (Fix prompt / compare with repo's `demo/index.html`):* `[PLACEHOLDER: Refined result]`
- **Short Verdict:** `[PLACEHOLDER]`

### Batch 5: HONEST VERDICT (~60–75s)
- Animated comparison: **README Promise vs. Screen Reality**.
- `[PLACEHOLDER: Synthesize real findings from Style 1 & Style 2]`
- What's genuinely great ($0 API, crisp 1080p text/charts, `readcheck` QA, 132 layout references) vs. realistic limits (still needs multi-turn prompting, pure code struggles with complex characters/footage—even `SKILL.md` admits this).

### Batch 6: OUTRO & CTA (~25–30s)
- YouTube Description UI mockup (GitHub repo link, Git/Node links, ElevenLabs link).
- Subscribe button click + Comment CTA: *"Which of the 132 styles should I test next?"*

---

## 4. Production Rules
- **Voiceover:** Kokoro (`brand/channel_voice.pt`, `speed=1.03`) per batch, synced to exact timestamps.
- **Screen Recordings Audio:** All screen recordings contain background music—**MUST mute (`muted`) all screen-recording `<video>` clips** during editing.
- **Render Rule:** Build and immediately render each batch at `--quality high` (`batch_01` → `batch_06`) so state is never lost, then merge with FFmpeg `dissolve` + `acrossfade`.
