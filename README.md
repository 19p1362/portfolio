# Abi Gonela — HCC Risk Adjustment portfolio

Live site: [https://19p1362.github.io/portfolio/](https://19p1362.github.io/portfolio/)

Static GitHub Pages project. `index.html` is served from the root of `master`. No build step.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Relative paths (`./css/site.css`, `./js/site.js`, `./portrait-real.jpg`) also work under the `/portfolio/` project prefix.

## Deploy

GitHub Pages is already set to publish from `master` / root. Merge to `master` and the site updates at `/portfolio/`. Keep `.nojekyll` in place.

## Contents

- Light mint-and-white portfolio for Abi Gonela, CPC
- `portrait-real.jpg` hero photo, with `portrait-real.png` as the source image
- Existing `portrait.jpg` retained
- Existing `healthbridge/` decks and assets, unchanged
