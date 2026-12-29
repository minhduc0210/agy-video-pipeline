# EP05 Script Base — Testing the Viral 132-Style AI Video Repo (`explainer-video`)

> **Target Length:** ~6.5 – 7.5 minutes (`6 batches`)  
> **Tone:** Honest, practical, zero-hype, real screen recordings (no fake UI, no clickbait).  
> **Audio Rule:** All screen recordings MUST be `muted`; narrator uses Kokoro (`brand/channel_voice.pt`).

---

## Batch 1: THE HOOK (~42s)
**Visual Plan (Sentence-by-Sentence Sync to `01_github_repo.mp4` — muted + `#0d1117` bottom-right watermark cover):**
1. ***"This GitHub repo racked up nearly six thousand stars in just three weeks—"***
   - Start `01_github_repo.mp4` at `00:05` (repo main page). Smoothly zoom into the top-right header (`Star 5.9k`) and draw a glowing red/gold highlight ring + pulse around **`5.9k`**, with a bold kinetic counter callout **`5,900+ STARS`**.
2. ***"—look at the first commit, December fourth."***
   - Speed up `01_github_repo.mp4` (`4x`) through `00:14 → 00:23` (clicking `52 Commits` and scrolling to the bottom), then snap back to `1.0x` at `00:23` (`Commits on Dec 4, 2026`). Zoom into the bottom-left commit date and circle **`Commits on Dec 4, 2026`** with a **`ONLY 3 WEEKS OLD`** stamp.
3. ***"Right now, YouTube and TikTok creators are passing it around like someone finally leaked a free infinite-content cheat code."***
   - Blur & darken the GitHub background (`brightness(0.35) blur(8px)`). Rapidly pop in 4 realistic social media comment cards (Reddit, X/Twitter, Facebook, Instagram) in a staggered cascade with punchy `pop`/`whoosh` SFX—quoting creators hyping *"100+ free YouTube styles"* and *"infinite viral Shorts"*.
4. ***"And honestly, the pitch is seductive: one hundred thirty-two viral styles—from Vox and Kurzgesagt to Fern—generated in pure code, with one prompt, for zero dollars."***
   - Clear blur and jump `01_github_repo.mp4` to `00:49` (`Full Catalog — 132 Styles Across 8 Collections`): zoom and highlight **`132 Styles`**, then cut to `00:42–00:44` scrolling past the **Vox**, **Kurzgesagt**, and **Fern** style cards, and finally zoom onto `00:40` (`Why Explainer Video?` table) circling **`$0 API bills`** & **`1 prompt`**.
5. ***"Basically, it makes it sound like you can replace an entire editing team with one Enter key."***
   - Play `01_github_repo.mp4` (`00:34–00:39` trailer preview) dimmed slightly in the background while a clean split graphic pops over it: an **After Effects / Premiere timeline** icon crossed out by a single **`ENTER ↵`** keycap.
6. ***"Sounds great—except when something on the internet looks this easy, there's usually a catch."***
   - Subtle amber warning scanline sweep across the `README.md` screen; a magnifying glass highlights the fine print on the README text.
7. ***"So I installed it for real, recorded every step, and tested both 2D and 3D to see what actually works."***
   - Crisp 2-panel preview flash (`test1_vox_v2.mp4` 2D vs. `test2_fern_v2.mp4` 3D) framed side-by-side with a **`REAL TEST · NO HYPE`** HUD badge, transitioning cleanly into Batch 2.

**Voiceover:**
> *"This GitHub repo racked up nearly six thousand stars in just three weeks—look at the first commit, December fourth. Right now, YouTube and TikTok creators are sharing it everywhere. And honestly, the pitch is hard to ignore: one hundred thirty-two viral styles—from Vox and Kurzgesagt to Fern—built in pure code, with one prompt, for zero dollars. Basically, it makes it sound like you can replace an entire editing team with one Enter key. Sounds great—except when something on the internet looks this easy, there's usually a catch. So I installed it for real, recorded every step, and tested both 2D and 3D to see what actually works."*

---

## Batch 2: SETUP & REPO ANATOMY (`78.05s` — `speed=0.95`, `audio_batch2.wav`, `timestamps_batch2.json`)
**Visual Plan (Phrase-by-Phrase Sync to `timestamps_batch2.json` — all screen recordings `muted`):**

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

