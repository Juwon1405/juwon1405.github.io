# Juwon Bang

[Personal site](https://juwon1405.github.io/) for forensic case studies, technical writing and
open-source projects.

## Local preview

Serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and open
[localhost](http://127.0.0.1:8000/). There is no build step.

## Content and design

- Edit the writing, project links and background in `index.html`.

- `site.css` defines the responsive layout and two themes. `site.js` handles theme selection, the
  Tokyo clock, section links and the magnifier.

- The fingerprint in `assets/print.svg` is a synthetic illustration. The social preview is
  `assets/juwon-bang.png`.

- The page loads the Latin subset of Manrope locally. See the
  [SIL Open Font License](assets/OFL.txt). The site code uses the [MIT license](LICENSE).

## Deployment

Pushing to `main` runs the [Pages workflow](.github/workflows/pages.yml), which sets the sitemap
date and deploys the site.
