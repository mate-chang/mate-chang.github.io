"""One-time port of the Wix Research Library embed (research-library/prototype/wix.html)
into the static site as research.html. Kept for reference; edit research.html directly now."""
import re, json, sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
d = json.JSONDecoder()
def cut(name, repl):
    global s
    i = s.index('const %s=' % name); j = i + len('const %s=' % name)
    _, n = d.raw_decode(s[j:]); s = s[:i] + repl + s[j+n:]
cut('INL', 'const INL=window.INL'); cut('YR', 'const YR=window.YR'); cut('PAT', 'const PAT=window.PAT')
HLM = {"10.1039/d4ee00896k": ["img", "assets/media/2024_EES_highlight.webp", "TEM image and strain maps of the LSM/YSZ interface in a solid oxide electrolysis cell"],
 "10.1002/advs.202516807": ["img", "assets/media/2026_AdvSci_highlight.webp", "SEM and EDS elemental maps of a degraded solid oxide fuel cell air electrode"],
 "10.1021/acsnano.5c04851": ["img", "assets/media/2025_ACSNano_highlight.webp", "STEM image, EDS map and EELS spectra of nanocatalysts on a GDC electrolyte"],
 "10.1038/s41427-020-00270-z": ["vid", ["assets/media/2021_NPGAsia_skyrmion_2x.mp4"], "Lorentz TEM movie of a dense Néel-type skyrmion lattice (2x speed)", ""],
 "10.1016/j.actamat.2021.116890": ["img", "assets/media/2021_ActaMat_highlight.webp", "Strain maps of L2₁ precipitates in Al-Cr-Fe-Ni-Ti alloys with 8, 12 and 16 at.% Al"],
 "10.1038/s41524-025-01865-2": ["img", "assets/media/2025_npjComp_highlight.webp", "Atomic-resolution STEM of Y:HfO₂ on YSZ with machine-learning phase and orientation maps"]}
cut('HLM', 'const HLM=' + json.dumps(HLM, ensure_ascii=False))
s, n = re.subn(r"const r=await fetch\('https://api\.openalex\.org[^']*'\)\.then\(r=>r\.json\(\)\);", "const r={results:window.OA||[]};", s); assert n == 1
# drop the embed's own nav styles (the site header has its own)
s = re.sub(r"\nnav[^{\n]*\{[^}]*\}", "", s)
s = s.replace('<title>Research Library</title>', '<title>Research Library | M.A.T.E. Lab</title>')
s = re.sub(r'<meta name="claude:search"[^>]*>', '<meta name="description" content="Search every paper and patent from M.A.T.E. Lab at KIST by topic, technique and year, with abstracts, citations and reading paths for new students.">', s)
s = s.replace('</style>', '</style>\n<link rel="stylesheet" href="assets/site.css">', 1)
s = s.replace('<body>', '<body>\n<header id="site-h"></header>', 1)
s = s.replace('<div class="toast"', '<footer id="site-f"></footer>\n<div class="toast"', 1)
s = s.replace('<script>\n{', '<script src="assets/site.js"></script>\n<script src="data/site-data.js"></script>\n<script>\n{', 1)
# real lab image in place of the drawn lattice
s, n = re.subn(r'<svg id="lattice".*?</svg>\s*<div class="cap">.*?</div>',
  '<img data-m="g_lao_sto" alt="Atomic-resolution image of a LaAlO₃/SrTiO₃ heterostructure" style="width:100%;border-radius:8px;display:block;aspect-ratio:1;object-fit:cover">\n<div class="cap">LaAlO₃/SrTiO₃ heterostructure imaged in our lab. Applied Microscopy 51, 1 (2021)</div>', s, flags=re.S); assert n == 1
s = s.replace("{const s=$('#lattice');", "if($('#lattice')){const s=$('#lattice');", 1)
# allow research.html?topic=... links from the home page
s, n = re.subn(r"render\(\)\}\);\ndocument\.addEventListener\('click'",
  "const qt=new URLSearchParams(location.search).get('topic');if(qt&&TOP.includes(qt))st.tp.add(qt);\nrender()});\ndocument.addEventListener('click'", s); assert n == 1
open(dst, 'w', encoding='utf-8').write(s)
print('ok', len(s))
