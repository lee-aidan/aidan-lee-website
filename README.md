# aidan-lee-website

Personal site for Aidan Lee. Plain HTML/CSS/JS, no build step.

## Pages

| File | Page |
| --- | --- |
| `index.html` | About (headshot, title, location + live LA clock under the title, description) |
| `cv.html` | Resume |
| `projects/projects.html` | Projects |
| `404.html` | Not found (GitHub Pages serves it automatically) |

Paths match the old site, so existing links keep working.

## Breakpoints (same split as Framer)

| Name | Width | What changes |
| --- | --- | --- |
| Desktop | ≥ 1200px | Hover states: logo scale + tooltip, arrow turn on linked items, link colour |
| Tablet | 810–1199.98px | Same layout as desktop, no hover states |
| Phone | ≤ 809.98px | Column fills the screen; toolkit rows stack |

Type sizes and spacing are identical at every width. All of this is at the bottom of `assets/css/styles.css`.

## Editing

- Every block is `<div class="band"><div class="cell">…</div></div>`. Copy an existing cell to add a section.
- Resume/project items are `<article class="entry">`. To make one a link (adds the → arrow), change
  `<article class="entry">` to `<a class="entry" href="…" target="_blank" rel="noopener noreferrer">`, close it with `</a>`, and add the arrow SVG (copy one from a Publications item).
- Project write-up pages: put them in `projects/` (e.g. `projects/severity-phenotyping.html`), copy
  `projects/projects.html` as a starting point, and link the project item to it.
- The clock zone is set in `assets/js/site.js` (`America/Los_Angeles`).

## Preview locally

```
python3 -m http.server 8000
```
then open http://localhost:8000.

## Deploy

Copy these files into the root of the `lee-aidan/aidan-lee-website` repo (replacing the old ones), commit and push.
GitHub Pages serves it at https://lee-aidan.github.io/aidan-lee-website/.
