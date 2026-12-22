import os, math

POSES = [
    # (filename, arm_l, arm_r, leg_l, leg_r, body_dy, tilt_deg, stretch_y, coin, eyes, glow)
    ("01_idle1", "M 68 122 Q 46 142 54 162", "M 132 122 Q 154 142 146 162", "M 84 174 L 82 212", "M 116 174 L 118 212", 0, 0, 1.0, False, "calm", 0.0),
    ("02_idle2", "M 68 124 Q 44 144 52 164", "M 132 124 Q 156 144 148 164", "M 84 174 L 82 212", "M 116 174 L 118 212", 2, 1, 1.0, False, "blink", 0.0),
    ("03_reach1", "M 68 122 Q 48 144 56 162", "M 132 124 Q 148 146 130 156", "M 84 174 L 82 212", "M 116 174 L 118 212", 1, 3, 1.0, False, "calm", 0.1),
    ("04_reach2", "M 68 122 Q 46 140 52 158", "M 132 122 Q 160 120 168 106", "M 84 174 L 82 212", "M 116 174 L 118 212", 0, -2, 1.0, True, "calm", 0.4),
    ("05_coin_glow", "M 68 120 Q 42 132 48 152", "M 132 118 Q 164 100 174 84", "M 84 174 L 82 212", "M 116 174 L 118 212", -2, -4, 1.0, True, "wide", 0.9),
    ("06_shock", "M 68 118 Q 36 102 32 82", "M 132 118 Q 164 102 168 82", "M 84 174 Q 76 196 74 210", "M 116 174 Q 124 196 126 210", -6, 0, 1.0, False, "panic", 0.3),
    ("07_float1", "M 68 118 Q 34 94 28 72", "M 132 120 Q 162 110 172 94", "M 84 174 Q 68 194 60 208", "M 116 174 Q 128 192 140 200", -8, -8, 1.0, False, "panic", 0.2),
    ("08_float2", "M 68 120 Q 38 110 28 94", "M 132 118 Q 166 94 172 72", "M 84 174 Q 72 192 60 200", "M 116 174 Q 132 194 140 208", -10, 8, 1.0, False, "panic", 0.2),
    ("09_run1", "M 68 120 Q 38 98 30 78", "M 132 124 Q 158 150 148 172", "M 84 174 Q 62 192 44 202", "M 116 174 Q 134 196 150 208", -4, 10, 1.0, False, "panic", 0.0),
    ("10_run2", "M 68 122 Q 46 122 36 132", "M 132 122 Q 154 122 164 132", "M 84 174 Q 78 196 72 212", "M 116 174 Q 122 196 128 212", 2, 12, 1.0, False, "panic", 0.0),
    ("11_run3", "M 68 124 Q 42 150 52 172", "M 132 120 Q 162 98 170 78", "M 84 174 Q 102 196 118 208", "M 116 174 Q 94 192 78 202", -4, 10, 1.0, False, "panic", 0.0),
    ("12_run4", "M 68 122 Q 52 140 48 156", "M 132 122 Q 148 140 152 156", "M 84 174 Q 88 196 90 212", "M 116 174 Q 112 196 110 212", 2, 8, 1.0, False, "panic", 0.0),
    ("13_panic1", "M 68 114 Q 34 74 26 48", "M 132 114 Q 166 74 174 48", "M 84 174 Q 60 194 46 198", "M 116 174 Q 140 194 154 198", -6, -12, 1.0, False, "panic", 0.3),
    ("14_panic2", "M 68 116 Q 40 84 34 60", "M 132 116 Q 160 84 166 60", "M 84 174 Q 66 198 56 206", "M 116 174 Q 134 198 144 206", -4, 12, 1.0, False, "panic", 0.4),
    ("15_panic3", "M 68 114 Q 30 68 24 40", "M 132 114 Q 170 68 176 40", "M 84 174 Q 58 188 42 188", "M 116 174 Q 142 188 158 188", -8, -16, 1.0, False, "panic", 0.5),
    ("16_panic4", "M 68 116 Q 36 80 32 54", "M 132 116 Q 164 80 168 54", "M 84 174 Q 68 202 62 212", "M 116 174 Q 132 202 138 212", -6, 16, 1.0, False, "panic", 0.6),
    ("17_stretch1", "M 68 112 Q 36 66 36 36", "M 132 112 Q 164 66 164 36", "M 84 174 Q 76 204 74 220", "M 116 174 Q 124 204 126 220", -6, -8, 1.18, False, "panic", 0.7),
    ("18_stretch2", "M 68 108 Q 44 58 48 24", "M 132 108 Q 156 58 152 24", "M 84 174 Q 82 210 84 228", "M 116 174 Q 118 210 116 228", -8, -10, 1.38, False, "panic", 0.85),
    ("19_stretch3", "M 68 102 Q 54 48 62 14", "M 132 102 Q 146 48 138 14", "M 84 174 Q 88 214 92 234", "M 116 174 Q 112 214 108 234", -10, -14, 1.62, False, "panic", 0.95),
    ("20_stretch4", "M 72 96 Q 66 40 78 8", "M 128 96 Q 134 40 122 8", "M 88 174 Q 94 218 96 238", "M 112 174 Q 106 218 104 238", -12, -18, 1.9, False, "panic", 1.0),
]

