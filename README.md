# Portfolio

A fast, single-page developer portfolio. Plain HTML, CSS and JavaScript. No build step, no dependencies, ready for GitHub Pages.

## Publish on GitHub Pages

1. Create a repository named **`YOUR-USERNAME.github.io`** (use your real GitHub username).
2. Upload everything in this folder to the root of that repo (the `index.html` file must be at the top level).
3. In the repo, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, choose **main** and **/ (root)**, then save.
4. Wait a minute or two. Your site is live at `https://YOUR-USERNAME.github.io`.

## Personalize it (three find-and-replaces)

Search the whole folder for these placeholders and replace them:

| Placeholder | Replace with |
| --- | --- |
| `Your Name` | Your name (also change the `YN` initials in the logo mark) |
| `YOUR-USERNAME` | Your GitHub username |
| `you@example.com` | Your email |

On macOS or Linux you can do it in one go from this folder:

```bash
grep -rl "YOUR-USERNAME\|Your Name\|you@example.com" . | xargs sed -i 's/YOUR-USERNAME/octocat/g; s/Your Name/Mona Lisa/g; s/you@example.com/mona@example.com/g'
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html            the page
404.html              custom not-found page
favicon.svg
robots.txt
.nojekyll             tells GitHub Pages to serve files as-is
assets/
  css/style.css       all styles (light and dark themes are CSS variables)
  js/main.js          theme toggle, screenshot viewer, gallery lightbox
  img/                optimized WebP screenshots and the social preview image
```

## Notes

- **Performance:** images are WebP with explicit width and height (no layout shift), responsive `srcset` for the large screenshots, and lazy loading below the fold. Fonts use `display=swap` with a system fallback.
- **Accessibility:** semantic landmarks, keyboard-operable tabs and gallery, visible focus, alt text on every screenshot, reduced-motion support.
- **Dark mode:** follows the visitor's system setting and remembers their choice from the toggle.
- **Social preview:** `assets/img/og.jpg` is used when the link is shared. It is a 1200×630 image with no text, so it never needs editing.
- **404 page:** uses root-relative paths, which is correct for a `YOUR-USERNAME.github.io` repo. If you host from a project repo instead, change `/assets/...` to `/repo-name/assets/...` in `404.html`.
- **Adding a project:** copy one `<article class="project">` block in `index.html`, add your images to `assets/img/`, and keep `width` and `height` on each `<img>`.
