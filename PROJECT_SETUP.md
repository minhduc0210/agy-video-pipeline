# Project Context & Automated Workspace Setup Guide

## 1. Channel & Project Mission

- **Goal:** Build a faceless tech & AI tutorial/comparison YouTube channel using Google Antigravity + HyperFrames (open-source programmatic video engine) paired with Kokoro TTS (running locally on a standard CPU) and screen recordings.
- **Primary Content Style:** Clean, high-retention 60-second vertical Shorts (9:16, 1080x1920) and 1.5–4 minute horizontal tutorials/comparisons (16:9, 1920x1080) featuring animated data charts, side-by-side comparison cards, kinetic typography, floating rounded screen recordings with smooth cursor zooms, and subtle UI sound effects.
- **Hardware Constraint:** Standard CPU (no dedicated GPU). Always prioritize lightweight rendering (`--quality draft` for previews, `--quality delivery` for final export) and efficient CSS/GSAP animations.
- **Monetization & Compliance Rule:** When creating tutorials mentioning affiliate tools (such as ElevenLabs), every video must include an explicit, legible on-screen affiliate disclosure banner during the call-to-action segment.

## 2. Agent Instructions: Execute These Setup Steps Automatically

When the user feeds you this file, execute the following steps in order inside the current workspace folder:

### Step 1: Create Standard Folder Architecture

Create the following directory structure if it does not already exist:

```text
./
├── assets/
│   ├── audio/        # Kokoro TTS voiceovers (.mp3 / .wav) & audio samples
│   ├── recordings/   # Raw screen captures (.mp4)
│   ├── media/        # Reaction GIFs, PNG icons, & reference clips
│   └── sfx/          # Custom sound effects (whooshes, clicks, pops)
├── brand/            # Brand guidelines, color palette, & typography rules
├── scripts/          # Video scripts & word-timing transcripts
└── output/           # Draft and final rendered MP4 files
```

### Step 2: Install Required Skills (grill-me & HyperFrames)

Run the following commands in the workspace terminal to install the interactive interviewing skill and initialize HyperFrames:

1. Install `grill-me` and its core engine `grilling` locally into this project:
   ```bash
   npx skills@latest add mattpocock/skills --skill=grill-me --skill=grilling -a antigravity -y
   ```
2. Install the official `hyperframes` skill (or verify it is available) and run the environment health check:
   ```bash
   npx hyperframes doctor
   ```
3. Initialize the HyperFrames project structure in the workspace root (default to `--resolution portrait` for Shorts or ask during the interview):
   ```bash
   npx hyperframes init . --resolution portrait
   ```

### Step 3: Run the Interactive Brand & Project Interview (`/grill-me`)

Immediately after verifying `npx hyperframes doctor`, stop and run `/grill-me` (using interactive multiple-choice options with recommended defaults) to define the channel's visual identity before writing any video timeline code. Ask in short rounds covering:

1. **Default Aspect Ratio:** 9:16 Vertical Shorts (1080x1920) vs. 16:9 Landscape (1920x1080).
2. **Color Palette:** Recommend a high-contrast modern tech look (e.g., Warm Off-White `#F8F7F2` background, Deep Charcoal `#1A1A1A` text, Crimson `#C92A42` & Teal `#0D9488` accents) vs. Dark Mode (`#0F172A` background).
3. **Typography & Captions:** Bold modern sans-serif (Inter / Montserrat / Space Grotesk) with word-by-word kinetic highlighting in the safe zone.
4. **Screen Recording Framing:** Floating rounded browser window with subtle drop shadow, padded backdrop, and smooth ease-in-out zoom onto active clicks.
5. **Audio & SFX Rules:** Subtle UI clicks/whooshes auto-ducked beneath the Kokoro voiceover.

Once the user answers, save all agreed choices into `brand/BRAND_GUIDELINES.md` so every future video follows the exact same style automatically.

## 3. Mandatory Production Workflow (For All Future Videos)

Whenever the user says "Start new video" or drops files into `assets/`:

1. **Never Guess:** Run `/grill-me` if any visual detail, target timestamp, or asset mapping is ambiguous.
2. **Audio-First Sync:** Run `npx hyperframes transcribe` on the voiceover file in `assets/audio/` to lock exact word-level timestamps before building scenes.
3. **Scene Map Approval Gate:** Output a concise text table (Timestamp, Voiceover Line, Visual Component / Chart / Recording, Transition & SFX) and wait for user approval before coding the timeline.
4. **Draft First, Final Second:**
   - Always run `npx hyperframes check` to catch layout or timing errors.
   - Render previews using `npx hyperframes render --quality draft -o output/draft.mp4` to save CPU time.
   - Only run `npx hyperframes render --quality delivery -o output/final.mp4` after the user approves the draft.
5. **Continuous Learning:** Whenever the user corrects a timestamp, alignment, or volume issue, save that correction as a dated rule inside `brand/BRAND_GUIDELINES.md` so the mistake is never repeated.
