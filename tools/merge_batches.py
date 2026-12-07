import re
import pathlib

root = pathlib.Path(r'd:\agy-video-pipeline\videos\ep01_50_ai_videos_trap')
batches = [
    ('batch1.html', 0.0,   29.5),
    ('batch2.html', 29.5,  57.0),
    ('batch3.html', 86.5,  45.0),
    ('batch4.html', 131.5, 53.6),
    ('batch5.html', 185.1, 45.0),
    ('batch6.html', 230.1, 17.3),
]

styles = []
bodies = []
scripts = []

for idx, (fname, start, dur) in enumerate(batches, 1):
    html = (root / fname).read_text(encoding='utf-8')
    prefix = f'b{idx}_'

    raw_styles = '\n'.join(m.group(1) for m in re.finditer(r'<style[^>]*>(.*?)</style>', html, re.S))
    bm = re.search(r'<body[^>]*>(.*?)</body>', html, re.S)
    body = bm.group(1) if bm else ''

    body_scripts = '\n'.join(re.findall(r'<script[^>]*>(.*?)</script>', body, re.S))
    body_clean = re.sub(r'<script[^>]*>.*?</script>', '', body, flags=re.S)
    body_clean = re.sub(r'<audio[^>]*>.*?</audio>', '', body_clean, flags=re.S)
    body_clean = re.sub(r'<div[^>]*id=["\']root["\'][^>]*>', '<div>', body_clean, count=1)

    # Collect all IDs in this batch's HTML and prefix them so batches never collide
    ids = set(re.findall(r'\bid=["\']([^"\']+)["\']', body_clean))
    for oid in sorted(ids, key=len, reverse=True):
        nid = prefix + oid
        body_clean = re.sub(rf'\bid=(["\']){re.escape(oid)}\1', f'id="{nid}"', body_clean)
        raw_styles = re.sub(rf'#{re.escape(oid)}\b', f'#{nid}', raw_styles)
        body_scripts = re.sub(rf'#{re.escape(oid)}\b', f'#{nid}', body_scripts)
        body_scripts = re.sub(rf'getElementById\(\s*(["\']){re.escape(oid)}\1\s*\)', f'getElementById("{nid}")', body_scripts)

    # Scope CSS rules to #batch-{idx}
    styles.append(f'/* === {fname} === */\n#batch-{idx} {{\n{raw_styles}\n}}')

    vis = 'opacity:1;' if idx == 1 else 'opacity:0;'
    bodies.append(f'<div id="batch-{idx}" class="batch-layer" style="{vis}">{body_clean}</div>')

    sc = body_scripts
    sc = re.sub(r'gsap\.timeline\(\s*\{[^}]*paused\s*:\s*true[^}]*\}\s*\)', 'gsap.timeline()', sc)
    sc = re.sub(r'window\.__timelines[^\n;]*;?', '', sc)
    sc = re.sub(r'tl\.seek\s*\(\s*0\s*\)\s*;?', '', sc)
    sc = re.sub(r'if\s*\(\s*window\.lucide\s*\)\s*lucide\.createIcons\(\)\s*;?', '', sc)
    sc = re.sub(r'lucide\.createIcons\(\)\s*;?', '', sc)
    scripts.append(f'''
      (() => {{
        {sc}
        masterTl.add(tl, {start});
      }})();
    ''')

out = f'''<!doctype html>
<html lang="en" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>EP01 — Master Composition (Full Video)</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <script src="antigravity_bg.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1920px; height: 1080px; overflow: hidden; background: #F4F6F8; }}
      #root {{ position: relative; width: 1920px; height: 1080px; }}
      .batch-layer {{ position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; pointer-events: none; }}
      {chr(10).join(styles)}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="247.4" data-width="1920" data-height="1080">
      <audio id="voiceover" src="audio.wav" data-start="0" data-duration="247.4"></audio>
      {chr(10).join(bodies)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      if (window.lucide) lucide.createIcons();
      const masterTl = gsap.timeline({{ paused: true }});
      masterTl.set('#batch-1', {{ opacity: 0 }}, 29.5).set('#batch-2', {{ opacity: 1 }}, 29.5)
              .set('#batch-2', {{ opacity: 0 }}, 86.5).set('#batch-3', {{ opacity: 1 }}, 86.5)
              .set('#batch-3', {{ opacity: 0 }}, 131.5).set('#batch-4', {{ opacity: 1 }}, 131.5)
              .set('#batch-4', {{ opacity: 0 }}, 185.1).set('#batch-5', {{ opacity: 1 }}, 185.1)
              .set('#batch-5', {{ opacity: 0 }}, 230.1).set('#batch-6', {{ opacity: 1 }}, 230.1);
      {chr(10).join(scripts)}
      window.__timelines["main"] = masterTl;
      masterTl.seek(0);
    </script>
  </body>
</html>'''

(root / 'master.html').write_text(out, encoding='utf-8')
(root / 'index.html').write_text(out, encoding='utf-8')
print('Merged master.html & index.html with scoped IDs successfully!')
