# ensol.ai

The public website: React, built by Vite into one HTML file per page. Netlify publishes `dist` from `main`.

- `npm run dev`: http://127.0.0.1:8080
- `npm run build`: refreshes `src/data/listings.json` from the app, builds, then writes each page's HTML
- `npm test`, `npm run lint`

Pages and their titles are in `src/routes.jsx`; the ones that list open calls by field are in `src/data/fieldPages.js`.
The build also writes `sitemap.xml`, `robots.txt` and `llms.txt` (`scripts/prerender.mjs`). The board on the home page reads
`https://app.ensol.ai/api/open-opportunities` and falls back to the saved listings.
Numbers on the site must come from that feed. Quotes need a named person's permission.

The film is drawn in code: `film/film.html` (open it with `?play`), scored by
`film/score.py` and rendered by `film/render.mjs`.

The film for LinkedIn and X is `film/social.html` (`?play`, or `?loop` for the GIF), scored by
`film/social_score.py`. `node film/render.mjs --social OUTDIR` writes the video, the GIF and a cover.

To watch either page, run `python3 -m http.server --bind 127.0.0.1` here and open `localhost:8000/film/social.html?play`. Chrome will
not load the font or the pictures from a file opened off the disk.
Every date and name in it is sourced in `src/components/Film.jsx`.
