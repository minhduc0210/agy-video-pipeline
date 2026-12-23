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
    "Neon already set a seriously high bar. So why would anyone burn extra quota on Carbon? Let's find out if the heavyweight actually punches harder—or just eats more tokens.",
    "Same prompt, high thinking, and I hit Enter.",
    "Right away, you can tell Carbon thinks much longer—planning deeper architecture, multi-ring shaders, and custom UI.",
    "It ran multiple self-review passes, checking keyframes and tweaking particle density before locking the final cut.",
    "Fifteen minutes and forty-eight seconds later—more than twice as long as Neon—the final Short finally finished rendering.",
    "And to be fair, the polish is real. Carbon added slick chapter title pills, synced bottom subtitles, and sharper multi-ring details around the black hole.",
    "Still, notice how the ground objects barely lift off—so even Carbon isn't magic.",
    "But then I checked the bill. Carbon burned twenty-three percent of the five-hour session—dropping from eighty-five down to sixty-two percent—and five percent of the weekly cap.",
    "That's nearly six times the session quota of Neon, limiting you to about four Shorts per five-hour window.",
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
out_dir = Path("videos/ep04/batches/batch_05/assets")
out_wav = out_dir / "audio_batch5.wav"
out_ts = out_dir / "timestamps_batch5.json"
sf.write(str(out_wav), full, SR)
out_ts.write_text(json.dumps({"duration": round(cur, 3), "lines": timestamps}, indent=2), encoding="utf-8")

print(f"Generated {out_wav} ({cur:.2f}s)")
for t in timestamps:
    print(f"  [{t['start']:.2f}s - {t['end']:.2f}s] {t['text']}")
