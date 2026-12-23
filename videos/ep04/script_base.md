# EP04 Script & Benchmark Data (7+ Minute Deep-Dive Edition)

> **Production Rule:** Build and immediately render each batch at `--quality high` (`batch_01` -> `batch_07`) so state is never lost.
> **Target Duration:** **~7:25 (445s)** — doubled depth on `batch_03`–`batch_06` for rich visual & analytical insights.

---

## 1. Exact Measured Benchmark Data

| Model & Plan | Thinking | Run Time | Weekly Quota Used | 5-Hour Session Used | Throughput Estimate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Helium (Free)** | Medium | **5m 10s** (`00:30 -> 05:40`) | **20%** (`99% -> 79%`) | N/A (Free weekly cap) | **~5 videos / week** |
| **Neon (Pro)** | High | **7m 00s** (`00:18 -> 07:18`) | **2%** (`82% -> 80%`) | **4%** (`90% -> 86%`) | **~25 / 5h session · ~50 / week** |
| **Carbon (Pro)** | High | **15m 48s** (`00:17 -> 16:05`) | **5%** (`80% -> 75%`) | **23%** (`85% -> 62%`) | **~4 / 5h session · ~20 / week** |

---

## 2. Detailed 7-Batch Outline (~7:25 Total)

### Batch 01 — Hook: 3-Split Screen + Antigravity Teaser (`0:00 – 0:25`, ~25s)
- **Visual:** 3 vertical Shorts (`Helium` | `Neon` | `Carbon` — labels hidden) playing side-by-side in crisp 9:16 columns.
- **Voiceover Concept:**
  *"Three AI models. One prompt. One 36-second voiceover. One of these ran on a completely free account, and the other two burned Pro quota. Look closely—can you spot which one is free? Stick around, because this test also reveals why Google Antigravity might be the single best AI platform right now: you can generate animations like this while burning shockingly little quota."*

### Batch 02 — The Rules, Style & ElevenLabs Voice-First (`0:25 – 1:05`, ~40s)
- **Visual:** Show the 36s story concept (Coin-sized Black Hole + Mini Astronaut in bold flat-vector science style), quick 1-click ElevenLabs screen recording (`ep04_elevenlabs_screen_recording.mp4`) -> drag `ep04_demo_voiceover.mp3` into Antigravity alongside the SVG assets.
- **Voiceover Concept:**
  *"Here's the test: a 36-second Short about pulling a coin-sized black hole out of your pocket, inspired by bold flat-vector science explainers. Instead of letting AI guess the timing, I generate the voiceover in ElevenLabs first—link in the description—so the agent extracts exact word timestamps and snaps every scene cut directly to the audio."*

### Batch 03 — Deep Dive Test 1: Helium on Free Tier (`1:05 – 2:35`, ~90s)
- **Visual:** `01_helium_execution_clean.mp4` timelapse + `out/checks/` preview + quota bar (`99% -> 79%`) + KPI cards (`5m 10s`, `20% Weekly`) + zoomed callouts on frozen astronaut pose & intact Earth.
- **Deep Insights to Cover:**
  - Setting up on Free tier (Medium thinking), watching Helium plan & run its own frame checks in `5m 10s`.
  - Why the backgrounds look surprisingly decent, **but** where Free tier hits its ceiling: freezing the astronaut into 1 static pose with faint SVG stroke artifacts, skipping spaghettification, and leaving Earth unbroken.
  - The real cost: **20% of the entire Free weekly quota** for one 36s Short (~5 videos/week max).

### Batch 04 — Deep Dive Test 2: Neon on Pro Tier (`2:35 – 4:00`, ~85s)
- **Visual:** Humorous hook transition -> `03_neon_execution_clean.mp4` timelapse -> KPI cards (`7m 00s`, `4% 5h-Session`, `2% Weekly`) -> `neon_demo.mp4` preview showing 5 animated poses & swirling purple-gold vortex.
- **Deep Insights to Cover:**
  - Switching to Pro + High thinking (`7m 00s`).
  - How Neon's reasoning transforms the exact same scene: clean vector astronaut holding the coin, panicking, running across the ground, and a smooth gravitational-lensing vortex.
  - Why Neon is the **efficiency sweet spot**: only **4% of the 5-hour session** (`90% -> 86%`) and **2% of the weekly cap** (`82% -> 80%`).

### Batch 05 — Deep Dive Test 3: Carbon on Pro Tier (`4:00 – 5:25`, ~85s)
- **Visual:** Hook transition -> `04_carbon_execuation_clean.mp4` fast timelapse with ticking timer (`15m 48s`) -> KPI cards (`15m 48s`, `23% 5h-Session`, `5% Weekly`) -> `carbon_demo.mp4` preview highlighting title pills & synced subtitles.
- **Deep Insights to Cover:**
  - Why Carbon took **15m 48s** (more than 2.2x slower than Neon).
  - What extra polish Carbon added on its own: chapter title pills (`1 POCKET COIN`, `GRAVITY SPIKES`, `SPAGHETTIFICATION`, `TOTAL SILENCE`), synced bottom captions, and sharper multi-ring accretion disk.
  - The reality check: burned **23% of the 5-hour session** (`85% -> 62%`)—nearly **6x more** than Neon—for a marginal visual upgrade.

### Batch 06 — Side-by-Side Frame Audit + Ego Check (`5:25 – 6:45`, ~80s)
- **Visual:** 3-column split-screen with `HELIUM ($0)` | `NEON (PRO)` | `CARBON (PRO)` labels revealed, zooming into 4 specific moments: (1) Character motion, (2) Gravity spikes, (3) Spaghettification, (4) Earth & Finale -> followed by **Self-Grade vs My Grade** cards.
- **Deep Insights to Cover:**
  - Direct frame-by-frame comparison showing where each model shines and fails.
  - Asking each model to grade its own work vs our honest creator grade.

### Batch 07 — The Math, Verdict & EP05 Teaser (`6:45 – 7:25`, ~40s)
- **Visual:** Clean "The Math" comparison table (`Helium: ~5/wk` | `Neon: ~25 per 5h, ~50/wk` highlighted in gold/blue | `Carbon: ~4 per 5h, ~20/wk`) -> EP05 engine teaser -> Subscribe + Comment CTA.
- **Voiceover Concept:**
  *"Do the math: Free gets you about 5 Shorts a week. Carbon gives you 4 per 5-hour window. Neon? Roughly 25 per session and 50 a week—with 90% of the visual quality. That's why Antigravity + Neon is so hard to beat right now. Want to see the exact engine powering all three? Subscribe for the next breakdown, and tell me which model won in your eyes."*
