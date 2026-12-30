import json
from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
PAUSE_SEC = 0.45
PAUSE = np.zeros(int(SR * PAUSE_SEC), dtype=np.float32)
out_dir = Path("videos/ep05/batches/batch_06/assets")
out_dir.mkdir(parents=True, exist_ok=True)

voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipe = KPipeline(lang_code="a")

lines = [
    "If you want to test this repo yourself, I put the GitHub link right in the description — along with ElevenLabs if you want to upgrade from the default free voiceover.",
    "If you enjoyed this honest breakdown and want to see more real-world AI tests like this, go ahead and hit subscribe right now.",
    "And drop a comment below telling me which of the one hundred thirty-two styles you want me to put under the microscope next.",
]

chunks = []
cur = 0.0
words = []
line_timings = []

for i, txt in enumerate(lines):
    seg_parts = []
    line_offset = cur
    sub_offset = 0.0
    for res in pipe(txt, voice=voice, speed=0.98):
        audio = res.audio.cpu().numpy() if hasattr(res.audio, "cpu") else np.asarray(res.audio)
        seg_dur = len(audio) / SR
        if res.tokens:
            for tok in res.tokens:
                w = (tok.text or "").strip()
                if not w or tok.start_ts is None or tok.end_ts is None:
                    continue
                words.append({
                    "w": w,
                    "s": round(line_offset + sub_offset + float(tok.start_ts), 2),
                    "e": round(line_offset + sub_offset + float(tok.end_ts), 2),
                })
        seg_parts.append(audio)
        sub_offset += seg_dur
    seg = np.concatenate(seg_parts)
    dur = len(seg) / SR
    line_timings.append({"line": i + 1, "start": round(cur, 3), "end": round(cur + dur, 3), "dur": round(dur, 3), "text": txt})
    print(f"L{i+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {txt}")
    chunks.append(seg)
    cur += dur
    if i < len(lines) - 1:
        chunks.append(PAUSE)
        cur += PAUSE_SEC

sf.write(str(out_dir / "audio_batch6.wav"), np.concatenate(chunks), SR)
print(f"\nTOTAL audio_batch6.wav: {cur:.2f}s")
print("WORDS:", " ".join(f"{w['w']}[{w['s']}]" for w in words))

with open(out_dir / "timings_batch6.json", "w", encoding="utf8") as f:
    json.dump({"total": round(cur, 3), "lines": line_timings, "words": words}, f, indent=2)
print("Saved timings_batch6.json")