def render_svg(name, arm_l, arm_r, leg_l, leg_r, dy, tilt, sy, coin, eyes, glow):
    sx = round(1.0 / math.sqrt(sy), 3)
    fit = round(min(1.0, 1.15 / sy), 3) if sy > 1.15 else 1.0
    if eyes == "calm":
        eye_svg = '<circle cx="88" cy="78" r="4" fill="#78EBF9"/><circle cx="112" cy="78" r="4" fill="#78EBF9"/>'
    elif eyes == "blink":
        eye_svg = '<rect x="82" y="77" width="12" height="3" rx="1.5" fill="#78EBF9"/><rect x="106" y="77" width="12" height="3" rx="1.5" fill="#78EBF9"/>'
    elif eyes == "wide":
        eye_svg = '<circle cx="88" cy="78" r="6" fill="#FFD349"/><circle cx="112" cy="78" r="6" fill="#FFD349"/>'
    else:
        eye_svg = '<ellipse cx="88" cy="78" rx="5.5" ry="7.5" fill="#FFFFFF"/><ellipse cx="112" cy="78" rx="5.5" ry="7.5" fill="#FFFFFF"/>'

    coin_svg = (
        '<circle cx="176" cy="78" r="18" fill="#A855F7" opacity="0.45"/>'
        '<circle cx="176" cy="78" r="11" fill="#FFD349"/>'
        '<circle cx="176" cy="78" r="6" fill="#7E22CE"/>'
        if coin else ""
    )
    aura = f'<ellipse cx="100" cy="120" rx="70" ry="90" fill="#A855F7" opacity="{glow * 0.28:.2f}"/>' if glow > 0 else ""

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
  <defs>
    <linearGradient id="visor" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3A5F"/>
      <stop offset="100%" stop-color="#0B192C"/>
    </linearGradient>
  </defs>
  {aura}
  <g transform="translate(100 {120 + dy}) rotate({tilt}) scale({round(sx * fit, 3)} {round(sy * fit, 3)}) translate(-100 -120)">
    <rect x="62" y="108" width="76" height="58" rx="16" fill="#58A697"/>
    <path d="{leg_l}" stroke="#58A697" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="{leg_r}" stroke="#58A697" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="{leg_l}" stroke="#12547A" stroke-width="20" stroke-dasharray="1 100" stroke-dashoffset="-28" stroke-linecap="round" fill="none"/>
    <path d="{leg_r}" stroke="#12547A" stroke-width="20" stroke-dasharray="1 100" stroke-dashoffset="-28" stroke-linecap="round" fill="none"/>
    <rect x="68" y="106" width="64" height="74" rx="26" fill="#A5D6BE"/>
    <rect x="68" y="148" width="64" height="10" rx="5" fill="#FF5770"/>
    <rect x="86" y="122" width="28" height="18" rx="5" fill="#E2F8F3"/>
    <circle cx="94" cy="131" r="3" fill="#FFD349"/>
    <circle cx="106" cy="131" r="3" fill="#38BDF8"/>
    <path d="{arm_l}" stroke="#A5D6BE" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="{arm_r}" stroke="#A5D6BE" stroke-width="16" stroke-linecap="round" fill="none"/>
    <circle cx="100" cy="76" r="44" fill="#E2F8F3"/>
    <ellipse cx="100" cy="78" rx="32" ry="24" fill="url(#visor)"/>
    <ellipse cx="86" cy="68" rx="10" ry="5" fill="#38BDF8" opacity="0.45" transform="rotate(-20 86 68)"/>
    {eye_svg}
    {coin_svg}
  </g>
</svg>
"""

out_dir = "D:/ep04_test_carbon_pro/test_assets"
for old in ["spaceman_idle.svg", "spaceman_coin.svg", "spaceman_run1.svg", "spaceman_run2.svg", "spaceman_panic.svg"]:
    op = os.path.join(out_dir, old)
    if os.path.exists(op):
        os.remove(op)

for p in POSES:
    fn = f"spaceman_{p[0]}.svg"
    with open(os.path.join(out_dir, fn), "w", encoding="utf-8") as f:
        f.write(render_svg(*p))
print("Created 20 pose SVGs in", out_dir)
