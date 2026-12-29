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

### Batch 2: SETUP & REPO ANATOMY (`78.05s` — `speed=0.95`, `audio_batch2.wav`, `timestamps_batch2.json`)
- **Privacy Rule:** Do NOT show real Windows File Explorer for `D:\` (contains private projects). Recreate Windows 11 File Explorer (`Local Disk (D:)`) in HTML/CSS.
- **Architecture Rule:** Build `skills/`, `styles/`, `core/` 100% in code with custom animations (NO IDE sidebar recording).
- **Granular Phrase-by-Phrase Visual Plan (Synced to `timestamps_batch2.json`):**

| Time (78.05s audio) | Phrase (Voiceover) | Detailed Visual Plan |
| :--- | :--- | :--- |
| `0.00s – 2.35s` | *"Getting started takes **two minutes**."* | HUD `AGY // 02_SETUP_AND_ANATOMY` activates; kinetic `02:00` timer pops center-screen, then shrinks to corner as `02_git_clone.mp4` fades in. |
| `2.90s – 4.10s` | *"Click **Code** on GitHub,"* | `02_git_clone.mp4` (muted): pixel-exact zoom (`find_box.py`) onto green **`<> Code`** button + glowing ring + click pulse. |
| `4.10s – 5.90s` | *"copy the **HTTPS link**,"* | Dropdown opens → zoom onto HTTPS URL & copy icon; **`COPIED ✓`** toast pops on the word `link`. |
| `5.90s – 9.25s` | *"open your **terminal**, and run **`git clone`**."* | Smooth cut to terminal in `02_git_clone.mp4`; highlight **`git clone https://...`** command + clone progress bar (with `0.85s` breathing pause after). |
| `10.10s – 12.80s` | *"Don't have **Git** yet? Choose the **installer for your OS**."* | Crossfade (`0.22s`) to `03_git_download.mp4` (muted); highlight 3 OS pills (**macOS / Windows / Linux**). |
| `12.80s – 17.60s` | *"I'm on **Windows**, so I'll click **Git for Windows x64 Setup**,"* | Pixel-exact zoom onto **`64-bit Git for Windows Setup`** in `03_git_download.mp4` + red highlight circle + pointer arrow. |
| `17.60s – 20.60s` | *"**download** it, and click **Next** through the setup."* | Top-right download bar completes → pop-in compact wizard pills **`Next → Next → Finish ✓`** (with `0.85s` pause). |
| `21.45s – 25.00s` | *"Now open the **cloned folder** in **Antigravity IDE**—"* | Custom HTML/CSS **Windows 11 File Explorer (`Local Disk (D:)`)** clicking `explainer-video` → transitions cleanly to **Antigravity IDE** icon. |
| `25.00s – 27.20s` | *"—or **any editor** you like;"* | Two subtle pills slide out beside Antigravity: **`VS Code`** · **`Cursor`**. |
| `27.20s – 32.25s` | *"honestly, **Antigravity alone** is enough even if you've **never touched code**."* | Side pills retract; **Antigravity** scales up center with green badge **`NO CODING NEEDED ✓`**. |
| `33.00s – 36.20s` | *"Inside, the repo boils down to **three core folders**:"* | **100% Code-Animated Architecture:** Root `explainer-video/` branches into 3 sleek cards. |
| `36.20s – 38.20s` | *"**`skills`**, the **director's playbook**;"* | Card 1 **`skills/`** lights up + scales; director icon + tag **`SKILL.md · 5-Step Director`**. |
| `38.20s – 41.20s` | *"**`styles`**, **132 design rulebooks**;"* | Card 2 **`styles/`** lights up + counter **`132`** + 3 mini style preview cards (`Vox`, `Kurzgesagt`, `Fern`). |
| `41.20s – 49.17s` | *"and **`core`**, the **automated studio** handling **voiceovers**, **sound effects**, **overlap checks**, and **MP4 rendering**."* | Card 3 **`core/`** lights up; 4 icon chips pop in sequentially on exact words: **`Voiceovers (TTS)`** → **`14 Foley SFX`** → **`readcheck QA`** → **`FFmpeg MP4`**. |
| `49.88s – 54.40s` | *"To install everything, you can run **`npm install`** in the **terminal**—"* | Switch to `04_npm_i.mp4` (muted), zoom onto **`npm install`** command + **`OPTION 1: TERMINAL`** badge. |
| `54.40s – 59.48s` | *"—or just tell **Antigravity** to **install all required dependencies**."* | Crossfade to `05_install_by_antigravity.mp4` (muted), soft blur + clean prompt overlay **`"Install all required dependencies"`** + **`OPTION 2: 1 PROMPT`**. |
| `60.27s – 63.80s` | *"Watch what it does: it installs **`edge-tts`**,"* | `05_install_by_antigravity.mp4` speed-up; right-side QA checklist lights up row 1 **`✓ edge-tts installed`**. |
| `63.80s – 66.50s` | *"**verifies Python and FFmpeg**,"* | Checklist lights up row 2 **`✓ Python & FFmpeg verified`**. |
| `66.50s – 69.20s` | *"**runs the unit tests automatically**,"* | Checklist lights up row 3 **`✓ Unit tests passed (5/5, 12/12)`**. |
| `69.20s – 74.10s` | *"and even **flags a 12-second load timeout** on **`vox-halftone`** during **QA**."* | Checklist lights up row 4 amber warning **`⚠ 12s timeout flagged (vox-halftone)`** + subtle zoom onto QA log. |
| `74.95s – 78.05s` | *"**Setup done**—**zero paid API keys**."* | Checklist collapses into bold center card: **`SETUP COMPLETE ✓`** + green badge **`$0 PAID API KEYS`**. |

