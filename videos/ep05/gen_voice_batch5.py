from pathlib import Path
import json
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
PAUSE_SEC = 0.42  # Slightly longer natural breathing room between sentences

voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_05/assets")
out_dir.mkdir(parents=True, exist_ok=True)

scenes = {
    "s1_good_news.wav": [
        "So, after putting both 2D and 3D to the test, what's the honest verdict?",
        "First, the hype gets a few things right.",
        "This repo is completely free, anyone can use it with just an AI agent, and having over a hundred styles ready to pick from is genuinely impressive.",
    ],
    "s2_reality_check.wav": [
        "But here's the reality check: do not expect a publish-ready video from a single prompt.",
        "You have to treat it like a real edit — chatting back and forth, catching mistakes, and iterating over and over until it actually looks right.",
        "And if you're aiming for heavy 3D storytelling, pure code hits a ceiling fast.",
        "Without real character rigs or custom models, you'll always be fighting boxy shapes and stiff motion.",
    ],
    "s3_scorecard.wav": [
        "If I had to score both tests — keeping in mind this was after just two prompts each — I'd give the 2D Vox style a six point five out of ten.",
        "The pacing, typography, and layout feel close to a real YouTube explainer, though geographic maps still need real image assets.",
        "The 3D Fern style actually edges ahead at seven out of ten.",
        "Pulling off that dark 3D atmosphere, lighting, and camera work in free pure code is impressive — even if the character animation still needs manual polish.",
    ],
    "s4_takeaway.wav": [
        "Bottom line: it won't replace a full-time motion designer overnight.",
        "But for data explainers, tech breakdowns, SaaS demos, or faceless 2D channels, it's easily one of the best free starting points you can grab right now.",
    ],
}

pause = np.zeros(int(SR * PAUSE_SEC), dtype=np.float32)
manifest = {}

for fname, lines in scenes.items():
    chunks = []
    cur = 0.0
    line_timings = []
    print(f"\n=== {fname} ===")
    for idx, text in enumerate(lines):
        parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=0.98)]
        seg = np.concatenate(parts)
        dur = len(seg) / SR
        start = round(cur, 3)
        end = round(cur + dur, 3)
        print(f"  L{idx+1}: {start:.2f}s -> {end:.2f}s (dur {dur:.2f}s) | {text}")
        line_timings.append({"line": idx + 1, "start": start, "end": end, "dur": round(dur, 3), "text": text})
        chunks.append(seg)
        cur += dur
        if idx < len(lines) - 1:
            chunks.append(pause)
            cur += PAUSE_SEC
    sf.write(str(out_dir / fname), np.concatenate(chunks), SR)
    total = round(cur, 3)
    manifest[fname] = {"total": total, "lines": line_timings}
    print(f"  TOTAL {fname}: {total:.2f}s")

with open(out_dir / "timings_batch5.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)
print("\nSaved timings_batch5.json")