**Voiceover:**
> *"Getting started takes two minutes. Click Code on GitHub, copy the HTTPS link, open your terminal, and run `git clone`. Don't have Git yet? Choose the installer for your OS—I'm on Windows, so I'll click Git for Windows x64 Setup, download it, and click Next through the setup. Now open the cloned folder in Antigravity IDE—or any editor you like; honestly, Antigravity alone is enough even if you've never touched code. Inside, the repo boils down to three core folders: `skills`, the director's playbook; `styles`, one hundred thirty-two design rulebooks; and `core`, the automated studio handling voiceovers, sound effects, overlap checks, and MP4 rendering. To install everything, you can run `npm install` in the terminal—or just tell Antigravity to install all required dependencies. Watch what it does: it installs `edge-tts`, verifies Python and FFmpeg, runs the unit tests automatically, and even flags a 12-second load timeout on `vox-halftone` during QA. Setup done—zero paid API keys."*

---

## Batch 3: GALLERY (`/docs`) & STYLE 1 — 2D (`vox-halftone`)
**Visual Plan (Phrase-by-Phrase — all screen recordings `muted`):**

| Phrase (Voiceover) | Detailed Visual Plan |
| :--- | :--- |
| *"Before picking a style, you can browse **all 132 templates** organized into **eight categories**—"* | `06_gallery_view.mp4` (muted): HUD `AGY // 03_GALLERY_&_2D_TEST` activates; zoom onto `132` badge + animated category strip flashing **1 → 8**. |
| *"—from **SaaS launches** and **viral Shorts** to **True Crime** and **global maps**—"* | 4 category icon pills pop in sequentially on exact words: **`SaaS Launches`** → **`Viral Shorts`** → **`True Crime`** → **`Global Maps`**. |
| *"—or ask **Antigravity** to launch the **live gallery**."* | `06_gallery_view.mp4` speed-up showing Antigravity returning clickable `http://127.0.0.1:4173/docs/index.html` → browser opens live gallery grid. |
| *"Here's the **first thing to know**: this repo **doesn't clone** an existing video,"* | **Code-Animated Diagram:** Reference MP4 icon + `CLONE` arrow gets crossed out with red **`✕ NO VIDEO CLONING`**. |
| *"and it **doesn't ship** with a library of **pre-made characters**."* | Empty asset folder icon with **`✕ NO CHARACTER LIBRARY`** stamp. |
| *"Instead, AI reads a style's **rulebook** and **writes code from scratch** for your topic."* | `STYLE.md` icon → flows into **`Canvas / SVG Code`** block → renders a fresh scene (`✓ GENERATED FROM SCRATCH`). |
| *"Let's test **`vox-halftone`**—inspired by **Vox's 12-million-sub editorial style**—"* | `07_style_vox_first_prompt.mp4` (muted): search **`vox`** in gallery search bar → click `vox-halftone` card → preview Vancouver demo + **`12.7M SUBS`** badge. |
| *"—on a **35-second explainer** about **Tokyo's zero traffic jams**."* | Clean title card slides over dimmed preview: **`35s TEST · WHY TOKYO HAS ZERO TRAFFIC`**. |
| *"I'm feeding it a **clean prompt** telling it to follow the **Vox palette**, **write the script**, **sync TTS**, **run `readcheck`**, and **render**."* | Blur `07_style_vox_first_prompt.mp4` as typing starts; overlay **condensed readable prompt card**; 4 checklist chips light up on exact words (**`Vox Palette`** → **`Script + TTS`** → **`readcheck`** → **`Render`**), finishing right as Enter is pressed. |
| *"While **Antigravity works**, notice how **thorough** it is: it builds **audio alignment** first, checks **text overlaps** automatically, and only then **renders the MP4**."* | Speed-up `07_style_vox_first_prompt.mp4` execution; right-side live progress tracker lights up: **`1. tts_align.py ✓`** → **`2. readcheck.mjs ✓`** → **`3. build-film.mjs ✓`**. |
| *"Here's **Pass 1**."* | Zoom into the **demo video player on the right side** (`test1_vox.mp4` plays). |
| *"The **colors**, **typography**, and **`Yamanote Loop`** chart look **great**—"* | Highlight green checkmarks over Act 2 (`12%` vs `51%+`) and Act 3 (`YAMANOTE LOOP` with station tags). |
| *"—but look at **Acts 1, 4, and 5**: **jagged coastlines**, **flat rectangles** instead of cars, and **abstract circles** that mean nothing without narration."* | Cut/freeze onto the 3 flaws with red callout rings: **`Jagged Coastline`** (Act 1) → **`Flat Rectangles`** (Act 4) → **`Abstract Circles`** (Act 5). |
| *"That's the **pure-code trap**."* | Bold amber stamp **`PURE-CODE TRAP ⚠`** slams center-screen. |
| *"So I ran **one follow-up prompt** telling it **exactly what to fix**."* | `08_pass_two_style_1.mp4` (muted): blur screen + overlay condensed **Pass 2 Fix Prompt** (`Fix Acts 1, 4 & 5`), speed-up execution. |
| *"Look at **Pass 2**: **real traffic with brake lights**, a **Tokyo street** with **crosswalks and parking bays**, and a crisp **9,000 vs 50,000** chart."* | Zoom into `test1_vox_v2.mp4`: side-by-side **Before vs. After** flash on Act 4 (cars + *Shako Shomeisho* street) and Act 5 (`~9,000` vs `50,000+` people/hr). |
| *"Still, **pure code can't invent real geography**—look at the **Yamanote Loop** with **no actual street map** underneath."* | Freeze Act 3 (`YAMANOTE LOOP`) + red dashed box around empty background: **`NO REAL MAP UNDERLAY`**. |
| *"Without supplying **real map images**, you **hit a ceiling**."* | Clean verdict bar: **`PASS 1: 5/10 → PASS 2: 8.5/10`** + **`NEEDS REAL MAP ASSETS`**. |

