import numpy as np
import soundfile as sf
from kokoro import KPipeline

with open("scripts/test_ep01.md", "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip() and not line.startswith("#")]

text = " ".join(lines)
pipeline = KPipeline(lang_code="a")
chunks = [audio for _, _, audio in pipeline(text, voice="am_adam", speed=1.05)]
full_audio = np.concatenate(chunks)

out_path = "assets/audio/test_ep01.wav"
sf.write(out_path, full_audio, 24000)
print(f"Saved {out_path} ({len(full_audio) / 24000:.2f}s)")
