# Juwon Bang

[Personal site](https://juwon1405.github.io/) for forensic case studies, technical writing and
open-source projects.

## Local preview

Serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and open
[localhost](http://127.0.0.1:8000/). There is no build step.

## Content and design

- Edit the resource directory, projects, writing and experience in `index.html`. Each resource links
  to its original source. Add search terms to `data-keywords` and keep the topic IDs stable for links
  from the GitHub profile. The full directory works without JavaScript.

- `site.css` defines the responsive layout and two themes. `site.js` handles theme selection, the
  Tokyo clock, resource search, section links and the magnifier.

- The fingerprint in `assets/print.svg` is a synthetic illustration. The social preview is
  `assets/juwon-bang.png`.

- The page loads the Latin subset of Manrope locally. See the
  [SIL Open Font License](assets/OFL.txt). The site code uses the [MIT license](LICENSE).

The [KB Kookmin Bank](https://omoney.kbstar.com/quics?page=C017668) and
[Netmarble](https://company.netmarble.com/en/company/ci) logos identify former employers.
They remain the property of their respective owners and are excluded from the site’s MIT license.

## Deployment

Pushing to `main` runs the [Pages workflow](.github/workflows/pages.yml), which sets the sitemap
date and deploys the site.
