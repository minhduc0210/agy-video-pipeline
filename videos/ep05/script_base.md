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

## Batch 3: GALLERY (`/docs`) & STYLE 1 — 2D (`vox-halftone`) (~100s)
**Visual Plan:**
- `06_gallery_view.mp4`: Ask Antigravity for the gallery link → browse the 8 dropdown categories in `README.md` + live previews in `/docs/index.html` (brief creator insights on which category fits which niche). Explain the real mechanism: it generates *new* scenes from `STYLE.md` rules (it doesn't clone raw videos or pull from a character asset library).
- `07_style_vox_first_prompt.mp4`: Search `vox` in gallery, preview the Vancouver demo, then **blur screen recording + overlay condensed short prompt** as typing completes and Enter is pressed.
- Speed-up execution with real insights (Agent writes narration, runs `tts_align.py`, runs `readcheck.mjs`, renders MP4).
- **Zoom right side (`test1_vox.mp4`) — Pass 1 Critique:** Show Act 2 (`12%` vs `51%+`) & Act 3 (`Yamanote Loop`), then call out the flaws: jagged coastline in Act 1, flat rectangles/dots in Act 4, abstract circles in Act 5.
- `08_pass_two_style_1.mp4` → **Zoom `test1_vox_v2.mp4` — Pass 2 Upgrade:** Before/After comparison showing bumper-to-bumper cars vs. Tokyo street (`Shako Shomeisho`) and the `9,000 vs 50,000+` throughput chart—plus the honest catch (screenshot of Act 3 `Yamanote Loop` lacking a real street map underlay).

**Voiceover:**
> *"Before picking a style, you can browse all one hundred thirty-two templates organized into eight categories—from SaaS launches and viral Shorts to True Crime and global maps—or ask Antigravity to launch the live gallery. Here's the first thing to know: this repo doesn't take an existing video and clone it, and it doesn't ship with a library of pre-made characters. Instead, AI reads a style's rulebook and writes code from scratch for your topic. Let's test `vox-halftone`—inspired by Vox's twelve-million-sub editorial style—on a thirty-five-second explainer about Tokyo's zero traffic jams. I'm feeding it a clean prompt telling it to follow the Vox palette, write the script, sync TTS, run `readcheck`, and render. While Antigravity works, notice how thorough it is: it builds audio alignment first, checks text overlaps automatically, and only then renders the MP4. Here's Pass 1. The colors, typography, and `Yamanote Loop` chart look great—but look at Acts 1, 4, and 5: jagged blocky coastlines, flat rectangles instead of cars, and abstract circles that mean nothing without narration. That's the pure-code trap. So I ran one follow-up prompt telling it exactly what to fix. Look at Pass 2: real traffic with brake lights, a Tokyo street with crosswalks and parking bays, and a crisp `9,000` versus `50,000` people-per-hour chart. Still, pure code can't invent real geography—look at the Yamanote Loop with no actual street map underneath. Without supplying real map images, you hit a ceiling."*

---

## Batch 4: STYLE 2 — 3D (`fern-3d-crime-room`) (~95s)
**Visual Plan:**
- `09_first_prompt_style_2.mp4`: Blur screen + overlay condensed 3D prompt (*"The 90-Second Museum Heist"*), speed-up Three.js generation.
- **Zoom `test2_fern.mp4` — Pass 1 Critique:** Show the moody Act 1 & Act 5 `FLOOR PLAN` (very Fern-like), then freeze/highlight the 3 bugs: giant cyan camera cone covering the whole floor (breaking "blind spot"), thief clipping through the closed glass case (`20–21s`), and golden artifact floating into chest & vanishing (`25–27s`).
- `10_pass_two_style_2.mp4` → **Zoom `test2_fern_v2.mp4` — Pass 2 Upgrade:** Show narrowed camera cone (real blind spot), thief pausing above glass case until it lifts, and articulated arm grabbing the artifact—while noting the boxy character ceiling.

**Voiceover:**
> *"2D charts and maps recovered nicely after one revision—but 3D Three.js with real lighting, shadows, and camera choreography is a much harder test. Can one prompt pull off Fern's signature dark isometric crime style? Let's find out. Same rules, fresh thirty-five-second heist story, and again—no Blender. Here's Pass 1. At first glance, the dark concrete room, laser grid, HUD timecode, and overhead floor plan look surprisingly cinematic. But watch closely—three big bugs break the illusion. First, that cyan security camera cone sweeps almost the entire floor, meaning the thief would've been caught immediately. Second, the thief is stiff boxes—and at twenty seconds, clips straight through the closed glass case. Third, the artifact floats into his chest and vanishes with no grab animation. So I gave Antigravity one targeted fix prompt. Pass 2 fixes the logic: the camera cone narrows to the outer corridor leaving a real blind spot, the thief waits above the glass case until it lifts, and an articulated arm actually reaches out to grab the artifact. It's a huge improvement—though the character is still geometric boxes, not organic Blender rigging."*

---

## Batch 5: HONEST VERDICT — HYPE VS. REALITY (~65s)
**Visual Plan:**
- Animated split-screen comparison: **README Promise** (*"1 Prompt · $0 · 132 Styles"*) vs. **Screen Reality** (Pass 1 rough drafts → Pass 2 directed fixes).
- Animated scorecard: **Cost ($0)** · **2D Typography & Charts (8.5/10)** · **3D Atmosphere (7.5/10)** · **1-Click Myth (Busted)**.
- Highlight the `SKILL.md` detail: even the repo's own docs link out to paid tools (**Renoise AI** / **OpenSpeaker**) when pure code or free TTS hits its ceiling.

**Voiceover:**
> *"So after testing both 2D and 3D end-to-end, is this repo legit or just hype? Here's the honest breakdown. First, the good: it is genuinely zero dollars, text and charts render razor-sharp at 1080p with zero AI gibberish, and `readcheck` catches overlapping labels automatically. The one hundred thirty-two templates are also a goldmine for studying layout and pacing. Now the reality check: 'one prompt equals a viral video' is exaggerated. Pass 1 only gave us rough drafts—getting broadcast-usable results required clear art direction in Pass 2. Pure code also hits a wall with accurate geographic maps unless you supply real images, and 3D characters stay boxy compared to Blender. Even the repo's own `SKILL.md` admits this, linking out to paid AI tools when pure code isn't enough. If you run a data, finance, tech, or 2D explainer channel, this repo will save you hours. Just don't expect one-click magic."*

---

## Batch 6: OUTRO & CTA (~30s)
**Visual Plan:**
- YouTube Description UI mockup highlighting: `doorlessai/explainer-video` GitHub repo link, Git/Node links, and ElevenLabs link.
- Subscribe button click + shockwave + Comment prompt chips (`VOX 2D` · `FERN 3D` · `NEXT STYLE?`).

**Voiceover:**
> *"If you want to test it yourself, I put the GitHub repo link right in the description—along with ElevenLabs if you want to upgrade from the default free voiceover. Subscribe so you don't miss the next test, and drop a comment telling me which of the one hundred thirty-two styles you want me to put under the microscope next."*
