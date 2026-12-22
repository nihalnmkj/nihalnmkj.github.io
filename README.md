# nihalnmkj.github.io

Static, mobile-first portfolio website for **Muhammed Nihal N (`Nihalnmkj`)** — Co-Founder of **Edsidian** and Founder of **ANTHERENINAN Studios**.

## Structure

- `index.html` — Semantic single-page portfolio (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`)
- `styles.css` — Mobile-first CSS design system (Alabaster Paper + Deep Monsoon tokens, fluid typography & layout)
- `script.js` — Mobile drawer, WhatsApp intent router, interactive 10-episode storyboard, phone copy, and WhatsApp message composer
- `assets/` — Curated portrait photographs (`nihal-hero.jpg`, `nihal-built.jpg`) and adaptive pixel-`N` `favicon.svg`
- `.nojekyll` — Clean static serving on GitHub Pages

## Publish to GitHub Pages

```bash
cd nihalnmkj-site
git init
git add .
git commit -m "Initial commit: Nihalnmkj portfolio"
git branch -M main
git remote add origin https://github.com/nihalnmkj/<your-repo-name>.git
git push -u origin main
```

Then in your GitHub repository settings: **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)**.
