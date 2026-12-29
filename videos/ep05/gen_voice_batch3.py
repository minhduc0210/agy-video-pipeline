from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_03/assets")

lines = [
    "Before picking a style, you can browse all one hundred thirty-two templates organized into eight categories—from SaaS launches and viral Shorts to True Crime and global maps—right inside the live gallery.",
    "Here's the first thing to know: this repo doesn't take an existing video and clone it, and it doesn't ship with a library of pre-made characters.",
    "Instead, AI reads a style's rulebook and writes code from scratch for your topic.",
    "Let's test vox-halftone—inspired by Vox's twelve-million-sub editorial style—on a thirty-five-second explainer about Tokyo's zero traffic jams.",
    "I'm feeding it a clean prompt telling it to follow the Vox palette, write the script, sync TTS, run readcheck, and render.",
    "While Antigravity works, notice how thorough it is: it builds audio alignment first, checks text overlaps automatically, and only then renders the MP4.",
    "Here's Pass 1. Let's actually watch what it built. Right away, the Vox palette, Georgia italic typography, and paper-fold texture feel authentic. Act 2's twelve-percent versus fifty-one-percent comparison and Act 3's Yamanote Loop chart are genuinely clear and well-paced.",
    "But look closely at Acts 1, 4, and 5—this is where pure code starts to struggle. The Tokyo Bay coastline is jagged and blocky, the street scene is just flat rectangles and dots instead of real cars, and the finale uses abstract circles that mean nothing without narration.",
    "That's the pure-code trap. So instead of giving up, I sent one targeted follow-up prompt telling Antigravity exactly how to fix Acts 1, 4, and 5.",
    "Now watch the full Pass 2 result. The coastline smooths out with real contour lines and a scale bar. In Act 4, those flat boxes transform into bumper-to-bumper highway traffic with brake lights beside a lively Tokyo street with crosswalks, a Shako Shomeisho parking bay, and a moving train. And Act 5 upgrades into a crisp nine-thousand versus fifty-thousand people-per-hour chart.",
    "Still, pure code can't invent real geography—look at the Yamanote Loop with no actual street map underneath. Without supplying real map images, you hit a ceiling.",
]

chunks = []
cur = 0.0
pause = np.zeros(int(SR * 0.28), dtype=np.float32)

for idx, text in enumerate(lines):
    parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=0.98)]
    seg = np.concatenate(parts)
    dur = len(seg) / SR
    print(f"Line {idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
    chunks.append(seg)
    cur += dur
    if idx < len(lines) - 1:
        chunks.append(pause)
        cur += 0.28

sf.write(str(out_dir / "audio_batch3.wav"), np.concatenate(chunks), SR)
print(f"TOTAL: {cur:.2f}s")
