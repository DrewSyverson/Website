# Drew Syverson — website

Static HTML/JS, no build step. Open `index.html` in a browser (or serve the folder).

- `index.html` — shell: fixed left nav + content iframe
- `data.js` — ALL content data: publications, grants, fellowships, team bios, CV timeline events. Edit here.
- `home.html`, `research.html`, `team.html`, `honorary.html`, `publications.html`, `funding.html`, `talks.html`, `contact.html`, `cv.html` — pages loaded into the iframe
- `paper.html?n=NN` — paper viewer. Add `pdf: 'pdf/file.pdf'` (and/or `doi: '10.…'`) to entry NN in `data.js` and drop the PDF in `pdf/` to embed it.
- `style.css` — one stylesheet (Times, 11px, black on white)

Images live in `img/`, PDFs in `pdf/`. 13 of the 20 peer-reviewed papers have local PDFs (entries 1–7, 10–12, 16, 19, 20).
Still missing — drop these in `pdf/` and add `pdf: '...'` to the entry in `data.js`:
- #18 Syverson & Evans 2025, AGU Monograph (experimental techniques)
- #17 Yohe & Syverson 2025, AGU Monograph (macro–micro interactions)
- #15 Syverson, Awolayo & Tutolo 2023, Geology
- #14 Hughes et al. 2023, GCA (seawater sulfate)
- #13 Katchinoff & Syverson et al. 2021, GRL (Cenozoic Os)
- #9 Syverson et al. 2021, GCA (Os pyrite partitioning)
- #8 Syverson et al. 2019, GCA (Pb in U-bearing minerals)

Zoom (−/+ at bottom of the menu) scales the content pane only; the level is remembered in the browser.
