import os
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

os.makedirs("brand", exist_ok=True)
pipeline = KPipeline(lang_code="a")

v_michael = pipeline.load_voice("am_michael")
v_puck = pipeline.load_voice("am_puck")
channel_voice = 0.70 * v_michael + 0.30 * v_puck

torch.save(channel_voice, "brand/channel_voice.pt")
print("Saved custom voice profile to brand/channel_voice.pt")

sample_text = (
    "Most creators pay twenty dollars a month for AI voiceovers. "
    "But you can run studio-grade speech locally on a standard CPU for zero dollars."
)
chunks = [audio for _, _, audio in pipeline(sample_text, voice=channel_voice, speed=1.08)]
sf.write("videos/test_ep01/voice_sample_v2.wav", np.concatenate(chunks), 24000)
print("Saved videos/test_ep01/voice_sample_v2.wav")
