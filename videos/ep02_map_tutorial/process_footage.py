import os
import subprocess
from pathlib import Path

ROOT = Path("videos/ep02_map_tutorial")
IN_DIR = ROOT / "footage"
OUT_DIR = ROOT / "footage_processed"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Ensure ffmpeg is in PATH
env = os.environ.copy()
for reg_path in [
    r"C:\Users\duchqm\AppData\Local\Microsoft\WinGet\Links",
]:
    if os.path.isdir(reg_path) and reg_path not in env.get("PATH", ""):
        env["PATH"] = reg_path + ";" + env.get("PATH", "")

def run_ffmpeg(args, label):
    print(f"[FFMPEG] {label}...")
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"] + args
    subprocess.run(cmd, check=True, env=env)
    print(f"  -> Done: {label}")

# 1. Clip 1: 11s-32s (1x, mask 'Hey Minh,'), 32s-180s (8x), 180s-220s (1.5x), 220s-305s (8x)
c1 = str(IN_DIR / "01_initiateproject_pastefile_installdependency_generateoutput.mp4")
f1 = (
    "[0:v]trim=start=11:end=32,setpts=PTS-STARTPTS,"
    "drawbox=x=880:y=460:w=116:h=40:color=0x030303@1.0:t=fill[v0];"
    "[0:v]trim=start=32:end=180,setpts=(PTS-STARTPTS)/8.0[v1];"
    "[0:v]trim=start=180:end=220,setpts=(PTS-STARTPTS)/1.5[v2];"
    "[0:v]trim=start=220:end=305,setpts=(PTS-STARTPTS)/8.0[v3];"
    "[v0][v1][v2][v3]concat=n=4:v=1:a=0,fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,"
    "pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x030303[out]"
)
run_ffmpeg(["-i", c1, "-filter_complex", f1, "-map", "[out]", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", str(OUT_DIR / "clip01_setup_prompt.mp4")], "clip01_setup_prompt.mp4")

# 2. Clip 2: 0s-25s (1.5x), 25s-152s (8x)
c2 = str(IN_DIR / "02_chooseoption_installdependency.mp4")
f2 = (
    "[0:v]trim=start=0:end=25,setpts=(PTS-STARTPTS)/1.5[v0];"
    "[0:v]trim=start=25:end=152,setpts=(PTS-STARTPTS)/8.0[v1];"
    "[v0][v1]concat=n=2:v=1:a=0,fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,"
    "pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x030303[out]"
)
run_ffmpeg(["-i", c2, "-filter_complex", f2, "-map", "[out]", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", str(OUT_DIR / "clip02_draft1_build.mp4")], "clip02_draft1_build.mp4")

# 3. Clip 3: 5s-18s (1x - glitching draft 1)
c3 = str(IN_DIR / "03_first_draft.mp4")
f3 = (
    "[0:v]trim=start=5:end=18,setpts=PTS-STARTPTS,fps=30,"
    "scale=1920:1080:force_original_aspect_ratio=decrease,"
    "pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x030303[out]"
)
run_ffmpeg(["-i", c3, "-filter_complex", f3, "-map", "[out]", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", str(OUT_DIR / "clip03_draft1_glitch.mp4")], "clip03_draft1_glitch.mp4")

# 4. Clip 4: 0s-25s (1x), 25s-90s (6x), 90s-536s (20x)
c4 = str(IN_DIR / "04_wait_for_fixing_first_draft.mp4")
f4 = (
    "[0:v]trim=start=0:end=25,setpts=PTS-STARTPTS[v0];"
    "[0:v]trim=start=25:end=90,setpts=(PTS-STARTPTS)/6.0[v1];"
    "[0:v]trim=start=90:end=536,setpts=(PTS-STARTPTS)/20.0[v2];"
    "[v0][v1][v2]concat=n=3:v=1:a=0,fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,"
    "pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x030303[out]"
)
run_ffmpeg(["-i", c4, "-filter_complex", f4, "-map", "[out]", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", str(OUT_DIR / "clip04_fix_glitch.mp4")], "clip04_fix_glitch.mp4")

# 5. Clip 5: 0s-25s (1x), 25s-510s (20x), 510s-594s (1x) + mask bottom-right Activate Windows
c5 = str(IN_DIR / "05_waiting_for_fixing_second_draft_and_output.mp4")
f5 = (
    "[0:v]trim=start=0:end=25,setpts=PTS-STARTPTS[v0];"
    "[0:v]trim=start=25:end=510,setpts=(PTS-STARTPTS)/20.0[v1];"
    "[0:v]trim=start=510:end=594,setpts=PTS-STARTPTS[v2];"
    "[v0][v1][v2]concat=n=3:v=1:a=0,fps=30,"
    "drawbox=x=1560:y=920:w=360:h=106:color=0x0A0B0E@1.0:t=fill,"
    "scale=1920:1080:force_original_aspect_ratio=decrease,"
    "pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x030303[out]"
)
run_ffmpeg(["-i", c5, "-filter_complex", f5, "-map", "[out]", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", str(OUT_DIR / "clip05_fix_flags_v2.mp4")], "clip05_fix_flags_v2.mp4")

print("ALL 5 CLIPS PROCESSED SUCCESSFULLY!")
