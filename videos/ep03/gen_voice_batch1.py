import json
from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")

lines = [
    "These simple What If animations are pulling millions of views across YouTube right now.",
    "Most creators think you need After Effects, a team of animators, or expensive AI video subscriptions to make them.",
    "You don't. I built an entire animation system using 100% code, completely free.",
    "All you need is any AI coding agent—like Google Antigravity, Claude Code, or ChatGPT—and it can generate videos like this from a single sentence.",
    "Here is a quick look at the 55-second video we're building today—zero AI video credits, zero drawing skills."
]

out_dir = Path("videos/ep03/assets")
out_dir.mkdir(parents=True, exist_ok=True)

segments = []
json_entries = []
pause_line = np.zeros(int(SR * 0.22), dtype=np.float32)

cur_samples = 0
for idx, text in enumerate(lines, 1):
    chunks = []
    for _, _, audio in pipeline(text, voice=voice, speed=1.02):
        chunks.append(audio)
    seg = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)
    start_sec = cur_samples / SR
    end_sec = (cur_samples + len(seg)) / SR
    segments.append(seg)
    segments.append(pause_line)
    json_entries.append({"id": idx, "start": round(start_sec, 3), "end": round(end_sec, 3), "text": text})
    cur_samples += len(seg) + len(pause_line)

full_audio = np.concatenate(segments) if segments else np.zeros(0, dtype=np.float32)
sf.write(out_dir / "audio_batch1.wav", full_audio, SR)
(out_dir / "timestamps_batch1.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch1.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