### Batch 3: 132 STYLES GALLERY (`/docs`) & TEST STYLE 1 — 2D (`vox-halftone`, ~7-min raw screen recording)
- **Gallery & Style Intro:** Start with the screen recording searching `vox` in the gallery search bar and clicking the demo video (speed-up + brief commentary on Vox's signature editorial/halftone look).
- **Prompt Overlay:** As typing starts, **blur the screen recording** and overlay a **condensed, clean, easy-to-read version of the prompt** (not the full wall of text). The narrator reads this short prompt—timed to finish right as typing completes and Enter is pressed.
- **Agent Execution (Speed-up + Real Insights):** Speed up the recording while the Agent thinks and executes, adding real insights based on what's on screen (how the Agent plans, checks frames thoroughly before final render, which is why execution takes longer). End the insight commentary right as the Agent finishes and outputs the result.
- **Result Reveal & Critique (Pass 1 — `out/test1_vox.mp4`):**
  - **What worked:** Vox color palette (`#183953`, `#E9DBBE`, `#FFDB26`), Georgia italic typography, paper-fold texture, audio/Foley, zero text overlap. Act 2 (`12% Car` vs `51%+ Rail`) and Act 3 (`Yamanote Loop` with real station names) are genuinely clear and informative.
  - **Critical flaw:** Acts 1, 4, and 5 are over-abstracted—jagged blocky coastline for Tokyo Bay, flat rectangles/dots instead of recognizable cars/streets for *Shako Shomeisho*, and abstract concentric circles at the end. Without narration, visuals alone don't carry the story.
  - **Root cause:** Unlike the repo's Vancouver demo (which embeds 4 real satellite/skyline JPEGs), a fresh pure-code prompt forces the AI to draw maps and architecture from scratch using basic Canvas primitives (`rect`, `circle`, `line`).
- **Pass 2 (`out/test1_vox_v2.mp4` — Huge Upgrade):**
  - **Major Improvements:**
    - **Act 4 (21–28s):** Transformed from flat boxes into recognizable bumper-to-bumper cars with red brake lights & highway signs (left) vs. a lively Tokyo street with crosswalks, trees, pedestrians, a highlighted off-street parking bay + checkmark for *Shako Shomeisho*, and a moving commuter train (right). Instantly readable even on mute.
    - **Act 5 (28–35s):** Replaced abstract circles with a crisp Vox-grade throughput comparison: `6 Lanes of Cars (~9,000 people/hour)` vs. `1 Tokyo Rail Track (50,000+ people/hour)` with animated human silhouette grids and a passing train.
    - **Act 1 (0–7s):** Smooth Bezier coastline, topographic contour lines, `Boso Peninsula` label, North arrow, and `0–50 km` scale bar.
  - **Remaining Limitations:** Act 1's coastline is still a stylized Bezier approximation, Act 3 (`YAMANOTE LOOP`) lacks a real street/map underlay (only a generic corner labeled `Tokyo Bay`), and Act 4 remains flat top-down 2D. **Key Insight:** Pure code alone cannot invent geographically accurate maps—you must supply real map images or GeoJSON coordinates (just like the repo's Vancouver demo embeds 4 real JPEGs).
  - **Takeaway:** Pass 1 ("1-prompt") feels like a rough draft (~5/10), but a single targeted critique prompt (Pass 2) jumps it to broadcast-usable ~8.5/10—proving you still need director-level prompting, not 1-click magic.