**Voiceover:**
> *"Before picking a style, you can browse all one hundred thirty-two templates organized into eight categories—from SaaS launches and viral Shorts to True Crime and global maps—or ask Antigravity to launch the live gallery. Here's the first thing to know: this repo doesn't take an existing video and clone it, and it doesn't ship with a library of pre-made characters. Instead, AI reads a style's rulebook and writes code from scratch for your topic. Let's test `vox-halftone`—inspired by Vox's twelve-million-sub editorial style—on a thirty-five-second explainer about Tokyo's zero traffic jams. I'm feeding it a clean prompt telling it to follow the Vox palette, write the script, sync TTS, run `readcheck`, and render. While Antigravity works, notice how thorough it is: it builds audio alignment first, checks text overlaps automatically, and only then renders the MP4. Here's Pass 1. The colors, typography, and `Yamanote Loop` chart look great—but look at Acts 1, 4, and 5: jagged blocky coastlines, flat rectangles instead of cars, and abstract circles that mean nothing without narration. That's the pure-code trap. So I ran one follow-up prompt telling it exactly what to fix. Look at Pass 2: real traffic with brake lights, a Tokyo street with crosswalks and parking bays, and a crisp `9,000` versus `50,000` people-per-hour chart. Still, pure code can't invent real geography—look at the Yamanote Loop with no actual street map underneath. Without supplying real map images, you hit a ceiling."*

---

## Batch 4: STYLE 2 — 3D (`fern-3d-crime-room` — Core 3D Reality Test) [DONE & RENDERED · 60fps · high · 3m 14.7s]
**Final Render:** `batches/batch_04/renders/batch_04_2026-12-29_17-20-12_c832b7d9c98d.mp4` (`126.8 MB`)
**Key Final Visual Enhancements Applied:**
- **Scene 1 (2D → 3D Transition):** Shared object represented first in crisp 2D flat geometry, then transforming into a detailed, multi-layered 3D architectural/geometric model when narration shifts to 3D.
- **Scene 2 (Style Intro):** Animated `@fern-tv` YouTube channel & Gallery UI with live motion and hover/click states.
- **Scene 3 (Prompt & Execution):** Added smooth bridge narration + pre-trimmed `20.1s` `exec_3d_p1.mp4` (no loop stutter).
- **Scene 5 (Pass 1 Critique):** Used `00:03` frame of `test2_fern.mp4` for the camera blind-spot critique, zooming `+20% right, +10% down` from center to clearly show the oversized cyan floor sweep.
- **Scene 7 (Pass 2 Full Playback & Critique):** Full 35s `test2_fern_v2.mp4` with original audio inside YouTube Player UI, followed by Before/After Frame Inspector, ending on a rotating 3D showcase of the actual pure-code thief character standing upright with arms angled at 45° to illustrate *"the ceiling of pure code"*.

