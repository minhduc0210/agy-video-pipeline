import json
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")

lines = [
    "This simple map Short has nearly 10 million views.",
    "And it is not a lucky one-off\u2014this entire channel is packed with million-view map animations using the exact same format.",
    "Normally, people tell you to buy After Effects, pay for expensive map plugins, or burn through paid Claude Code credits just to automate edits like this.",
    "To be honest, not long ago, everyone treated Claude and ChatGPT as the untouchable kings\u2014while Gemini was written off as the weak option.",
    "But things have flipped fast. Inside Google Antigravity, Gemini has caught right up\u2014it handles complex multi-file code, reasons cleanly, and burns way fewer tokens while staying free to start.",
    "I wanted to test how far it could go on a real visual challenge\u2014recreating this viral map style 100% in code.",
    "Here is a quick look at what we are going to build today.",
    "And in the next few minutes, I will walk you through the exact workflow\u2014starting from a blank folder, all the way to the final side-by-side comparison."
]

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

cur_samples = 0
for idx, text in enumerate(lines, 1):
    chunks = []
    for _, _, audio in pipeline(text, voice=voice, speed=1.0):
        chunks.append(audio)
    seg = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)
    start_sec = cur_samples / SR
    end_sec = (cur_samples + len(seg)) / SR
    segments.append(seg)
    segments.append(pause_line)
    cur_samples += len(seg) + len(pause_line)

    srt_entries.append(f"{idx}\n{fmt_srt(start_sec)} --> {fmt_srt(end_sec)}\n{text}\n")
    json_entries.append({
        "id": idx,
        "section": "01 // HOOK & PROOF",
        "start": round(start_sec, 3),
        "end": round(end_sec, 3),
        "text": text
    })

full_audio = np.concatenate(segments) if segments else np.zeros(0, dtype=np.float32)
sf.write("videos/ep02_map_tutorial/assets/audio_batch1.wav", full_audio, SR)

with open("videos/ep02_map_tutorial/assets/subtitles_batch1.srt", "w", encoding="utf-8") as f:
    f.write("\n".join(srt_entries))

with open("videos/ep02_map_tutorial/assets/timestamps_batch1.json", "w", encoding="utf-8") as f:
    json.dump(json_entries, f, indent=2)

print(f"Saved audio_batch1.wav ({len(full_audio)/SR:.2f}s), {len(json_entries)} lines")
