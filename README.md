# Abi Gonela — HCC Risk Adjustment portfolio

Live site: [https://19p1362.github.io/portfolio/](https://19p1362.github.io/portfolio/)

Static GitHub Pages project. `index.html` is served from the root of `master`. No build step.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Relative paths (`./css/site.css`, `./js/site.js`, `./portrait.jpg`) also work under the `/portfolio/` project prefix.

## Deploy

GitHub Pages is already set to publish from `master` / root. Merge to `master` and the site updates at `/portfolio/`. Keep `.nojekyll` in place.

## Contents

- Flagship single-page portfolio for Abi Gonela, CPC
- Existing `portrait.jpg`
- Existing `healthbridge/` decks and assets, unchanged
