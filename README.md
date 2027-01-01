# AudioFork Website

[![CI](https://github.com/VimukthiPramudantha/AudioFork-WebSite/actions/workflows/ci.yml/badge.svg)](https://github.com/VimukthiPramudantha/AudioFork-WebSite/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/VimukthiPramudantha/AudioFork-WebSite)](LICENSE)

Official website for [AudioFork](https://github.com/VimukthiPramudantha/audiofork), a per-app Windows WASAPI audio router built with Rust and Tauri v2.

## AudioFork

AudioFork lets you route audio from individual Windows applications to different output devices, so you can control where each app plays without changing the system-wide default device.

[![GitHub stars](https://img.shields.io/github/stars/VimukthiPramudantha/audiofork?style=flat)](https://github.com/VimukthiPramudantha/audiofork/stargazers)
[![Latest release](https://img.shields.io/github/v/release/VimukthiPramudantha/audiofork)](https://github.com/VimukthiPramudantha/audiofork/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/VimukthiPramudantha/audiofork/total)](https://github.com/VimukthiPramudantha/audiofork/releases)
[![Forks](https://img.shields.io/github/forks/VimukthiPramudantha/audiofork?style=flat)](https://github.com/VimukthiPramudantha/audiofork/network/members)

Built with **Rust** and **Tauri 2**, AudioFork detects active Windows audio sessions and routes them to selected playback devices. Visit the [AudioFork repository](https://github.com/VimukthiPramudantha/audiofork) to explore the source code, or [download the latest release](https://github.com/VimukthiPramudantha/audiofork/releases/latest).

## Tech Stack

- **Framework**: React 19, TypeScript, and Vite
- **Design System**: Google Material Design 3 (M3) with Poppins & Roboto Mono typography
- **Linting**: Oxlint
- **Hosting**: Netlify
- **CI**: GitHub Actions

## Features

- **GitHub releases** — Loads the latest release and links `.exe`, `.msi`, and portable installer assets.
- **Repository telemetry** — Shows stars, forks, releases, download totals, CI status, and contributors.
- **Cached data** — Uses Netlify CDN caching for GitHub data and a browser fallback for local sessions.
- **Adaptive theme** — Provides an animated light/dark theme switcher and theme-aware favicons.
- **Responsive interface** — Uses Material Design 3 components and layouts across desktop and mobile.

## Development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

The development server is available at the local URL printed by Vite.

## Available Scripts

```bash
# Run Oxlint
npm run lint

# Production build
npm run build

# Preview the production build
npm run preview
```

## Netlify Deployment

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Functions directory | `netlify/functions` |

Set `GITHUB_TOKEN` in the Netlify site environment variables to raise the GitHub API rate limit for `netlify/functions/github-stats.ts`. The function works without a token but may encounter anonymous API rate limits.

## Project Structure

```text
src/
  components/           Landing page sections
  hooks/                React hooks
  assets/               Logos and images
netlify/functions/      GitHub data API
.github/workflows/      CI workflow
```
