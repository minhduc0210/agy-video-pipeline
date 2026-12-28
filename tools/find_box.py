"""
tools/find_box.py — Pixel-exact Freeze-Frame Extractor + OCR Bounding Box Finder.

Usage:
  python tools/find_box.py <video.mp4> <timestamp_sec> "<search_text>" \
      --out-img <output_freeze.jpg> [--w 1700] [--h 900] [--pad 12] [--verify <verify.jpg>]

Extracts an exact WxH freeze-frame (matching CSS object-fit: cover), runs RapidOCR
to find the pixel-exact bounding box of <search_text>, and prints CSS coordinates
plus transformOrigin for HyperFrames zoom/highlight overlays.
"""

import argparse
import json
import subprocess
import sys
from pathlib import Path

import cv2
from rapidocr_onnxruntime import RapidOCR


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", help="Input video path")
    ap.add_argument("time", type=float, help="Timestamp in seconds")
    ap.add_argument("query", help="Case-insensitive substring to locate via OCR")
    ap.add_argument("--out-img", required=True, help="Path to save the extracted freeze-frame JPG")
    ap.add_argument("--w", type=int, default=1700, help="Target container width (default 1700)")
    ap.add_argument("--h", type=int, default=900, help="Target container height (default 900)")
    ap.add_argument("--pad", type=int, default=10, help="Padding in px around the detected box")
    ap.add_argument("--verify", default=None, help="Optional path to save debug image with drawn box")
    args = ap.parse_args()

    out_path = Path(args.out_img)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    vf = f"scale={args.w}:{args.h}:force_original_aspect_ratio=increase,crop={args.w}:{args.h}"
    subprocess.run(
        [
            "ffmpeg", "-y", "-ss", str(args.time), "-i", args.video,
            "-vframes", "1", "-vf", vf, "-q:v", "2", str(out_path),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )

    ocr = RapidOCR()
    result, _ = ocr(str(out_path))
    if not result:
        print(json.dumps({"found": False, "error": "No text detected"}))
        sys.exit(1)

    q = args.query.lower().replace(" ", "")
    matches = []
    for box, text, score in result:
        if q in text.lower().replace(" ", ""):
            xs = [p[0] for p in box]
            ys = [p[1] for p in box]
            x1 = max(0, int(min(xs)) - args.pad)
            y1 = max(0, int(min(ys)) - args.pad)
            x2 = min(args.w, int(max(xs)) + args.pad)
            y2 = min(args.h, int(max(ys)) + args.pad)
            w = x2 - x1
            h = y2 - y1
            cx_pct = round((x1 + w / 2) / args.w * 100, 1)
            cy_pct = round((y1 + h / 2) / args.h * 100, 1)
            matches.append({
                "text": text,
                "score": round(float(score), 3),
                "left": x1,
                "top": y1,
                "width": w,
                "height": h,
                "transformOrigin": f"{cx_pct}% {cy_pct}%",
                "css": f"top:{y1}px; left:{x1}px; width:{w}px; height:{h}px;",
            })

    if not matches:
        all_texts = [t for _, t, _ in result]
        print(json.dumps({"found": False, "query": args.query, "available_sample": all_texts[:30]}, indent=2))
        sys.exit(1)

    best = matches[0]
    if args.verify:
        img = cv2.imread(str(out_path))
        cv2.rectangle(img, (best["left"], best["top"]), (best["left"] + best["width"], best["top"] + best["height"]), (0, 165, 255), 4)
        cv2.imwrite(args.verify, img)

    print(json.dumps({"found": True, "best": best, "all_matches": matches}, indent=2))


if __name__ == "__main__":
    main()
