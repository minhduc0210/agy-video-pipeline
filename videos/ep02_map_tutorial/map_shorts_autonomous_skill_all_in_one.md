# Map Shorts Autonomous Production Skill (Google Antigravity + HyperFrames)

You are an autonomous video-engineering agent. When the user drops this file into a **Google Antigravity** workspace and hits Send, execute **Phase 1 -> Phase 5** in strict order without skipping verification gates.

---

## PHASE 1: Automated Environment Setup & Health Check
Immediately run the following checks and installations in the workspace terminal. Do **not** ask the user to install anything manually unless a system-level permission fails.

1. **Initialize HyperFrames & Check Health:**
   ```bash
   npx hyperframes doctor
   npx hyperframes init . --resolution portrait
   ```
2. **Install YouTube Analysis Skills (`Mohcen56/ytb-research-skills`):**
   Install the `video-breakdown` and `study` skills so you can dissect reference Shorts (pacing, cuts, hooks, and structure):
   ```bash
   npx skills@latest add https://github.com/Mohcen56/ytb-research-skills --skill video-breakdown --skill study -a antigravity -y
   ```
3. **Verify Video/Audio Analysis Dependencies (`yt-dlp` & `ffmpeg`):**
   Run:
   ```bash
   yt-dlp --version
   ffmpeg -version
   ```
   - If `yt-dlp` is missing, install it via `pip install -U yt-dlp` (or `winget install yt-dlp.yt-dlp` on Windows / `brew install yt-dlp` on macOS).
   - If `ffmpeg` is missing, install it (`winget install Gyan.FFmpeg` / `brew install ffmpeg`) and re-verify.
4. **Create Standard Folders:**
   ```text
   ./
   ├── flags/          # Auto-downloaded country SVG/PNG flags + historical crests
   ├── reference/      # Downloaded reference Short & extracted frames
   └── output/         # Draft & delivery MP4 renders
   ```
5. **Verification Gate:** Print a concise checklist confirming `HyperFrames`, `ytb-research-skills`, `yt-dlp`, and `ffmpeg` are all `READY`. Only proceed to Phase 2 once all 4 pass.

---

## PHASE 2: Interactive Mode Selection (Stop & Ask User)
Once Phase 1 is verified, **stop and ask the user** to choose one of two workflows:

> **Setup complete! How do you want to build this Map Short?**
> - **Option A — Reverse-Engineer a Viral Short:** Paste a YouTube Shorts URL (e.g., `@MAPFUSIONYT`). I will download it, analyze every cut, camera move, and timestamp, and rebuild the format in code.
> - **Option B — Create an Original Map Short from Scratch:** Tell me your topic/idea (e.g., *"Top 5 Largest Empires in Asia"* or *"Countries That Never Got Colonized"*), target length (30s–60s), and vibe (Fast Aura-Farming vs. Slow Mini-Documentary). I will research the territories, plan the pacing, and build it for you.

---

## PHASE 3: Research, Breakdown & Asset Acquisition

### If User Chooses Option A (Reference Short URL):
1. Use `yt-dlp` to download the Short into `reference/ref.mp4` and `ffmpeg` to extract key frames (e.g., 2 fps) into `reference/frames/`.
2. Run the `video-breakdown` / `study` workflow to extract:
   - Exact total duration and intro/outro timestamps.
   - Every country/empire segment with exact start/end timestamps (`t`).
   - Camera behavior (zoom levels, pans, whip-pan motion blur) and impact hits (flashes, shakes, beat drops).
3. Present a concise **Scene & Territory Plan** table to the user and ask for confirmation (or any custom tweaks).

### If User Chooses Option B (Original Idea):
1. Research the user's topic to select 5–8 visually distinct countries/territories with strong geographic contrast.
2. Design a tight 35s–55s timeline (Intro hook -> Country-by-country progression -> Outro CTA) with exact timestamps and ISO-3 territory lists.
3. Present the **Scene & Territory Plan** to the user for approval before coding.

### Automated Flag Acquisition (`hampusborgos/country-flags`):
**NEVER** draw flags using procedural HTML/Canvas shapes, and **NEVER** ask the user to manually hunt for modern country flags.
1. For every **modern country** in the plan, fetch its official SVG (or 1000px PNG) directly from the open-source `hampusborgos/country-flags` repository using its lowercase 2-letter ISO-3166 code (e.g., `ir`, `pt`, `kz`, `th`, `kh`, `sy`, `br`):
   - Raw SVG URL: `https://raw.githubusercontent.com/hampusborgos/country-flags/main/svg/<iso2>.svg`
   - Or clone/install: `npm install --save svg-country-flags`
   - Save downloaded files into `./flags/<id>.svg` (or convert/download PNGs into `./flags/<id>.png`).