**Visual Plan (Phrase-by-Phrase — Real Software/Web UIs Only, Minimal Badges, All Screen Recordings `muted`):**

| Phrase (Voiceover) | Detailed Visual Plan |
| :--- | :--- |
| *"2D editorial graphics worked well once we gave clear direction—because Canvas excels at typography, charts, and flat motion."* | Clean split transition: left side shows the finished `test1_vox_v2.mp4` YouTube frame sliding out, fading into a **3D Coordinate Grid**. |
| *"Now comes the real test that everyone actually cares about: **3D**."* | Full-screen **Blender 3D Viewport UI** (dark grey viewport, top menu `Layout · Modeling · Shading · Animation`, right-hand Scene Outliner & Properties panel) fades in. |
| *"Usually, building a 3D documentary means opening **Blender**, rigging characters, setting volumetric lights, and waiting hours to render."* | Inside the **Blender UI**, highlight the Scene Outliner (`Camera`, `Spotlight`, `Rig_Character`, `Render Engine: Cycles`) with a render progress bar crawling slowly. |
| *"Can pure **Three.js code** inside Antigravity pull off **Fern's** signature dark isometric crime style—with zero Blender?"* | Smooth transition from Blender UI to a realistic **YouTube Channel Page for `@fern-tv`** (`5.77M subscribers · 760M+ views`, dark crime thumbnails) → cursor clicks into the **Explainer Video Gallery** on **`fern-3d-crime-room`**. |
| *"For this test, I gave it a completely fresh thirty-five-second heist story: a thief dropping through an unlocked ceiling vent to beat a ten-million-dollar laser grid."* | Inside the Gallery preview window, **`card_fern-3d-crime-room.jpg`** opens cleanly with the mission brief typed directly in the gallery's description pane. |
| *"Same workflow: write the narration, sync the audio, build the Three.js scene, run `readcheck`, and render."* | `09_first_prompt_style_2.mp4` (muted) blurred behind a clean **Antigravity Chat Input UI** showing the condensed 3D prompt, then unblurs into speed-up execution as Three.js builds the scene. |
| *"Here's **Pass 1**."* | Realistic **YouTube Player UI** opens playing `test2_fern.mp4` (`Pass 1 · 1-Prompt Three.js`). |
| *"Honestly, the opening second looks impressive. The dark concrete room, amber pedestal light, crimson lasers, and overhead floor plan prove Three.js can nail static mood and lighting."* | Video plays smoothly through Act 1 (`0–7s`) and jumps briefly to Act 5 (`29s` overhead floor plan) inside the YouTube Player. |
| *"Here's the catch: once objects have to **move and interact** in 3D space, pure code starts breaking down in three obvious ways."* | YouTube Player pauses; transitions into an **NLE / Frame Inspector UI** (dark video review interface with frame counter & timeline scrubber). |
| *"First, look at the **cyan security camera cone**—it sweeps almost the entire floor right over the pedestal, completely contradicting the 'blind spot' narration."* | Frame Inspector scrubs to `00:12` of `test2_fern.mp4`; clean red outline highlights the oversized cyan cone hitting the pedestal. |
| *"Second, the thief is built from **stiff geometric boxes**, and at twenty seconds, **clips straight through the closed glass case** before it even lifts."* | Frame Inspector scrubs to `00:20.5` and zooms into the thief's legs intersecting the glass wall. |
| *"Third, when it's time to steal the artifact, there's **no hand grab**—the gold object just floats into his chest and vanishes."* | Frame Inspector scrubs to `00:26` and zooms into the artifact disappearing into the torso. |
| *"This is why one-click 3D tutorials are misleading. You have to act like a real 3D director and debug the physics."* | `10_pass_two_style_2.mp4` (muted) fades in behind a clean **Antigravity Follow-up Prompt UI** listing the 3 exact physics/logic fixes (`Narrow camera cone`, `Wait for glass lift`, `Articulated arm grab`), then speeds up execution. |
| *"Now watch the **full 35-second Pass 2** with its original audio."* | Realistic **YouTube Player UI** plays **full 35s `test2_fern_v2.mp4` with original audio** (`1.0x`, red progress bar `0% → 100%`). |
| *"That's a massive jump in logic. The camera cone now hugs the outer corridor leaving a genuine dark blind spot, the thief pauses safely until the glass lifts, and an articulated arm actually reaches out to grab the artifact."* | **Before vs. After Frame Inspector UI** cleanly compares Pass 1 vs. Pass 2 on those 3 exact moments (`00:12`, `00:21`, `00:25`). |
| *"Still, notice the ceiling of pure code: the character remains stylized geometric blocks—great for isometric diagrams and crime reconstructions, but it won't replace organic Blender character animation anytime soon."* | Split **Three.js Viewport vs. Blender Character Rig** comparison closing cleanly into Batch 5. |

