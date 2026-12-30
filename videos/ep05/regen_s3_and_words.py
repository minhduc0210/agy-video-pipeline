import json
from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
PAUSE_SEC = 0.42
PAUSE = np.zeros(int(SR * PAUSE_SEC), dtype=np.float32)
out_dir = Path("videos/ep05/batches/batch_05/assets")

voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipe = KPipeline(lang_code="a")

scenes = {
    "s1_good_news.wav": [
        "So, after putting both 2D and 3D to the test, what's the honest verdict?",
        "First, the hype gets a few things right.",
        "This repo is completely free, anyone can use it with just an AI agent, and having over a hundred styles ready to pick from is genuinely impressive.",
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

word_map = {}

for fname, lines in scenes.items():
    chunks = []
    cur = 0.0
    words = []
    print(f"\n=== {fname} ===")
    for i, txt in enumerate(lines):
        seg_parts = []
        line_offset = cur
        sub_offset = 0.0
        for res in pipe(txt, voice=voice, speed=0.98):
            audio = res.audio.cpu().numpy() if hasattr(res.audio, "cpu") else np.asarray(res.audio)
            seg_dur = len(audio) / SR
            if res.tokens:
                for tok in res.tokens:
                    w = (tok.text or "").strip()
                    if not w or tok.start_ts is None or tok.end_ts is None:
                        continue
                    words.append({
                        "w": w,
                        "s": round(line_offset + sub_offset + float(tok.start_ts), 2),
                        "e": round(line_offset + sub_offset + float(tok.end_ts), 2),
                    })
            seg_parts.append(audio)
            sub_offset += seg_dur
        seg = np.concatenate(seg_parts)
        dur = len(seg) / SR
        print(f"  L{i+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {txt}")
        chunks.append(seg)
        cur += dur
        if i < len(lines) - 1:
            chunks.append(PAUSE)
            cur += PAUSE_SEC
    if fname == "s3_scorecard.wav":
        sf.write(str(out_dir / fname), np.concatenate(chunks), SR)
        print(f"  [SAVED] {fname} ({cur:.2f}s)")
    else:
        print(f"  [READ-ONLY TIMINGS] {fname} ({cur:.2f}s)")
    word_map[fname] = {"total": round(cur, 3), "words": words}
    print("  WORDS:", " ".join(f"{w['w']}[{w['s']}]" for w in words))

with open(out_dir / "word_timings_batch5.json", "w", encoding="utf8") as f:
    json.dump(word_map, f, indent=2)
print("\nSaved word_timings_batch5.json")
