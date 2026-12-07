import re
import pathlib

root = pathlib.Path(r'd:\agy-video-pipeline\videos\ep01_50_ai_videos_trap')
batches = ['batch2.html', 'batch3.html', 'batch4.html', 'batch5.html', 'batch6.html']

hook_re = re.compile(r'\s*const _drawBg = window\.initAntigravityBg.*?\n\s*\}\s*\n', re.S)
new_hook = '''
      const _drawBg = window.initAntigravityBg ? window.initAntigravityBg("agy-ripple") : () => {};
      const _prevUpd = tl.eventCallback("onUpdate");
      tl.eventCallback("onUpdate", () => { _drawBg(tl.time()); if (_prevUpd) _prevUpd(); });
      _drawBg(0);
'''

for fname in batches:
    p = root / fname
    txt = p.read_text(encoding='utf-8')
    txt = hook_re.sub('\n', txt)
    txt = txt.replace('window.__timelines["main"] = tl;', new_hook + '\n      window.__timelines["main"] = tl;', 1)
    p.write_text(txt, encoding='utf-8')
    print(f'Fixed {fname}')