### Batch 4: TEST STYLE 2 — 3D (`fern-3d-crime-room`) [DONE & RENDERED · 60fps · high · 3m 14.7s]
- **Final Render:** `batches/batch_04/renders/batch_04_2026-12-29_17-20-12_c832b7d9c98d.mp4` (`126.8 MB`)
- **Final Visual Structure:**
  - **Scene 1 (2D → 3D Transition):** Shared object rendered first in flat 2D, then transitioning into a detailed multi-part 3D model when narration shifts to 3D.
  - **Scene 2 (Style Intro):** Animated `@fern-tv` YouTube Channel UI + Gallery UI.
  - **Scene 3 (Prompt & Execution):** Smooth bridge narration + pre-trimmed `20.1s` `exec_3d_p1.mp4` (fixed `00:57` loop stutter).
  - **Pass 1 (`out/test2_fern.mp4` — 35s, Real Critique):**
    - **What worked:** Strong Fern-style atmosphere—dark concrete museum room, amber spotlight, crimson laser grid, HUD timecode (`00:01:30:00`), distance ruler (`0.00 m -> 4.20 m`), and smooth transition to the overhead `FLOOR PLAN` in Act 5.
    - **Critical Flaws (Pure-Code 3D Limits):**
      1. **Broken stealth logic:** Captured at `00:03` of `test2_fern.mp4` with `+20% right, +10% down` zoom—the cyan security camera light cone sweeps almost the entire floor right over the pedestal, contradicting *"camera's blind spot"*.
      2. **Crude blocky character:** Stiff geometric boxes + white sphere with zero articulated arm/hand animation.
      3. **Physics / Clipping bugs:** At `20–21s`, thief clips straight through the closed glass case before it lifts; at `25–27s`, golden artifact floats into the chest and vanishes.
  - **Pass 2 (`out/test2_fern_v2.mp4` — Full 35s Playback with Original Audio + Critique):**
    - Played full 35s with original audio inside realistic YouTube Player UI, followed by Before/After Frame Inspector UI.
    - **What improved:** Narrowed cyan camera cone leaving a genuine dark blind spot; thief pauses safely until glass lifts; articulated arm reaches out and grabs the artifact.
    - **Closing Visual:** Rotating 3D showcase of the actual pure-code thief character standing upright with arms angled at 45° to illustrate *"the ceiling of pure code"*.

### Batch 5: HONEST VERDICT (~50–55s) [SCRIPT & VISUAL PLAN READY]
- **Narrative Flow:**
  1. **Scene 1 — The Good News:** 100% free, accessible to anyone with just an AI Agent, 132 styles ready to pick from (`GitHub MIT License UI` → `Antigravity Chat + Style Gallery Drawer UI`).
  2. **Scene 2 — The Reality Check:** Do NOT expect a publish-ready video from a single prompt—you must iterate back and forth like a real edit (`Antigravity Multi-Turn Chat + Git Diff Viewer UI`). Plus the 3D pure-code ceiling without real character rigs/models (`Three.js 3D Viewport Inspector UI`).
  3. **Scene 3 — Personal Scorecard (After Just 2 Prompts Each):**
     - **Style 1 (2D — `vox-halftone`):** **`7.5 / 10`** (pacing, typography, layout already close to a real YouTube explainer).
     - **Style 2 (3D — `fern-3d-crime-room`):** **`6.0 / 10`** (cool atmosphere & camera work for free code, but character animation still needs manual polish).
     - Presented in a **Side-by-Side Review / Benchmark Dashboard UI** with muted live loops of `test1_vox_v2.mp4` & `test2_fern_v2.mp4` and `TEST CONDITION: 2 PROMPTS PER STYLE`.
  4. **Scene 4 — Final Takeaway:** Won't replace a full-time motion designer overnight, but one of the best free starting points for Data Explainers, Tech Breakdowns, SaaS Demos, and 2D Faceless channels (`YouTube Studio Content Niche Matrix UI`).
