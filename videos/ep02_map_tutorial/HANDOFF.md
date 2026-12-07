# Episode 2 Handoff — Recreating 10M-View Viral Map Shorts for $0 (Google Antigravity)
Updated: 2026-12-07

## 1. Strategic Context & Reference Analysis
- **Episode 1 Outcome:** Uploaded (`ep01_final.mp4`), got 7 views in 24h (too warning/anti-hype focused).
- **Pivot for Episode 2:** Follow the proven structure of `nkjOl_9gSwQ` (28K views) + target a concrete visual niche (`@MAPFUSIONYT`, `0Cl_gPyA34M`, ~10M views) with **real screen recordings** (no fake UI mockups) and a natural **ElevenLabs affiliate** bridge.
- **Core Differentiator:** Show how to recreate `@MAPFUSIONYT` style 100% free in code (MapLibre GL + ESRI Satellite + GeoJSON), then upgrade silent map edits into monetizable mini-documentaries with ElevenLabs narration.

---

## 2. What Is Already Built & Ready

### A. Working Map Shorts Demo (`videos/ep02_map_shorts_demo/`)
- **V1 (Draft):** Solid 3D colored blocks (`fill-extrusion`), no flags — ready to be screen-recorded as the "first imperfect draft".
- **V2 (`v2_flags.html` & `index.html`):**
  - `1080x1920`, `30fps`, `42.0s`, HyperFrames + MapLibre GL + GSAP.
  - **14 real flag PNGs** in `videos/ep02_map_shorts_demo/flags/` (`irn`, `ach`, `prt`, `prte`, `kaz`, `kaze`, `tha`, `siam`, `khm`, `khme`, `syr`, `umy`, `bra`, `brae`).
  - **Single-flag Canvas clipping** (`#flag-overlay` + `ctx.clip()`): renders exactly 1 flag centered inside each country/empire polygon (no tiling, no double borders).
  - **Territory fixes:** Khmer Empire (`KHM, THA, LAO`), Portuguese Empire (`PRT, BRA, AGO, MOZ, IND, MYS` with camera pan from South America to Asia).
  - **Aura Farming impact:** White flash (`#aura-flash`) + screen shake (`auraHit`) on all 7 empire transformations (`7.6s, 13.0s, 18.8s, 24.0s, 28.8s, 34.0s, 38.4s`).

### B. Episode 2 Script & Kokoro TTS Audio (`videos/ep02_map_tutorial/`)
- `script.md` (~930 words, 6 sections, includes honest comparison & historical accuracy disclaimer).
- `audio.wav` (**518.52s / 8m 38s**), `subtitles.srt` (67 lines), `timestamps.json`, `gen_voice.py`.

---

## 3. Screen Recording Shot List (Before Editing EP02)
Record slightly longer (+2–3s) than each audio window and save into `videos/ep02_map_tutorial/footage/`:
1. **Clip 1 — Reference Channel (`11.4s -> 73.9s`, ~63s):** Browse `@MAPFUSIONYT` Shorts tab and play the ~10M-view Short.
2. **Clip 2 — Antigravity Setup & Notion (`74.8s -> 165.6s`, ~91s):** Create project folder, install `hyperframes`, open Notion guide, drop `map_animation_skill.md` into project.
3. **Clip 3 — Iterating V1 -> Bugs -> V2 (`166.5s -> 333.5s`, ~167s):** Run V1 prompt -> drop PNG flags into `/flags` -> show tiling/double-border bug -> prompt fixes -> preview final V2.

---

## 4. Next Steps on the New Machine
1. Run `git pull` to sync everything.
2. Write `map_animation_skill.md` + starter prompt for the Notion guide (with ElevenLabs affiliate link).
3. Record the 3 screen-capture clips above into `videos/ep02_map_tutorial/footage/`.
4. Build & sync HyperFrames compositions for EP02 (sections 01–06, including ElevenLabs Before/After audio demo & side-by-side comparison) and render final video.
