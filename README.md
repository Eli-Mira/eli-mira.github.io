# EliMira Builds

A single-page portfolio for EliMira Builds, a software studio led by Eli in Egypt. The site uses plain HTML and CSS and has no runtime framework or build step.

## Run locally

From the repository root, start a local server:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`. The deployed page is `index.html` with `styles.css`. Existing files under `src/` are retained but are not part of the Pages deployment.

## Deployment

GitHub Actions publishes the static files to GitHub Pages when changes are pushed to `main` or when the Pages workflow is run manually.