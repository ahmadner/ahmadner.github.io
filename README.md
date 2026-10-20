# ahmadner.github.io

Personal portfolio of **Ahmad Nueirat**, Full Stack Web Developer, live at **https://ahmadner.github.io/**.

A single, fast static page: semantic HTML, one stylesheet and a small vanilla JavaScript file. It has no framework, no build step and no dependencies, so GitHub Pages serves the repository exactly as committed.

## Structure

```
index.html                  Portfolio page (all sections)
404.html                    Custom "not found" page (root-absolute paths)
assets/
  css/styles.css            Design tokens (light/dark), layout and components
  js/main.js                Progressive enhancement: menu, theme, scroll-spy, reveal, copy email
  img/                      Portrait (WebP + JPEG fallback) and Open Graph image
  icons/                    SVG favicon, Apple touch icon, manifest icons
  files/Ahmad-Nueirat-Resume.pdf
favicon.ico
site.webmanifest
robots.txt
sitemap.xml
.nojekyll                   Serve files as-is (skip Jekyll processing)
```

## Run locally

Any static file server works, for example:

```bash
python -m http.server 4173
```

Then open http://localhost:4173/.

## Deployment

GitHub Pages publishes the `main` branch from the repository root (**Settings → Pages → Deploy from a branch → `main` / `/ (root)`**). Every push to `main` updates the live site. No workflow or build is needed.

## Updating content

All content lives in `index.html`, grouped by section (`#about`, `#skills`, `#experience`, `#projects`, `#education`, `#resume`, `#contact`).

- **Resume:** replace `assets/files/Ahmad-Nueirat-Resume.pdf` (keep the filename, or update the links in `index.html` and `404.html`), then update the size and page count shown in the Resume section.
- **Sitemap:** update `<lastmod>` in `sitemap.xml` after significant content changes.
- **Social preview:** `assets/img/og-image.jpg` is 1200 × 630.
