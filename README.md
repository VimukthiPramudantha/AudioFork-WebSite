# AudioFork Website

Official landing page for [AudioFork](https://github.com/VimukthiPramudantha/audiofork) — a per-app Windows WASAPI audio router built with Rust and Tauri v2.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Design System**: Google Material Design 3 (M3) with Poppins & Roboto Mono typography
- **Linting**: Oxlint
- **Hosting & Caching**: Netlify + Netlify Functions (`netlify/functions/github-stats.ts`)
- **CI**: GitHub Actions (`.github/workflows/ci.yml`)

## Features

- **Dynamic GitHub Release Integration**: Automatically fetches the latest release tag and links installer downloads (`.exe`, `.msi`, portable) directly to the versioned GitHub Release assets.
- **Live GitHub Telemetry**: Displays repository stars, forks, releases, latest & all-time downloads, CI/CD deployment status, and contributors with 12-hour Netlify CDN caching (and 12-hour `localStorage` fallback locally).
- **Animated Theme Switcher**: Circular reveal light/dark theme transition using the View Transitions API, plus theme-adaptive browser favicons.

## Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Lint
npm run lint

# Production build
npm run build
```

## Netlify Deployment

The site is configured for Netlify hosting:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `netlify/functions`
- **Optional environment variable**: Set `GITHUB_TOKEN` in Netlify site settings to raise GitHub API rate limits for `netlify/functions/github-stats.ts`.
