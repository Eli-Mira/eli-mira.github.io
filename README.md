# REDLINE // OVERDRIVE

Eli's portfolio reference — a single React + Vite page that renders six destinations from local data, with optional WebGL scenes and a strict CSP. Published to https://eli-mira.github.io via GitHub Actions.

## Who this is for

Anyone who wants to see what Eli builds, how the projects connect, and what standards the work is held to — without a live model, tracking, or third-party requests.

## Quickstart

```bash
npm install
npm run dev      # http://127.0.0.1:5174
```

## Architecture

```mermaid
flowchart LR
  A[index.html] --> B[Vite + React]
  B --> C[src/main.jsx]
  C --> D[App.jsx]
  D --> E[pages/*]
  D --> F[components/*]
  F --> G[WebGL scenes]
  F --> H[Lain badge + console]
  I[src/data/*] --> E
  J[src/motion/*] --> F
  K[scripts/policy.mjs] --> L[CSP + _headers]
  B --> M[dist/]
  M --> N[GitHub Pages]
```

## Features

- Six destinations on one page: Initialize, Operations, Neural Lab, System Profile, Origin, Transmission
- Every project states its current state, what it does not claim, and source files
- No live model, no tracking, no third-party requests — works offline
- `prefers-reduced-motion` gives a static page that still shows everything
- WebGL scenes are lazy chunks; page is readable before they load
- CSP built from actual inline scripts at build time; delivered via meta tag (GitHub Pages compatible)

## Commands

```bash
npm run dev           # dev server at 127.0.0.1:5174
npm run lint          # ESLint
npm test              # content, motion, policy tests
npm run build         # production build to dist/
npm run test:built    # checks on built output
npm run test:budget   # build size ceilings
npm run test:integrity # released tree unchanged
npm run preview       # serve dist at 127.0.0.1:4179
npm run test:browser  # Playwright checks against preview (needs Chromium)
```

On Windows, set `CHROMIUM_PATH` to an existing ms-playwright chromium binary for `npm run test:browser`.

## Security

CSP lives in `scripts/policy.mjs`. The build computes hashes from the actual inline scripts in the built page, so the policy always matches. Delivered via `<meta http-equiv="Content-Security-Policy">` (GitHub Pages does not read `_headers`). The `_headers` file is still written for front ends that can use it.

Frame protection: a guard script runs before anything else loads. GitHub Pages cannot set `X-Frame-Options` or `frame-ancestors`.

## License

MIT — see `LICENSE` if present, otherwise standard MIT terms apply.