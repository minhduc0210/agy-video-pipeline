from pathlib import Path
import torch
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
voice = torch.load("brand/channel_voice.pt", weights_only=True)
pipeline = KPipeline(lang_code="a")
out_dir = Path("videos/ep05/batches/batch_04/assets")

scenes = {
    "s1_intro_3d.wav": [
        "2D editorial graphics worked well once we gave clear direction—because Canvas excels at typography, charts, and flat motion.",
        "Now comes the real test that everyone actually cares about: 3D.",
        "Usually, building a 3D documentary means opening Blender, rigging characters, setting volumetric lights, and waiting hours to render.",
    ],
    "s2_fern_setup.wav": [
        "Can pure Three.js code inside Antigravity pull off Fern's signature dark isometric crime style—with zero Blender?",
        "For this test, I gave it a completely fresh thirty-five-second heist story: a thief dropping through an unlocked ceiling vent to beat a ten-million-dollar laser grid.",
        "Same workflow: write the narration, sync the audio, build the Three.js scene, run readcheck, and render.",
    ],
    "s3_p1_review.wav": [
        "Here's Pass 1. Honestly, the opening second looks impressive. The dark concrete room, amber pedestal light, crimson lasers, and overhead floor plan prove Three.js can nail static mood and lighting.",
        "Here's the catch: once objects have to move and interact in 3D space, pure code starts breaking down in three obvious ways.",
        "First, look at the cyan security camera cone—it sweeps almost the entire floor right over the pedestal, completely contradicting the blind spot narration.",
        "Second, the thief is built from stiff geometric boxes, and at twenty seconds, clips straight through the closed glass case before it even lifts.",
        "Third, when it's time to steal the artifact, there's no hand grab—the gold object just floats into his chest and vanishes.",
    ],
    "s4_p2_fix.wav": [
        "This is why one-click 3D tutorials are misleading. You have to act like a real 3D director and debug the physics. Now watch the full thirty-five-second Pass 2 with its original audio.",
    ],
    "s5_outro_recap.wav": [
        "That's a massive jump in logic. The camera cone now hugs the outer corridor leaving a genuine dark blind spot, the thief pauses safely until the glass lifts, and an articulated arm actually reaches out to grab the artifact.",
        "Still, notice the ceiling of pure code: the character remains stylized geometric blocks—great for isometric diagrams and crime reconstructions, but it won't replace organic Blender character animation anytime soon.",
    ],
}

pause = np.zeros(int(SR * 0.25), dtype=np.float32)

for fname, lines in scenes.items():
    chunks = []
    cur = 0.0
    print(f"\n=== {fname} ===")
    for idx, text in enumerate(lines):
        parts = [audio for _, _, audio in pipeline(text, voice=voice, speed=0.98)]
        seg = np.concatenate(parts)
        dur = len(seg) / SR
        print(f"  L{idx+1}: {cur:.2f}s -> {cur + dur:.2f}s (dur {dur:.2f}s) | {text}")
        chunks.append(seg)
        cur += dur
        if idx < len(lines) - 1:
            chunks.append(pause)
            cur += 0.25
    sf.write(str(out_dir / fname), np.concatenate(chunks), SR)
    print(f"  TOTAL {fname}: {cur:.2f}s")
