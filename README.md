# The Complete Epic Desert Perpetual Guide

An interactive, multilingual tactical guide for Destiny 2's **Epic Desert Perpetual** raid — designed with a Vex-Desert obsidian aesthetic, interactive encounter trackers, custom artwork, and high-resolution optimized diagrams.

## Features

- **5 Languages (EN / ES / DE / FR / PT)** — Complete localization for both guide content and UI strings, with automatic persistence and lazy-loaded locale bundles.
- **6 Interactive Tactical Trackers** — Purpose-built encounter helpers and callout tools covering mechanics, rotations, coils, and worldlines.
- **8 Custom Vex-Desert Illustrations** — Atmospheric hero and encounter artwork tailored to each arena.
- **94 Optimized Guide Diagrams** — WebP-converted diagrams linked directly inside the encounter walkthroughs.
- **GitHub Pages Ready** — Configured with relative Vite base paths (`base: './'`) and an automated GitHub Actions deployment workflow.

## Local Development

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

Pushing to `main` automatically builds `./dist` and deploys it to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using Node 22.

## Credits

- **Author:** Kifton
- **Graphics:** Federal
- **Shoutouts:** Sav, Kronk, Froggy, Wookie, Time, Vice
