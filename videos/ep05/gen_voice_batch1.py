from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_01/assets")

lines = [
    "This GitHub repo racked up nearly six thousand stars in just three weeks—look at the first commit, December fourth.",
    "Right now, YouTube and TikTok creators are sharing it everywhere.",
    "And honestly, the pitch is hard to ignore: one hundred thirty-two viral styles—from Vox and Kurzgesagt to Fern—built in pure code, with one prompt, for zero dollars.",
    "Basically, it makes it sound like you can replace an entire editing team with one Enter key.",
    "Sounds great—except when something on the internet looks this easy, there's usually a catch.",
    "So I installed it for real, recorded every step, and tested both 2D and 3D to see what actually works.",
]

chunks = []
cur = 0.0
pause = np.zeros(int(SR * 0.22), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.03)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    print(f"Line {idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.22

sf.write(str(out_dir / "audio_batch1.wav"), np.concatenate(chunks), SR)
print(f"TOTAL: {cur:.2f}s")
