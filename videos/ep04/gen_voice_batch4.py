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
    "Alright, Free tier gave us a working video—but locked our character in place and burned twenty percent of the week. Time to turn off hard mode. Enter Neon on Pro—same prompt, high thinking.",
    "I hit Enter at zero-eighteen, and right away you can feel the difference in how Neon plans. Instead of rushing straight into code, it maps out every pose, scene cut, and camera curve first.",
    "Then it renders its own test frames, spots any alignment issues, and fixes them before touching the final export. Seven minutes flat—and the whole Short was done.",
    "What changed? Everything. Look at the output: our astronaut actually grabs the glowing coin, throws his hands up in panic, and sprints across the ground as the vortex opens.",
    "The purple-gold accretion disk warps the background smoothly, and the pacing locks onto every single beat of the voiceover.",
    "And here's the wild part—check the quota meter. Neon used just four percent of the five-hour session, dropping from ninety to eighty-six percent, and only two percent of the weekly cap.",
    "Do the math: that's roughly twenty-five Shorts per five-hour session, and fifty a week—without breaking a sweat.",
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
out_dir = Path("videos/ep04/batches/batch_04/assets")
out_wav = out_dir / "audio_batch4.wav"
out_ts = out_dir / "timestamps_batch4.json"
sf.write(str(out_wav), full, SR)
out_ts.write_text(json.dumps({"duration": round(cur, 3), "lines": timestamps}, indent=2), encoding="utf-8")

print(f"Generated {out_wav} ({cur:.2f}s)")
for t in timestamps:
    print(f"  [{t['start']:.2f}s - {t['end']:.2f}s] {t['text']}")