- Full word-for-word Voiceover + Visual Plan is saved in `videos/ep05/script_base.md`.

### Batch 6: OUTRO & CTA (~25–30s)
- YouTube Description UI mockup (GitHub repo link, Git/Node links, ElevenLabs link).
- Subscribe button click + Comment CTA: *"Which of the 132 styles should I test next?"*

---

## 4. Production Rules & Current State (Updated 2026-12-29)
- **Visual Design Rule (STRICT — Permanent for EP05 & Future Videos):** Every scene that is NOT a screen recording MUST be presented through a **realistic software, website, IDE, or app UI** (e.g., YouTube Player, Blender Viewport, VS Code/Antigravity IDE, Gallery UI, GitHub) — NEVER plain text cards or generic icons ("AI slop"). Minimize floating annotation badges to keep frames clean.
- **Modular Per-Scene Audio Architecture:** Generate separate `.wav` files per scene via Kokoro (`brand/channel_voice.pt`, `speed=0.98`) so approved scenes are preserved untouched when editing other scenes.
- **Screen Recordings Audio:** All screen recordings contain background music—**MUST mute (`muted`) all screen-recording `<video>` clips** during editing. Full 35s Pass 2 demo playbacks inside the YouTube Player (`test1_vox_v2.mp4`, `test2_fern_v2.mp4`) keep their original audio.
- **Pixel-Exact Zoom & Highlight Workflow (`tools/find_box.py`):** Always use `python tools/find_box.py <video> <time> "<text>" --out-img <freeze.jpg>` (RapidOCR + 1700x900 freeze-frame) combined with **Solution C** (pre-trimmed FFmpeg clips instead of `data-trim-start`, linear continuity, slow Ken Burns drift on freeze-frames, and `0.22s–0.25s` crossfades). Convert animated `.webp` cards to `.mp4` for HyperFrames.
- **Render Rule:** Render each batch at `--fps 60 --quality high` immediately after approval so state is never lost, then merge all batches with FFmpeg `xfade=transition=dissolve:duration=0.35` + `acrossfade`.
- **Current Progress:**
  - **Raw Recordings (`videos/ep05/raw_recordings/`):** `01_github_repo.mp4` → `10_pass_two_style_2.mp4` (all 10 recordings ready).
  - **Demo Outputs (`videos/ep05/demos/`):** `test1_vox.mp4`, `test1_vox_v2.mp4`, `test2_fern.mp4`, `test2_fern_v2.mp4`.
  - **Batch 1:** **DONE & RENDERED** (`60fps · high` → `batches/batch_01/renders/batch_01_2026-12-28_17-08-48.mp4`, `39.8 MB · 43.5s`).
  - **Batch 2:** **DONE & RENDERED** (`60fps · high` · `78.05s`, completed on personal PC).
  - **Batch 3:** **DONE & RENDERED** (`60fps · high` → `batches/batch_03/renders/batch_03_2026-12-29_15-20-53_6c280e34ca85.mp4`, `77.2 MB · 166.0s`).
  - **Batch 4:** **DONE & RENDERED** (`60fps · high` → `batches/batch_04/renders/batch_04_2026-12-29_17-20-12_c832b7d9c98d.mp4`, `126.8 MB · 194.7s`).
  - **Next Step (on personal PC):** Pull latest `main`, confirm/generate modular Kokoro audio for **Batch 5** (`gen_voice_batch5.py`), build & render `batch_05` (`60fps · high`), then **Batch 6**, and finally merge all 6 batches into `videos/ep05/ep05_final.mp4`.
