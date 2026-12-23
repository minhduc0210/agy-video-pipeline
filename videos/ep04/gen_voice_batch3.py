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
    "Let's start with everyone's favorite price tag: zero dollars. Helium on the Free tier, set to medium thinking.",
    "I pasted the prompt at zero-thirty, hit Enter, and watched.",
    "Five minutes and ten seconds later, it actually finished—not a crash, not a five-hour lock, a full 36-second video.",
    "It even ran its own frame checks automatically, catching layout issues before rendering the final MP4.",
    "Then it moved straight into the final render—stitching all one thousand eighty frames together and muxing the audio automatically.",
    "Now, let's look closely at what Helium actually built. The backgrounds and color palette are surprisingly solid—it nailed the bright park, the purple vortex, and the glowing ring.",
    "But look closer at our astronaut: he's frozen in one stiff pose from start to finish, with faint wireframe lines around his arms.",
    "In scene three, instead of stretching into plasma, he just floats.",
    "And in scene four, Earth stays a completely intact circle—zero cracks.",
    "Then came the real catch: that single 36-second Short ate twenty percent of the entire Free weekly quota—dropping from ninety-nine percent down to seventy-nine. At that rate, you're capped at about five Shorts a week.",
]

chunks = []
timestamps = []
cur = 0.0
pause = np.zeros(int(SR * 0.22), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=1.03)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    timestamps.append({"index": idx, "start": round(cur, 3), "end": round(cur + dur, 3), "text": text})
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.22

full = np.concatenate(chunks)
out_dir = Path("videos/ep04/batches/batch_03/assets")
out_wav = out_dir / "audio_batch3.wav"
out_ts = out_dir / "timestamps_batch3.json"
sf.write(str(out_wav), full, SR)
out_ts.write_text(json.dumps({"duration": round(cur, 3), "lines": timestamps}, indent=2), encoding="utf-8")

print(f"Generated {out_wav} ({cur:.2f}s)")
for t in timestamps:
    print(f"  [{t['start']:.2f}s - {t['end']:.2f}s] {t['text']}")
