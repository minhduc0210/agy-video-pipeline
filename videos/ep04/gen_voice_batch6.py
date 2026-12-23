import json
from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep04/batches/batch_06/assets")

def synth(lines, name):
    chunks = []
    cur = 0.0
    pause = np.zeros(int(SR * 0.22), dtype=np.float32)
    for idx, text in enumerate(lines):
        parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.03)]
        seg = np.concatenate(parts)
        chunks.append(seg)
        cur += len(seg) / SR
        if idx < len(lines) - 1:
            chunks.append(pause)
            cur += 0.22
    sf.write(str(out_dir / name), np.concatenate(chunks), SR)
    print(f"{name}: {cur:.2f}s")
    return cur

d1 = synth(["Now we have all three finished videos. Let's put them head-to-head with the exact same ElevenLabs voiceover—from start to finish—and see which model actually delivers."], "audio_batch6_p1.wav")
d2 = synth([
    "So I asked each model to grade its own work. Helium gave itself a generous seven point five. Neon rated itself eight point five, and Carbon claimed nine out of ten.",
    "Here's my honest creator grade: Helium is a five point five—impressive for zero dollars, but too stiff. Carbon earns an eight point eight for polish, while Neon scores a solid eight point five—delivering ninety percent of Carbon's look at a fraction of the cost.",
], "audio_batch6_p2.wav")
