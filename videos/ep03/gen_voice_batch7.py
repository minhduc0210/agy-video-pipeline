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
    "You don't need to build any of this from scratch.",
    "Grab the complete whatif-2d-kit for free on Google Drive down in the description, along with the ElevenLabs link for your voiceover.",
    "Drop it into your AI agent, test your own What If idea, and comment what topic you want to build first.",
    "Hit subscribe for more zero-dollar code systems, and I'll see you in the next one."
]

out_dir = Path("videos/ep03/batches/batch_07/assets")
out_dir.mkdir(parents=True, exist_ok=True)

segments = []
json_entries = []
pause_line = np.zeros(int(SR * 0.22), dtype=np.float32)

cur_samples = 0
for idx, text in enumerate(lines, 1):
    chunks = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.02)]
    seg = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)
    start_sec = cur_samples / SR
    end_sec = (cur_samples + len(seg)) / SR
    segments.append(seg)
    segments.append(pause_line)
    json_entries.append({"id": idx, "start": round(start_sec, 3), "end": round(end_sec, 3), "text": text})
    cur_samples += len(seg) + len(pause_line)

full_audio = np.concatenate(segments) if segments else np.zeros(0, dtype=np.float32)
sf.write(out_dir / "audio_batch7.wav", full_audio, SR)
(out_dir / "timestamps_batch7.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch7.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
