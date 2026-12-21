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
    "Right now, the animation moves fast and tells the story visually—but a What If video really comes alive with a dramatic narrator.",
    "For the voiceover, I use ElevenLabs, and I've left my link in the description so you can follow along.",
    "Head into Text to Speech, open the Voice Library, and filter by language and gender to audition voices until you find one that fits your channel.",
    "Next, tune the voice settings: Stability controls how expressive or consistent the delivery is, Similarity keeps it close to the original voice, and Clone Strength only applies to professional voice clones—so I start at 45% stability, 75% similarity, and 0% clone strength.",
    "Then, add emotion tags like curious, excited, or tense to guide the pacing.",
    "Once the tags are set, paste your script in and hit Generate.",
    "When I listened back, the tone shifted a bit too much on the building excitement line—so I bumped Stability up to 50%, Similarity to 85%, and hit Regenerate for a much more consistent read.",
    "Download that final MP3, drop it into your kit's audio folder, and let your AI agent sync the final render."
]

out_dir = Path("videos/ep03/assets")
out_dir.mkdir(parents=True, exist_ok=True)

segments = []
json_entries = []
pause_line = np.zeros(int(SR * 0.22), dtype=np.float32)

cur_samples = 0
for idx, text in enumerate(lines, 1):
    chunks = []
    for _, _, audio in pipeline(text, voice=voice, speed=1.02):
        chunks.append(audio)
    seg = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)
    start_sec = cur_samples / SR
    end_sec = (cur_samples + len(seg)) / SR
    segments.append(seg)
    segments.append(pause_line)
    json_entries.append({"id": idx, "start": round(start_sec, 3), "end": round(end_sec, 3), "text": text})
    cur_samples += len(seg) + len(pause_line)

full_audio = np.concatenate(segments) if segments else np.zeros(0, dtype=np.float32)
sf.write(out_dir / "audio_batch5.wav", full_audio, SR)
(out_dir / "timestamps_batch5.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch5.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
