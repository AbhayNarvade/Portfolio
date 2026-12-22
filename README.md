# Abhay Narvade, portfolio

Plain HTML, CSS and JavaScript. No build step.

- `index.html` is the front page. It frames each design and handles the résumé download.
- `data.js` holds the facts. Edit it once and every design updates. The magazine articles, chat replies and diagrams have a few lines of their own.
- `themes.js` lists the designs. To add one, create `name.html`, add `shots/name.jpg` (960 x 600) and `shots/name-s.jpg` (760 x 570), and one line here.
- `resume.pdf` is what every "Download résumé" button gives. Replace the file to update it. It contains your phone number. To offer a version without it, set `resume: ''` in `data.js` and delete the file: the site then builds a PDF from `data.js` (see `resume.js`).
- Photos: `cutout.webp` (background removed), `hero.jpg` (dusk), `photo.jpg` (square).

Run it locally: `python3 -m http.server`, then open http://localhost:8000

Host it: push this folder to a GitHub repository and turn on GitHub Pages, or drag the folder into Netlify.
