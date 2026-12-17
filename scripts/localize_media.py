#!/usr/bin/env python3
"""Download every image still served from Wix (MEDIA table in assets/site.js) into
assets/media/wix/ and point the table at the local copies. Run once before Wix is cancelled.
Needs network access to static.wixstatic.com."""
import os, re, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js_path = os.path.join(ROOT, 'assets', 'site.js'); out = os.path.join(ROOT, 'assets', 'media', 'wix')
os.makedirs(out, exist_ok=True)
s = open(js_path, encoding='utf-8').read()
for key, fname in re.findall(r"\n (\w+):W\+'([^']+)'", s):
    ext = fname.rsplit('.', 1)[-1]; local = f'{key}.{ext}'
    urllib.request.urlretrieve('https://static.wixstatic.com/media/' + fname, os.path.join(out, local))
    s = s.replace(f"{key}:W+'{fname}'", f"{key}:'assets/media/wix/{local}'"); print('saved', local)
open(js_path, 'w', encoding='utf-8').write(s)
