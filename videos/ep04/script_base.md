# EP04 Script & Benchmark Data (Finalized from Real Tests)

> **Production Rule:** Build and immediately render each batch at `--quality high` (`batch_01` -> `batch_07`) so state is never lost.

---

## 1. Exact Measured Benchmark Data

| Model & Plan | Thinking | Run Time | Weekly Quota Used | 5-Hour Session Used | Throughput Estimate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Helium (Free)** | Medium | **5m 10s** (`00:30 -> 05:40`) | **20%** (`99% -> 79%`) | N/A (Free weekly cap) | **~5 videos / week** |
| **Neon (Pro)** | High | **7m 00s** (`00:18 -> 07:18`) | **2%** (`82% -> 80%`) | **4%** (`90% -> 86%`) | **~25 / 5h session · ~50 / week** |
| **Carbon (Pro)** | High | **15m 48s** (`00:17 -> 16:05`) | **5%** (`80% -> 75%`) | **23%** (`85% -> 62%`) | **~4 / 5h session · ~20 / week** |

### Visual Audit Findings (from `out/render.mp4` frames)
- **Helium (Free):** Finished surprisingly fast (`5m 10s`), decent Kurzgesagt-style backgrounds, **but** froze the astronaut into a single static pose with faint SVG outline artifacts, didn't stretch the astronaut in Scene 3, and left Earth unbroken in Scene 4. Cost a massive **20% of the Free weekly limit** for one 36s Short.
- **Neon (Pro):** Huge leap in quality—clean vector astronaut with 5 expressive poses (holding coin, panicking, running), smooth purple-gold accretion vortex with gravitational distortion, and clean pacing. Only **7m 00s** and **2% weekly / 4% 5-hour quota**!
- **Carbon (Pro):** Added polished **title pills (`1 POCKET COIN`, `GRAVITY SPIKES`, `SPAGHETTIFICATION`, `TOTAL SILENCE`) + synced bottom subtitles**, sharper multi-ring accretion disk, and deep-space debris. **However**, it took **15m 48s** (2.25x slower than Neon) and burned **23% of the 5-hour session** (nearly **6x more** than Neon) for a visual upgrade that isn't 6x better.

---

## 2. Updated 7-Batch Script Outline

### Batch 01 — Hook: 3-Split Screen + Antigravity Teaser (`0:00 – 0:22`)
- **Visual:** 3 vertical Shorts (`Helium` | `Neon` | `Carbon` — labels hidden at first) playing side-by-side in crisp 9:16 columns.
- **Voiceover Concept:**
  *"Three AI models. One prompt. One 36-second voiceover. One of these ran on a completely free account, and the other two burned Pro quota. Look closely—can you spot which one is free? Stick around, because this test also shows why Google Antigravity might be the single best AI platform right now: you can generate animations like this while burning shockingly little quota."*

### Batch 02 — The Setup & ElevenLabs Voice-First (`0:22 – 0:55`)
- **Visual:** Quick 1-click ElevenLabs screen recording (`ep04_elevenlabs_screen_recording.mp4`) -> drag `ep04_demo_voiceover.mp3` into Antigravity alongside the flat-vector SVG assets (`Spaceman`, `Coin`, `Earth`) and our pre-built animation engine.
- **Voiceover Concept:**
  *"Here's the test: a 36-second Short about pulling a coin-sized black hole out of your pocket, inspired by bold flat-vector science explainers. Instead of letting AI guess the timing, I generate the voiceover in ElevenLabs first—link in the description—so the agent snaps every scene cut directly to the audio."*

### Batch 03 — Test 1: Helium on Free Tier (`0:55 – 1:45`)
- **Visual:** Antigravity screen recording (`00:30 -> 05:40` sped up), quota bar dropping `99% -> 79%`, KPI cards (`5m 10s`, `20% Weekly`), quick preview showing frozen astronaut pose & intact Earth.
- **Voiceover Concept:**
  *"Let's start at zero dollars: Helium on the Free tier, medium thinking. Five minutes and ten seconds later, it actually finished a full 36-second video! Not bad at all—until you notice the astronaut is frozen in one stiff pose and Earth never cracks. Worse, that single Short ate 20% of the entire Free weekly quota."*

### Batch 04 — Test 2: Neon on Pro (`1:45 – 2:30`)
- **Visual:** Humorous hook transition -> Antigravity Neon screen recording (`00:18 -> 07:18` timelapse), KPI cards (`7m 00s`, `4% 5h-Session`, `2% Weekly`), preview showing animated astronaut poses + swirling vortex.
- **Voiceover Concept:**
  *"Time to turn off hard mode. Enter Neon on Pro—same prompt, high thinking. Seven minutes flat. Suddenly our astronaut is actually reacting, running, and panicking under a swirling purple vortex. And the wild part? It barely touched the meter: just 4% of the 5-hour session and 2% of the week."*

### Batch 05 — Test 3: Carbon on Pro (`2:30 – 3:15`)
- **Visual:** Hook transition -> Antigravity Carbon screen recording (`00:17 -> 16:05` fast timelapse with timer ticking up!), KPI cards (`15m 48s`, `23% 5h-Session`, `5% Weekly`), preview showing title pills + synced subtitles + crisp rings.
- **Voiceover Concept:**
  *"So if Neon is already this clean, why burn extra quota on Carbon? Sixteen minutes later—more than twice as long—Carbon added slick chapter titles and synced captions on top of sharper rings. Looks great, right? Until you check the bill: 23% of the 5-hour session gone. Nearly six times the quota of Neon."*

### Batch 06 — Side-by-Side + Ego Check (`3:15 – 4:05`)
- **Visual:** 3-split screen with `HELIUM ($0)` | `NEON (PRO)` | `CARBON (PRO)` labels revealed, zooming into differences (frozen pose vs dynamic poses vs title/captions) + Self-Grade vs My Grade cards.
- **Voiceover Concept:**
  *"Put them side by side and the verdict is obvious. Helium gets you started but locks your character in place and drains 20% of your week. Carbon adds extra polish, but at nearly 6x the session cost and double the wait. Neon hits the exact sweet spot."*

### Batch 07 — The Math, Verdict & EP05 Teaser (`4:05 – 4:50`)
- **Visual:** Clean "The Math" comparison table (`Helium: ~5/wk` | `Neon: ~25 per 5h, ~50/wk` highlighted in gold/blue | `Carbon: ~4 per 5h, ~20/wk`) -> Teaser for EP05 (the engine behind this) -> Subscribe + Comment CTA.
- **Voiceover Concept:**
  *"Do the math: Free gets you about 5 Shorts a week. Carbon gives you 4 per 5-hour window. Neon? Roughly 25 per session and 50 a week—with 90% of the visual quality. That's why Antigravity + Neon is so hard to beat right now. Want to see the exact engine powering all three? Subscribe for the next breakdown, and tell me which model won in your eyes."*
