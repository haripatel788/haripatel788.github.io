# Hari Patel — Personal Portfolio

Static portfolio site, live at [haripatel788.github.io](https://haripatel788.github.io/).

## Structure

- `index.html` — all page content
- `style.css` — styles and theming (light/dark)
- `script.js` — reveals, theme toggle, custom cursor
- `hari_resume.pdf` — resume embedded in the Resume section
- `logo.png` — nav logo, favicon, and share image

## Run locally

No build step. Serve the folder with any static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Pushing to `main` deploys via GitHub Pages. When you edit `style.css`, `script.js`, or the resume, bump the `?v=` query string in `index.html` so browsers fetch the new file.
