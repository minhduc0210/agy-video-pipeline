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
    "Let's walk through how to set this up and build a brand-new video from scratch.",
    "First, grab the free whatif-2d-kit folder from the link in the description and unzip it anywhere on your computer.",
    "Next, open that folder inside Antigravity, or whichever AI agent you prefer, and start a fresh chat.",
    "Inside the folder, there is a SKILL.md file that handles the setup check, visual rules, and scene workflow automatically.",
    "All you have to do is tag SKILL.md and type one simple What If idea—and the AI builds the scenes and opens a live preview right in your browser."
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
sf.write(out_dir / "audio_batch3.wav", full_audio, SR)
(out_dir / "timestamps_batch3.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch3.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
