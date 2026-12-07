import re
import shutil
import pathlib

root = pathlib.Path(r'd:\agy-video-pipeline\videos\ep01_50_ai_videos_trap')
batches = [
    ('batch1', 'batch1.html', 0.0,   29.5),
    ('batch2', 'batch2.html', 29.5,  57.0),
    ('batch3', 'batch3.html', 86.5,  45.0),
    ('batch4', 'batch4.html', 131.5, 53.6),
    ('batch5', 'batch5.html', 185.1, 45.0),
    ('batch6', 'batch6.html', 230.1, 17.3),
]

# 1. Organize each batch into its own standalone folder: batch1/ .. batch6/
for folder, fname, start, dur in batches:
    bdir = root / folder
    bdir.mkdir(exist_ok=True)
    src = root / fname
    shutil.copy2(src, bdir / f'{folder.replace("batch", "batch_")}.html')
    shutil.copy2(src, bdir / 'index.html')

# 2. Extract batch HTML/CSS/JS for Shadow DOM mounting in master.html
batch_configs = []

for idx, (folder, fname, start, dur) in enumerate(batches, 1):
    html = (root / fname).read_text(encoding='utf-8')
    raw_styles = '\n'.join(m.group(1) for m in re.finditer(r'<style[^>]*>(.*?)</style>', html, re.S))
    # Make batch root transparent so unified signature_background + antigravity_bg.js shines through
    raw_styles = re.sub(r'\bhtml\s*,\s*body\b', ':host', raw_styles)
    raw_styles = re.sub(r'\bbody\b', ':host', raw_styles)
    raw_styles += '''
      :host { display: block; width: 1920px; height: 1080px; background: transparent !important; }
      #agy-ripple, .grid-bg, .vignette { display: none !important; }
    '''

    bm = re.search(r'<body[^>]*>(.*?)</body>', html, re.S)
    body = bm.group(1) if bm else ''

    body_scripts = '\n'.join(re.findall(r'<script[^>]*>(.*?)</script>', body, re.S))
    body_clean = re.sub(r'<script[^>]*>.*?</script>', '', body, flags=re.S)
    body_clean = re.sub(r'<audio[^>]*>.*?</audio>', '', body_clean, flags=re.S)
    body_clean = re.sub(r'<canvas[^>]*id=["\']agy-ripple["\'][^>]*>\s*</canvas>', '', body_clean, flags=re.S)

    sc = body_scripts
    # Remove standalone bg/timeline/lucide boilerplate; we drive them from masterTl & shadowRoot
    sc = re.sub(r'const\s+drawBg\s*=\s*initAntigravityBg\([^)]*\)\s*;?', '', sc)
    sc = re.sub(r'drawBg\([^)]*\)\s*;?', '', sc)
    sc = re.sub(r'gsap\.timeline\(\s*\{[^}]*paused\s*:\s*true[^}]*\}\s*\)', 'gsap.timeline()', sc)
    sc = re.sub(r'window\.__timelines[^\n;]*;?', '', sc)
    sc = re.sub(r'tl\.seek\s*\(\s*0\s*\)\s*;?', '', sc)
    sc = re.sub(r'if\s*\(\s*window\.lucide\s*\)\s*lucide\.createIcons\(\)\s*;?', '', sc)
    sc = re.sub(r'lucide\.createIcons\(\)\s*;?', '', sc)

    # Route document queries to shadowRoot (sr)
    sc = sc.replace('document.getElementById(', 'sr.getElementById(')
    sc = sc.replace('document.querySelector(', 'sr.querySelector(')
    sc = sc.replace('document.querySelectorAll(', 'sr.querySelectorAll(')

    # Route GSAP string selectors (including chained .to / .set / .from / .fromTo) to q(sel)
    sc = re.sub(
        r'(\.(?:to|from|fromTo|set))\(\s*(["\'][^"\']+["\'])',
        r'\1(q(\2)',
        sc
    )

    # Escape </script> if any and backticks for JS template literal
    html_payload = f'<style>{raw_styles}</style>{body_clean}'
    html_payload_esc = html_payload.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')

    batch_configs.append(f'''
      (() => {{
        const host = document.getElementById('slot-{idx}');
        const sr = host.attachShadow({{ mode: 'open' }});
        const tmp = document.createElement('div');
        tmp.style.display = 'none';
        tmp.innerHTML = `{html_payload_esc}`;
        document.body.appendChild(tmp);
        if (window.lucide) lucide.createIcons();
        while (tmp.firstChild) sr.appendChild(tmp.firstChild);
        tmp.remove();

        const q = (s) => (typeof s === 'string' ? sr.querySelectorAll(s) : s);
        {sc}
        masterTl.add(tl, {start});
      }})();
    ''')

