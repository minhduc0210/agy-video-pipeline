from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")

text = "And after rendering straight from HyperFrames, here is the finished result—100% free code, synced with ElevenLabs."
chunks = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.02)]
seg = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)

out_dir = Path("videos/ep03/batches/batch_06/assets")
out_dir.mkdir(parents=True, exist_ok=True)
sf.write(out_dir / "audio_batch6_intro.wav", seg, SR)
print(f"OK audio_batch6_intro.wav -> {len(seg) / SR:.2f}s")
