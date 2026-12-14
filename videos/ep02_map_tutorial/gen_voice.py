import json
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")

with open("videos/ep02_map_tutorial/script.md", "r", encoding="utf-8") as f:
    raw_lines = [line.strip() for line in f]

def fmt_srt(sec):
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

segments = []
srt_entries = []
json_entries = []
pause_line = np.zeros(int(SR * 0.25), dtype=np.float32)
pause_section = np.zeros(int(SR * 0.65), dtype=np.float32)

cur_samples = 0
idx = 1
current_section = "01 // THE_TRAP"

for line in raw_lines:
    if not line or line.startswith("# ") or line.startswith("---") or line.startswith("["):
        continue
    if line.startswith("## "):
        current_section = line.replace("## ", "").strip()
        if segments:
            segments.append(pause_section)
            cur_samples += len(pause_section)
        continue
    chunks = [audio for _, _, audio in pipeline(line, voice=voice, speed=1.10)]
    if chunks:
        clip = np.concatenate(chunks)
        start_s = cur_samples / SR
        end_s = (cur_samples + len(clip)) / SR
        srt_entries.append(f"{idx}\n{fmt_srt(start_s)} --> {fmt_srt(end_s)}\n{line}\n")
        json_entries.append({"id": idx, "section": current_section, "start": round(start_s, 3), "end": round(end_s, 3), "text": line})
        idx += 1
        segments.append(clip)
        cur_samples += len(clip)
        segments.append(pause_line)
        cur_samples += len(pause_line)

full_audio = np.concatenate(segments)
sf.write("videos/ep02_map_tutorial/audio.wav", full_audio, SR)
with open("videos/ep02_map_tutorial/subtitles.srt", "w", encoding="utf-8") as f:
    f.write("\n".join(srt_entries))
with open("videos/ep02_map_tutorial/timestamps.json", "w", encoding="utf-8") as f:
    json.dump(json_entries, f, indent=2)

print(f"Saved audio.wav ({len(full_audio)/SR:.2f}s), subtitles.srt ({len(srt_entries)} lines), timestamps.json")
