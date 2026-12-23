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
    "Three AI models. One prompt. One 36-second voiceover.",
    "One of these ran on a completely free account, and the other two burned Pro quota.",
    "Look closely—can you spot which one is free?",
    "Stick around, because the gap between them reveals why Google Antigravity might be the best AI platform right now—delivering pro-grade animations while burning shockingly little quota.",
]

chunks = []
timestamps = []
cur = 0.0
pause = np.zeros(int(SR * 0.22), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.04)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    timestamps.append({"index": idx, "start": round(cur, 3), "end": round(cur + dur, 3), "text": text})
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.22

full = np.concatenate(chunks)
out_dir = Path("videos/ep04/batches/batch_01/assets")
out_wav = out_dir / "audio_batch1.wav"
out_ts = out_dir / "timestamps_batch1.json"
sf.write(str(out_wav), full, SR)
out_ts.write_text(json.dumps({"duration": round(cur, 3), "lines": timestamps}, indent=2), encoding="utf-8")

print(f"Generated {out_wav} ({cur:.2f}s)")
for t in timestamps:
    print(f"  [{t['start']:.2f}s - {t['end']:.2f}s] {t['text']}")