master_html = f'''<!doctype html>
<html lang="en" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>EP01 — Master Composition (Shadow DOM + Unified BG)</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <script src="antigravity_bg.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background-color: #F4F6F8;
        background-image:
          linear-gradient(to right, rgba(17, 24, 39, 0.045) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(17, 24, 39, 0.045) 1px, transparent 1px);
        background-size: 48px 48px;
        font-family: 'Inter', sans-serif;
      }}
      #root {{ position: relative; width: 1920px; height: 1080px; }}
      #agy-ripple {{ position: absolute; inset: 0; width: 1920px; height: 1080px; z-index: 1; pointer-events: none; }}
      .vignette {{
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background: radial-gradient(circle at 50% 50%, transparent 62%, rgba(17, 24, 39, 0.08) 100%);
      }}
      .batch-slot {{
        position: absolute;
        inset: 0;
        width: 1920px;
        height: 1080px;
        z-index: 3;
        pointer-events: none;
      }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="247.4" data-width="1920" data-height="1080">
      <audio id="voiceover" src="audio.wav" data-start="0" data-duration="247.4"></audio>

      <!-- Unified Signature Background -->
      <canvas id="agy-ripple" width="1920" height="1080"></canvas>
      <div class="vignette"></div>

      <!-- 6 Isolated Shadow DOM Batch Slots -->
      <div id="slot-1" class="batch-slot" style="opacity:1;"></div>
      <div id="slot-2" class="batch-slot" style="opacity:0;"></div>
      <div id="slot-3" class="batch-slot" style="opacity:0;"></div>
      <div id="slot-4" class="batch-slot" style="opacity:0;"></div>
      <div id="slot-5" class="batch-slot" style="opacity:0;"></div>
      <div id="slot-6" class="batch-slot" style="opacity:0;"></div>
    </div>

    <script>
      window.__timelines = window.__timelines || {{}};
      const drawBg = window.initAntigravityBg ? window.initAntigravityBg('agy-ripple') : () => {{}};

      const masterTl = gsap.timeline({{
        paused: true,
        onUpdate: () => drawBg(masterTl.time())
      }});

      masterTl
        .set('#slot-1', {{ opacity: 0 }}, 29.5).set('#slot-2', {{ opacity: 1 }}, 29.5)
        .set('#slot-2', {{ opacity: 0 }}, 86.5).set('#slot-3', {{ opacity: 1 }}, 86.5)
        .set('#slot-3', {{ opacity: 0 }}, 131.5).set('#slot-4', {{ opacity: 1 }}, 131.5)
        .set('#slot-4', {{ opacity: 0 }}, 185.1).set('#slot-5', {{ opacity: 1 }}, 185.1)
        .set('#slot-5', {{ opacity: 0 }}, 230.1).set('#slot-6', {{ opacity: 1 }}, 230.1);

      {chr(10).join(batch_configs)}

      window.__timelines["main"] = masterTl;
      masterTl.seek(0);
      drawBg(0);
    </script>
  </body>
</html>'''

(root / 'master.html').write_text(master_html, encoding='utf-8')
(root / 'index.html').write_text(master_html, encoding='utf-8')
print('Built Shadow DOM master.html, index.html, and batch1..batch6 folders!')
