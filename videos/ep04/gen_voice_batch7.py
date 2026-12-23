from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep04/batches/batch_07/assets")

lines = [
    "So here's the real takeaway: you don't need the heaviest model to get great results—Neon gives you the sweet spot of speed, quality, and efficiency.",
    "And that's honestly why Antigravity is trending right now: it burns way fewer tokens than Claude or ChatGPT for the exact same workload, and if you're a student, getting a Pro account is surprisingly easy.",
    "Want to build videos like this yourself? I dropped the link to ElevenLabs and the full video kit we used right in the description.",
    "Subscribe for the engine breakdown next, and let me know in the comments which model won in your eyes.",
]

chunks = []
cur = 0.0
pause = np.zeros(int(SR * 0.25), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.03)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    print(f"Line {idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.25

sf.write(str(out_dir / "audio_batch7.wav"), np.concatenate(chunks), SR)
print(f"TOTAL: {cur:.2f}s")
