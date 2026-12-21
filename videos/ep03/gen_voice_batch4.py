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
    "Now, the first draft won't be perfect right away—and that's completely normal when working with AI.",
    "When I checked the first preview, it felt too slow, almost like a slideshow, and the office room was missing the coworkers mentioned in the story.",
    "So I told the AI to strip out the big text boxes, add two shocked coworkers and two investigators, and cut to a new angle every one to two seconds.",
    "While the agent edits the character classes and rebuilds the scenes, it takes a couple of minutes to update the timeline.",
    "Once it finished, the coworkers were finally interacting on screen—but the pacing between shots still needed to move way faster.",
    "So I sent a second prompt telling it to speed up every cut under two seconds and animate the backgrounds.",
    "Again, the agent updates the camera cuts and background animations automatically, and in a few seconds the new preview is ready.",
    "Now every beat snaps much faster, with scrolling code and rising charts keeping the screen alive.",
    "From there, I kept refining the details—adding physical actions like picking up a coffee mug, slamming the Enter key, replacing a slow couch scene with a fast walk past houses and cash, and cleaning up small visual bugs.",
    "After a few rounds of tweaks, the video already hit about 80% of what I had in mind—and if you want it even closer to perfection, you just keep telling the AI what to adjust."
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
sf.write(out_dir / "audio_batch4.wav", full_audio, SR)
(out_dir / "timestamps_batch4.json").write_text(json.dumps(json_entries, indent=2), encoding="utf8")
print(f"OK audio_batch4.wav -> {cur_samples / SR:.2f}s ({len(lines)} lines)")
for e in json_entries:
    print(f"  Line {e['id']}: {e['start']}s -> {e['end']}s")
