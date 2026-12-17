# M.A.T.E. Lab website (static)

Plain HTML/CSS/JS. No build tools needed to view: open `index.html`, or host the folder on GitHub Pages.

| Page | File | Edit where |
|---|---|---|
| Home | index.html | research areas & image strip in its script |
| Research Library | research.html | data from `data/site-data.js` |
| About P.I. | pi.html | EXP / EDU / AW arrays |
| Members | members.html | MEM array |
| Gallery | gallery.html | G array |
| News | news.html | `data/news.json` |
| Header, footer, image table | assets/site.js | NAV, MEDIA, footer text |

## Updating papers, patents, news
1. Edit `data/curation.json` (shown OpenAlex IDs `inc`, `exclude`, `new` badges, `extra` papers not in OpenAlex, `year_override`), `data/patents.json`, `data/news.json`.
2. `python3 scripts/build_data.py` - fetches OpenAlex for author A5047225732 and rewrites `data/site-data.js`.
   It lists any new OpenAlex work that is in neither `inc` nor `exclude` (`REVIEW` lines) for a decision.

## Before cancelling Wix
`python3 scripts/localize_media.py` copies the remaining Wix-hosted images (logo, photos, TEM images) into `assets/media/wix/`.
