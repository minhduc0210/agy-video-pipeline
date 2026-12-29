from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_03/assets")

lines = [
    "Huge difference, right? With just one follow-up prompt, the coastline smoothed out, Act 4 turned into real highway traffic beside a Tokyo street, and Act 5 became a crisp throughput chart.",
    "Still, pure code can't invent real geography—look at the Yamanote Loop with no actual street map underneath. Without supplying real map images, you hit a ceiling.",
]

chunks = []
cur = 0.0
pause = np.zeros(int(SR * 0.28), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=0.98)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    print(f"Outro Line {idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.28

sf.write(str(out_dir / "audio_batch3_outro.wav"), np.concatenate(chunks), SR)
print(f"OUTRO TOTAL: {cur:.2f}s")
