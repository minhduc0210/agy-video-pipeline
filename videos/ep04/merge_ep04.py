import subprocess
import json
from pathlib import Path

files = [
    r"d:\test-hyper\videos\ep04\batches\batch_01\out\render.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_02\out\render.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_03\out\render.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_04\out\render.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_05\out\render.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_06\renders\batch_06_2026-12-23_16-57-13.mp4",
    r"d:\test-hyper\videos\ep04\batches\batch_07\renders\batch_07_2026-12-23_17-49-41.mp4",
]

durs = []
for f in files:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", f],
        text=True,
    )
    d = float(json.loads(out)["format"]["duration"])
    durs.append(d)
    print(f"{Path(f).parent.parent.name}: {d:.3f}s")

fade = 0.35
inputs = []
for f in files:
    inputs.extend(["-i", f])

v_filters = []
a_filters = []

# Normalize fps/timebase/sample_rate so xfade & acrossfade never drift
for i in range(len(files)):
    v_filters.append(f"[{i}:v]fps=30,settb=AVTB,format=yuv420p[v{i}]")
    a_filters.append(f"[{i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a{i}]")

cur_offset = durs[0] - fade
v_prev = "v0"
a_prev = "a0"

for i in range(1, len(files)):
    v_out = "vout" if i == len(files) - 1 else f"vx{i}"
    a_out = "aout" if i == len(files) - 1 else f"ax{i}"
    v_filters.append(f"[{v_prev}][v{i}]xfade=transition=dissolve:duration={fade}:offset={cur_offset:.3f}[{v_out}]")
    a_filters.append(f"[{a_prev}][a{i}]acrossfade=d={fade}:c1=tri:c2=tri[{a_out}]")
    v_prev = v_out
    a_prev = a_out
    if i < len(files) - 1:
        cur_offset += durs[i] - fade

filter_complex = ";".join(v_filters + a_filters)
out_path = r"d:\test-hyper\videos\ep04\ep04_final.mp4"

cmd = [
    "ffmpeg", "-y",
    *inputs,
    "-filter_complex", filter_complex,
    "-map", "[vout]",
    "-map", "[aout]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k",
    "-movflags", "+faststart",
    out_path,
]

print("Running FFmpeg merge...")
subprocess.run(cmd, check=True)
print(f"DONE -> {out_path}")
