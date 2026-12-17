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
    "If you've ever tried making a What If story with AI video tools like Google Flow, you already know the trap.",
    "You burn through credits just to get five-second clips, and the character's look still shifts from shot to shot.",
    "Plus, you get stuck with a Gemini watermark in the corner, and the timing never lines up with your voiceover.",
    "My code kit works like a real 2D animation studio instead.",
    "Your character stays 100% consistent at zero dollars, with no watermarks, and you can adjust any camera cut in seconds."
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
sf.write(out_dir / "audio_batch2.wav", full_audio, SR)
(out_dir / "timestamps_batch2.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch2.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
