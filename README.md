# Sonal Suneja — Portfolio Website

A minimalist, single-page portfolio site for Sonal Suneja, positioned as a
**Communication & Public Speaking Trainer** (lectures, workshops, and PDP
sessions), backed by her background as a published feature writer.

## Structure

```
.
├── index.html          # The whole site (one page)
├── assets/
│   ├── style.css        # All styling (design tokens at the top)
│   └── script.js        # Renders the soundwave divider graphic
└── README.md
```

## How to publish this on GitHub Pages

1. **Create a new repository** on GitHub (e.g. `sonal-suneja-portfolio`).
   It can be public or private (Pages works on both, though private repos
   need GitHub Pro/Team/Enterprise for Pages).

2. **Upload these files** to the repository, keeping the folder structure
   exactly as-is (`index.html` at the root, with the `assets/` folder
   alongside it). You can do this by:
   - Dragging the extracted folder contents into the GitHub web UI, or
   - Using git:
     ```bash
     git init
     git add .
     git commit -m "Initial site"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repo-name>.git
     git push -u origin main
     ```

3. **Enable GitHub Pages**:
   - Go to your repo → **Settings** → **Pages**
   - Under "Build and deployment", set **Source** to "Deploy from a branch"
   - Choose the **main** branch and **/ (root)** folder
   - Click **Save**

4. **Visit your site** — GitHub will give you a URL like:
   ```
   https://<your-username>.github.io/<repo-name>/
   ```
   It can take a minute or two to go live after the first deploy.

## Editing content

- All text lives directly in `index.html` — search for the section you want
  to change (each is commented, e.g. `<!-- ============ ABOUT ============ -->`).
- Colors, fonts, and spacing are controlled by CSS variables at the top of
  `assets/style.css` under `:root`.

## Notes

- Fonts (Fraunces, Work Sans, IBM Plex Mono) load from Google Fonts via CDN,
  so an internet connection is needed to see them styled correctly — this
  works automatically once hosted on GitHub Pages.
- No build step, no dependencies — it's plain HTML/CSS/JS.
