# M.A.T.E. Lab website (static)

Plain HTML/CSS/JS. No build tools needed to view: open `index.html`, or host the folder on GitHub Pages.

| Page | File | Edit where |
|---|---|---|
| Home | index.html | research areas & image strip in its script |
| Research Library | research.html | data from `data/site-data.js` |
| People | people.html | P.I. EXP / EDU arrays, MEM (current members), ALUMNI table |
| Gallery | gallery.html | G (microscope carousel), LIFE (lab life carousel) |
| News | news.html | recruiting box in HTML, `data/media.json` (press), `data/news.json` (lab news) |
| Header, footer, image table | assets/site.js | NAV, MEDIA, footer text |

## Updating papers, patents, news
1. Edit `data/curation.json` (shown OpenAlex IDs `inc`, `exclude`, `new` badges, `extra` papers not in OpenAlex, `year_override`), `data/patents.json`, `data/news.json`.
2. `python3 scripts/build_data.py` - fetches OpenAlex for author A5047225732 and rewrites `data/site-data.js`.
   It lists any new OpenAlex work that is in neither `inc` nor `exclude` (`REVIEW` lines) for a decision.

## Before cancelling Wix
`python3 scripts/localize_media.py` copies the remaining Wix-hosted images (logo, photos, TEM images) into `assets/media/wix/`.

## Research Library tagging rules (agreed with the P.I., 2026-12-18)

Topics and techniques are assigned in `research.html` from the paper title and abstract. Check them every time new papers are added.

**Topic cards (8, shown in 4 columns):** Fuel Cells & Electrolysis, Metallic Glasses, Ferroelectrics & Oxide Heterostructures, EM Methods, High-Entropy Alloys, Magnetism & Spin Textures, Atmospheric Particle Analysis, Other.

- `MERGE` folds retired topics into Other: Energy Storage & Thermoelectrics, Graphene & 2D, Hydrogen. A paper that already has another topic drops Other.
- Ferroelectrics & Oxide Heterostructures is for oxides used in electronics only. Any paper tagged Fuel Cells & Electrolysis loses this topic and Hydrogen automatically. Do not use broad words such as domain, epitaxial or misfit.
- EM Methods (`EMRE`) is tested on the title only: papers about a technique itself (in-situ/operando, DPC/Lorentz, ML, e-beam patterning, atomic-resolution STEM, SEM/FIB, sample preparation, atom probe). Papers that only use TEM as a tool are not tagged.
- `TPX` = per-DOI fixes: `{doi: [topics to remove]}`. `OPX` = fuel cell papers forced into Fuel Cells & Electrolysis.

**Technique tags (`TCR`):** Atomic-resolution STEM imaging, Machine learning, DPC / Lorentz TEM, Electron-beam patterning, In-situ/Operando TEM, EELS, SEM / FIB, Sample preparation, 3D atom probe.

- No general STEM-HAADF tag. Atomic-resolution STEM only when atomic imaging is central.
- Use word boundaries: "stem" also matches "system", "eels" matches "steels", "in situ" matches chemistry ("synthesized in situ").

**Data:** `scripts/build_data.py` collects OpenAlex works for the P.I. profile and the split profiles in `AUTHORS`. Paper year = journal issue year (`year_override` in `data/curation.json`).