**Voiceover:**
> *"2D editorial graphics worked well once we gave clear direction—because Canvas excels at typography, charts, and flat motion. Now comes the real test that everyone actually cares about: 3D. Usually, building a 3D documentary means opening Blender, rigging characters, setting volumetric lights, and waiting hours to render. Can pure Three.js code inside Antigravity pull off Fern's signature dark isometric crime style—with zero Blender? For this test, I gave it a completely fresh thirty-five-second heist story: a thief dropping through an unlocked ceiling vent to beat a ten-million-dollar laser grid. Same workflow: write the narration, sync the audio, build the Three.js scene, run readcheck, and render. Here's Pass 1. Honestly, the opening second looks impressive. The dark concrete room, amber pedestal light, crimson lasers, and overhead floor plan prove Three.js can nail static mood and lighting. Here's the catch: once objects have to move and interact in 3D space, pure code starts breaking down in three obvious ways. First, look at the cyan security camera cone—it sweeps almost the entire floor right over the pedestal, completely contradicting the 'blind spot' narration. Second, the thief is built from stiff geometric boxes, and at twenty seconds, clips straight through the closed glass case before it even lifts. Third, when it's time to steal the artifact, there's no hand grab—the gold object just floats into his chest and vanishes. This is why one-click 3D tutorials are misleading. You have to act like a real 3D director and debug the physics. Now watch the full 35-second Pass 2 with its original audio. [35s FULL PLAYBACK] That's a massive jump in logic. The camera cone now hugs the outer corridor leaving a genuine dark blind spot, the thief pauses safely until the glass lifts, and an articulated arm actually reaches out to grab the artifact. Still, notice the ceiling of pure code: the character remains stylized geometric blocks—great for isometric diagrams and crime reconstructions, but it won't replace organic Blender character animation anytime soon."*

---

## Batch 5: HONEST VERDICT — HYPE VS. REALITY (~50–55s) [SCRIPT & VISUAL PLAN READY]
**Visual Plan (Scene-by-Scene — 100% Real Software/Website/App UIs, Minimal Badges):**

### Scene 1: The Good News (Free · Accessible · 132 Styles)
- **Voiceover:**
  > *"So, after putting both 2D and 3D to the test, what's the honest verdict? First, the hype gets a few things right. This repo is completely free, anyone can use it with just an AI agent, and having over a hundred styles ready to pick from is genuinely impressive."*
- **Visual Plan:**
  - *"what's the honest verdict? First, the hype gets a few things right."* → **GitHub Repo UI** (`doorlessai/explainer-video`) showing `MIT License` / `$0.00 Open Source` with a clean highlight on the free/open-source license.
  - *"anyone can use it with just an AI agent"* → Smooth split into **Antigravity Chat UI** on the left, ready to accept prompts with zero coding required.
  - *"having over a hundred styles ready to pick from is genuinely impressive."* → **Style Gallery Drawer UI** on the right scrolling smoothly through live style cards (`Vox`, `Kurzgesagt`, `Fern`, `SaaS`, `Shorts`, etc.).

### Scene 2: The Reality Check (Not a 1-Shot Button + 3D Pure-Code Ceiling)
- **Voiceover:**
  > *"But here's the reality check: do not expect a publish-ready video from a single prompt. You have to treat it like a real edit — chatting back and forth, catching mistakes, and iterating over and over until it actually looks right. And if you're aiming for heavy 3D storytelling, pure code hits a ceiling fast. Without real character rigs or custom models, you'll always be fighting boxy shapes and stiff motion."*
