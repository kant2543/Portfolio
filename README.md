# Kant Lersphuksakit · Portfolio

Personal portfolio: a career map from field sales to the data and tools behind 2,300 branches.

**Live:** https://kant2543.github.io/portfolio/

## Structure

```
index.html        the page: career map, selected work (mockups), about, contact
js/app.js         career chapters, map geometry, label layout and page rendering
js/cases.js       Decision Lab case studies (section hidden while empty)
case.html         one case page, rendered by js/case.js from ?id=<case id>
css/style.css     styles for case.html only
assets/
  profile.jpg     profile photo
  img/            older experience photos (not used by index.html)
.nojekyll         tells GitHub Pages to serve files as-is
```

## Update content

- **Career chapters** (timeline, map arcs, popup card): edit `chapters()` in `js/app.js`. Provinces are referenced by their Thai names.
- **Selected work and Also built:** the four featured projects are static markup in `index.html`; the "Also built" list is `others` in `js/app.js`.
- **Add a case study:** add an object to `window.CASES` in `js/cases.js` (shape documented at the top of the file). It appears on the homepage and at `case.html?id=<id>`.

## Data notes

- Province boundaries: OpenGISData-Thailand (GeoJSON). Neighbouring countries: Natural Earth.
- Every project screen on the page is a mockup with demo data. Real tools and data are internal.

## Deploy

Push to `main`. GitHub Pages serves the repo root. No build step.
