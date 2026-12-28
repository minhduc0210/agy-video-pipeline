import json
from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_02/assets")
out_dir.mkdir(parents=True, exist_ok=True)

lines = [
    "Getting started takes two minutes.",
    "Click Code on GitHub, copy the HTTPS link, open your terminal, type git clone, and paste the link you just copied.",
    "If you run into an error like this, it just means Git isn't installed on your machine yet.",
    "Open your browser, search for Git download, click the very first link, and choose the installer for your OS—I'm on Windows, so I'll click Git for Windows x64 Setup, download it, and click Next through the setup.",
    "Now open the cloned folder in Antigravity IDE—or any editor you like; honestly, Antigravity alone is enough even if you've never touched code.",
    "Inside, the repo boils down to three core folders: skills, styles, and core—handling voiceovers, sound effects, overlap checks, and MP4 rendering.",
    "To install everything, you can run npm i in the terminal—or just tell Antigravity to install all required dependencies.",
    "Watch what it does: it installs edge-tts, verifies Python and FFmpeg, and runs the unit tests automatically.",
    "And just like that, Antigravity prints out the full summary—everything installed, verified, and ready to go, with zero paid API keys.",
]

chunks = []
cur = 0.0
pauses_after = [0.55, 0.90, 0.70, 0.85, 0.75, 0.75, 0.80, 0.80, 0.0]
line_meta = []

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=0.95)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    print(f"Line {idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
    line_meta.append({"line": idx + 1, "start": round(cur, 3), "end": round(cur + dur, 3), "text": text})
    chunks.append(seg)
    cur += dur
    p = pauses_after[idx]
    if p > 0:
        chunks.append(np.zeros(int(SR * p), dtype=np.float32))
        cur += p

wav_path = out_dir / "audio_batch2.wav"
sf.write(str(wav_path), np.concatenate(chunks), SR)
print(f"TOTAL AUDIO: {cur:.2f}s -> {wav_path}")
