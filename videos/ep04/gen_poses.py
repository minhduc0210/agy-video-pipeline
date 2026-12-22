import os


def make_spaceman(pose: str) -> str:
    arm_l = {
        "idle": "M 68 122 Q 44 142 52 162",
        "coin": "M 68 122 Q 46 144 56 160",
        "run1": "M 68 120 Q 38 100 32 82",
        "run2": "M 68 124 Q 42 152 54 172",
        "panic": "M 68 116 Q 34 78 28 52",
    }[pose]
    arm_r = {
        "idle": "M 132 122 Q 156 142 148 162",
        "coin": "M 132 120 Q 162 102 174 88",
        "run1": "M 132 124 Q 158 152 146 172",
        "run2": "M 132 120 Q 162 100 168 82",
        "panic": "M 132 116 Q 166 78 172 52",
    }[pose]
    leg_l = {
        "idle": "M 84 174 L 82 212",
        "coin": "M 84 174 L 82 212",
        "run1": "M 84 174 Q 68 196 52 206",
        "run2": "M 84 174 Q 98 196 112 208",
        "panic": "M 84 174 Q 62 198 48 202",
    }[pose]
    leg_r = {
        "idle": "M 116 174 L 118 212",
        "coin": "M 116 174 L 118 212",
        "run1": "M 116 174 Q 130 196 144 208",
        "run2": "M 116 174 Q 100 196 86 206",
        "panic": "M 116 174 Q 138 198 152 202",
    }[pose]
    coin_el = (
        '<circle cx="178" cy="78" r="13" fill="#FFD349"/>'
        '<circle cx="178" cy="78" r="8" fill="#A855F7" opacity="0.85"/>'
        if pose == "coin"
        else ""
    )
    eyes = (
        '<ellipse cx="88" cy="78" rx="5" ry="7" fill="#FFFFFF"/>'
        '<ellipse cx="112" cy="78" rx="5" ry="7" fill="#FFFFFF"/>'
        if pose == "panic"
        else '<circle cx="88" cy="78" r="4" fill="#78EBF9"/>'
        '<circle cx="112" cy="78" r="4" fill="#78EBF9"/>'
    )
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
  <defs>
    <linearGradient id="visor" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3A5F"/>
      <stop offset="100%" stop-color="#0B192C"/>
    </linearGradient>
  </defs>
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
  {eyes}
  {coin_el}
</svg>
"""


for folder in [
    "D:/ep04_test_neon_pro/test_assets",
    "D:/ep04_test_carbon_pro/test_assets",
]:
    for pose in ["idle", "coin", "run1", "run2", "panic"]:
        p = os.path.join(folder, f"spaceman_{pose}.svg")
        with open(p, "w", encoding="utf-8") as f:
            f.write(make_spaceman(pose))
    print("Generated 5 pose SVGs in", folder)
