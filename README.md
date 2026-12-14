# EliMira Builds

Single-page portfolio for EliMira Builds (`ELM`), a software studio led by Eli in Egypt, with English (LTR) and Arabic (RTL) support.

## Files deployed

- `index.html`: page markup and bilingual document structure
- `styles.css`: layout, typography, Double-Bezel cards, and RTL rules
- `main.js`: language toggle (`localStorage`), mobile navigation drawer, clipboard copy, and `IntersectionObserver` scroll reveal
- `favicon.svg`: geometric EliMira mark

Existing files under `src/` are retained in the repository and are not part of the GitHub Pages deployment.

## Run locally

Start a local static server from the repository root:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment

GitHub Actions packages `index.html`, `styles.css`, `main.js`, `favicon.svg`, and `.nojekyll` into `dist/` and deploys to GitHub Pages on pushes to `main` or manual `workflow_dispatch`.