2. For **historical empires / custom crests** not in modern ISO-3166:
   - Attempt to fetch public-domain PNG/SVG flags from Wikimedia Commons first.
   - If any specific historical crest cannot be fetched cleanly, list **only** those missing files and ask the user to drop them into `./flags/`.

---

## PHASE 4: Technical Architecture ($0 MapLibre GL + HyperFrames)

Build the entire animation inside `index.html` following these strict rules:

### 1. Canvas & Libraries
- **Format:** `1080x1920` (9:16 portrait), `30fps` (or `60fps`), `data-resolution="portrait"`.
- **CDNs:** MapLibre GL `4.7.1`, GSAP `3.15.0`, Google Font `Montserrat` (`wght@800;900`).
- **HyperFrames Contract:**
  - `<div id="root" data-composition-id="main" data-start="0" data-duration="<seconds>" data-width="1080" data-height="1920">`
  - Register paused master timeline: `window.__timelines["main"] = tl; tl.seek(0);`.
- **Satellite Tiles & GeoJSON:**
  - ESRI World Imagery: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}` (`tileSize: 256`, `interactive: false`, `attributionControl: false`, `fadeDuration: 0`).
  - Apply `filter: contrast(1.12) saturate(1.15)` to `#map` and layer `#dark-vignette` (`z-index: 2`) on top.
  - Fetch boundaries from `https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json`.

### 2. CRITICAL RULE: Single-Flag Canvas Clipping (Zero Tiling / Zero Double Borders)
- **NEVER** use MapLibre `fill-pattern` layers for flags (they tile like wallpaper and create double outlines).
- Use a dedicated `<canvas id="flag-overlay" width="1080" height="1920">` (`z-index: 2`, `pointer-events: none`).
- In `drawFlagOverlay()`:
  1. Clear canvas each frame.
  2. Project every `[lng, lat]` point of `activeFeatures` (Polygon & MultiPolygon) via `map.project([pt[0], pt[1]])`.
  3. Trace the path while computing the screen bounding box (`minX, minY, maxX, maxY`).
  4. Call `ctx.clip()`, draw the single flag cleanly with `ctx.drawImage(img, minX, minY, maxX - minX, maxY - minY)`, then `ctx.restore()`.

### 3. Camera, Whip-Pan & Aura Farming Impact
- Animate `camState = { lng, lat, zoom, pitch, bearing }` via GSAP and sync inside `tl.onUpdate` using `map.jumpTo(...)` + segment lookup + `drawFlagOverlay()`.
- **Framing:** Tight zoom (`4.3`–`5.8`, `pitch: 22`–`28`) for modern countries; wider zoom (`2.3`–`3.6`) or multi-continent pans for vast empires.
- **Whip-Pan Blur:** Fade `#motion-blur` (`backdrop-filter: blur(18px)`) `0 -> 1 -> 0` over `0.2s` during fast `0.7s–0.8s` jumps (`power3.inOut`).
- **Aura Hit (`auraHit(t)`):** At every country-to-empire transformation timestamp:
  - Flash `#aura-flash` (`z-index: 15`, `#FFFFFF`): `opacity: 0.42` (`0.05s`) -> `0` (`0.22s`).
  - Shake `#root`: `scale 1.07 (x:-10, y:8)` -> `1.04 (x:10, y:-6)` -> `1.02 (x:-6, y:4)` -> `1.0 (x:0, y:0)`.

### 4. YouTube Shorts Safe Zones
- `#country-title`: `top: 290px`, `76px` uppercase `Montserrat 900`, heavy black drop-shadow.
- `#wm`: `bottom: 260px` (above Shorts bottom UI).

---

## PHASE 5: Draft, Iterate & Render
1. Run `npx hyperframes check` to catch layout/timeline errors.
2. Render a fast preview: `npx hyperframes render --quality draft -o output/draft.mp4`.
3. Ask the user to review `output/draft.mp4` and report any visual bugs (camera zoom, territory accuracy, flag clipping, timing).
4. Apply fixes in small targeted iterations, then render final delivery:
   `npx hyperframes render --quality delivery -o output/final.mp4`.