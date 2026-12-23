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
    "Here's the exact test: a 36-second vertical Short about pulling a coin-sized black hole out of your pocket—built in a bold, flat-vector science style.",
    "Now, this isn't just a raw prompt by itself. All three models ran on the exact same code-based animation engine, the same style guide, the same vector assets, and zero manual fixes from me.",
    "And unlike generic AI video tools that guess the pacing, I always lock the voiceover in ElevenLabs first—you'll find the link in the description.",
    "Why does that matter? Because the narration sets the exact 36-second emotional rhythm, giving all three models one identical timeline to hit.",
    "Once I downloaded the track, I dropped it straight into Antigravity so each agent had to extract word timestamps and snap every scene cut to the beat.",
]

chunks = []
timestamps = []
cur = 0.0
pause = np.zeros(int(SR * 0.22), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.03)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    timestamps.append({"index": idx, "start": round(cur, 3), "end": round(cur + dur, 3), "text": text})
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.22

full = np.concatenate(chunks)
out_dir = Path("videos/ep04/batches/batch_02/assets")
out_wav = out_dir / "audio_batch2.wav"
out_ts = out_dir / "timestamps_batch2.json"
sf.write(str(out_wav), full, SR)
out_ts.write_text(json.dumps({"duration": round(cur, 3), "lines": timestamps}, indent=2), encoding="utf-8")

print(f"Generated {out_wav} ({cur:.2f}s)")
for t in timestamps:
    print(f"  [{t['start']:.2f}s - {t['end']:.2f}s] {t['text']}")
