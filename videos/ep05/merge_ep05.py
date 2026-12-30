import json
import subprocess
from pathlib import Path

BATCHES = [
    Path("videos/ep05/batches/batch_01/renders/batch_01_2026-12-28_17-08-48.mp4"),
    Path("videos/ep05/batches/batch_02/renders/batch_02.mp4"),
    Path("videos/ep05/batches/batch_03/renders/batch_03_2026-12-29_15-20-53_6c280e34ca85.mp4"),
    Path("videos/ep05/batches/batch_04/renders/batch_04_2026-12-29_17-20-12_c832b7d9c98d.mp4"),
    Path("videos/ep05/batches/batch_05/renders/batch_05_2026-12-30_14-19-47_c5d568b17324.mp4"),
    Path("videos/ep05/batches/batch_06/renders/batch_06_2026-12-30_15-26-55_f70b4229d1f6.mp4"),
]
OUT_PATH = Path("videos/ep05/ep05_final.mp4")

PAUSE_PAD = 1.60   # ~1.6s breathing pause at the end of batches 1..5
XFADE_DUR = 0.45   # 0.45s smooth dissolve transition


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)],
        text=True,
    )
    return float(json.loads(out)["format"]["duration"])


durs = [probe_duration(p) for p in BATCHES]
for i, (p, d) in enumerate(zip(BATCHES, durs), 1):
    print(f"Batch {i}: {d:.2f}s | {p.name}")

inputs = []
for p in BATCHES:
    inputs.extend(["-i", str(p)])

fc_lines = []
# Normalize fps=60, 1920x1080, 48kHz stereo, and add ~1.6s hold-frame pause to batches 1..5
eff_durs = []
for i, d in enumerate(durs):
    if i < len(BATCHES) - 1:
        fc_lines.append(
            f"[{i}:v]fps=60,scale=1920:1080:force_original_aspect_ratio=decrease,"
            f"pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p,"
            f"tpad=stop_mode=clone:stop_duration={PAUSE_PAD}[v{i}];"
        )
        fc_lines.append(
            f"[{i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,"
            f"apad=pad_dur={PAUSE_PAD}[a{i}];"
        )
        eff_durs.append(d + PAUSE_PAD)
    else:
        fc_lines.append(
            f"[{i}:v]fps=60,scale=1920:1080:force_original_aspect_ratio=decrease,"
            f"pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v{i}];"
        )
        fc_lines.append(
            f"[{i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a{i}];"
        )
        eff_durs.append(d)

# Chain xfade (dissolve) + acrossfade
cur_v = "[v0]"
cur_a = "[a0]"
cur_len = eff_durs[0]

for i in range(1, len(BATCHES)):
    offset = round(cur_len - XFADE_DUR, 3)
    out_v = f"[vx{i}]" if i < len(BATCHES) - 1 else "[vout]"
    out_a = f"[ax{i}]" if i < len(BATCHES) - 1 else "[aout]"
    fc_lines.append(f"{cur_v}[v{i}]xfade=transition=dissolve:duration={XFADE_DUR}:offset={offset}{out_v};")
    fc_lines.append(f"{cur_a}[a{i}]acrossfade=d={XFADE_DUR}{out_a};")
    cur_v = out_v
    cur_a = out_a
    cur_len = cur_len + eff_durs[i] - XFADE_DUR

fc_lines[-1] = fc_lines[-1].rstrip(";")
filter_complex = "\n".join(fc_lines)

cmd = [
    "ffmpeg", "-y",
    *inputs,
    "-filter_complex", filter_complex,
    "-map", "[vout]", "-map", "[aout]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k",
    "-movflags", "+faststart",
    str(OUT_PATH),
]

print(f"\nMerging 6 batches -> {OUT_PATH} (expected ~{cur_len:.1f}s)...")
subprocess.run(cmd, check=True)
final_dur = probe_duration(OUT_PATH)
size_mb = OUT_PATH.stat().st_size / (1024 * 1024)
print(f"DONE! {OUT_PATH} | {final_dur:.2f}s ({final_dur/60:.2f} min) | {size_mb:.1f} MB")
