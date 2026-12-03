import os
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

os.makedirs("brand", exist_ok=True)
pipeline = KPipeline(lang_code="a")

v_puck = pipeline.load_voice("am_puck")
v_bella = pipeline.load_voice("af_bella")
v_heart = pipeline.load_voice("af_heart")
v_adam = pipeline.load_voice("am_adam")

# Locked Pip Voice Profile: 45% am_puck + 25% af_bella + 15% af_heart + 15% am_adam
channel_voice = 0.45 * v_puck + 0.25 * v_bella + 0.15 * v_heart + 0.15 * v_adam

torch.save(channel_voice, "brand/channel_voice.pt")
print("Saved locked Pip voice profile to brand/channel_voice.pt")

if __name__ == "__main__":
    sample_text = (
        "Most creators pay twenty dollars a month for AI voiceovers. "
        "But you can run studio-grade speech locally on a standard CPU for zero dollars."
    )
    chunks = [audio for _, _, audio in pipeline(sample_text, voice=channel_voice, speed=1.10)]
    sf.write("videos/test_ep01/voice_sample_locked.wav", np.concatenate(chunks), 24000)
    print("Saved videos/test_ep01/voice_sample_locked.wav")