- **Visual Plan:**
  - *"do not expect a publish-ready video from a single prompt."* → **Antigravity Chat Thread UI** showing `Prompt #1` completing with status `Draft — Needs Fixes`.
  - *"chatting back and forth, catching mistakes, and iterating over and over until it actually looks right."* → Chat thread scrolls through multi-turn refinement (`Pass 1 → Pass 2 → Pass 3 → Pass 4`) paired with a **Git Diff Viewer UI** showing red/green code edits updating live.
  - *"And if you're aiming for heavy 3D storytelling, pure code hits a ceiling fast. Without real character rigs or custom models, you'll always be fighting boxy shapes and stiff motion."* → **Three.js / 3D Viewport Inspector UI** displaying a wireframe/boxy character model rotating slowly in a grid with inspector properties (`Rigging: None`, `Geometry: Primitive`) hitting a hard ceiling.

### Scene 3: Personal Scorecard (`7.5 / 10` vs. `6.0 / 10` — After Just 2 Prompts)
- **Voiceover:**
  > *"If I had to score both tests — keeping in mind this was after just two prompts each — I'd give the 2D Vox style a solid seven point five out of ten. The pacing, typography, and layout already feel close to a real YouTube explainer. The 3D Fern style gets a six out of ten. The atmosphere and camera work are cool, especially for free code, but the character animation still needs a lot of manual polish."*
- **Visual Plan:**
  - **Side-by-Side Review / Benchmark Dashboard UI** with header status: `TEST CONDITION: 2 PROMPTS PER STYLE`.
  - **Left Column (2D — `vox-halftone`):** Looping muted preview of `test1_vox_v2.mp4`; on *"seven point five out of ten"*, rating bar animates to **`7.5 / 10`** (teal/gold) as `Pacing`, `Typography`, and `Layout` metrics light up in sync.
  - **Right Column (3D — `fern-3d-crime-room`):** Looping muted preview of `test2_fern_v2.mp4`; on *"six out of ten"*, rating bar animates to **`6.0 / 10`** (amber/orange) as `Atmosphere & Camera` lights up green while `Character Rig` shows an amber warning.

### Scene 4: Final Takeaway — Who Should Actually Use It?
- **Voiceover:**
  > *"Bottom line: it won't replace a full-time motion designer overnight. But for data explainers, tech breakdowns, SaaS demos, or faceless 2D channels, it's easily one of the best free starting points you can grab right now."*
- **Visual Plan:**
  - **YouTube Studio / Content Niche Matrix UI** listing real channel categories:
    - `Data & Map Explainers` · `Tech Breakdowns` · `SaaS Product Demos` · `2D Faceless Channels` sequentially light up as `Recommended` (green).
    - `3D Character Storytelling` dims slightly with status `Hybrid Workflow`.

**Full Combined Voiceover:**
> *"So, after putting both 2D and 3D to the test, what's the honest verdict? First, the hype gets a few things right. This repo is completely free, anyone can use it with just an AI agent, and having over a hundred styles ready to pick from is genuinely impressive. But here's the reality check: do not expect a publish-ready video from a single prompt. You have to treat it like a real edit — chatting back and forth, catching mistakes, and iterating over and over until it actually looks right. And if you're aiming for heavy 3D storytelling, pure code hits a ceiling fast. Without real character rigs or custom models, you'll always be fighting boxy shapes and stiff motion. If I had to score both tests — keeping in mind this was after just two prompts each — I'd give the 2D Vox style a solid seven point five out of ten. The pacing, typography, and layout already feel close to a real YouTube explainer. The 3D Fern style gets a six out of ten. The atmosphere and camera work are cool, especially for free code, but the character animation still needs a lot of manual polish. Bottom line: it won't replace a full-time motion designer overnight. But for data explainers, tech breakdowns, SaaS demos, or faceless 2D channels, it's easily one of the best free starting points you can grab right now."*

---

## Batch 6: OUTRO & CTA (~30s)
**Visual Plan:**
- YouTube Description UI mockup highlighting: `doorlessai/explainer-video` GitHub repo link, Git/Node links, and ElevenLabs link.
- Subscribe button click + shockwave + Comment prompt chips (`VOX 2D` · `FERN 3D` · `NEXT STYLE?`).

**Voiceover:**
> *"If you want to test it yourself, I put the GitHub repo link right in the description—along with ElevenLabs if you want to upgrade from the default free voiceover. Subscribe so you don't miss the next test, and drop a comment telling me which of the one hundred thirty-two styles you want me to put under the microscope next."*
