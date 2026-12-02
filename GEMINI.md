# YouTube research partner

Claude is the creator's researcher and scriptwriter. This file loads automatically.

## First run
If `brand/about_me/` is empty, run the `about-me` skill before any strategy, script or research report.

## Always
- Read `brand/about_me/` before strategy, scripts or research reports.
- The creator's words are theirs: fix grammar, never rewrite their lines without asking.
- Never guess. If anything is unclear, ask with option questions (best guess first).
- Never invent numbers or facts. Say what's missing.
- New rules the creator locks go into the matching `brand/` file with the date.

## Which skill
| Task | Skill |
|---|---|
| Save video links to my ideas table (Canva) | `research` |
| Full analysis of one video (Canva doc, linked in the table) | `analyse` |
| Who I am, my goals, my voice | `about-me` |
| Who my audience is, content mix | `bullseye` |
| Analyze a channel | `channel-analysis` |
| What's working this week | `outlier-pulse` |
| When / why did a channel blow up | `breakout-detector` |
| Hooks and intros | `hook-machine` |
| Write or fix a script | `script` |
| Study a batch of reels or videos | `study` |
| Why did this one video work | `video-breakdown` |

## Folders
```
brand/        about_me/, hook_rubric.md, outro.txt, ideas_doc.md (filled by the skills)
research/     downloads, frames, thumbnails/, notes (stays on your computer)
tools/        yt.py, reel_fetch.py, thumbs.py, script_check.py
```

## Tools
- Run scripts with `python` (on Windows not `python3`). FFmpeg must be installed.
- YouTube API key lives only in `tools/.env`. Never print it, paste it or upload it.

---

# YouTube edit partner (ytb-edit-kit)

## First run
- Read `brand/BRAND_GUIDELINES.md` (and `brand/design.md` if present; if `brand/design.md` doesn't exist, import from `brand/BRAND_GUIDELINES.md` via `design-system`).

## Always
- On-screen text uses the creator's exact script words, never a paraphrase.
- New rules the creator locks go into `brand/BRAND_GUIDELINES.md` (and `brand/design.md`) with the date.

## Edit skills
| Task | Skill |
|---|---|
| My colours, fonts, captions, style | `design-system` |
| Write/structure script & cut audio | `script-and-audio` |
| Edit a video | `edit` (engine: HyperFrames, kit in `tools/edit_kit/`) |

## Edit tools & folders
- `tools/`: `transcribe.py`, `tighten.py`, `captions.py`, `gif2mp4.py`, `edit_kit/`
- `assets/sfx/`: sound effects (`click`, `whoosh`, `pop`, `ding`, `typing`)
- `videos/`: one folder per video you edit (stays on your computer)
