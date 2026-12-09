# Provome — corporate website

The public website for **Provome**, an evidence-grounded scientific AI for human
rare-disease variants.

**Live site:** https://umeshlinga.github.io/provome-website/
**Tagline:** Evidence before answers.
**Principle:** Cite. Verify. Answer. Or decline.

> Research use only. No clinical or diagnostic claims.

This repository contains only the website. The scientific engine lives in its
own repository and is not modified by anything here.

## What is on the site

- **Home** — cinematic introduction (browser-generated WebGL + a short
  conceptual film), the verified benchmark record, the workflow, and the
  frozen 240-variant pilot.
- **Platform** — how a variant question becomes a cited answer or an
  explained decline; the single Provome plugin front door for AI assistants.
- **Technology** — evidence retrieval, genomic evidence analysis, citation
  traceability, and uncertainty handling.
- **Research** — methodology and the verified benchmark numbers, with sources.
- **Developers** — API and MCP integration as supported by the real project.
- **Company** — mission and vision.
- **Contact** — GitHub and LinkedIn only (no invented contact details).

All scientific claims and numbers on the site come from documented runs of the
system. The 3D scenes and hero film are conceptual scientific artwork and are
labelled as such; they are not experimental data.

## Tech stack

React 19 + TypeScript + Vite, Three.js with React Three Fiber and Drei for
WebGL, GSAP for scroll animation. Everything is free and open source; hosting
is the GitHub Pages free tier. Total cost: **$0**.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site
and deploys it to GitHub Pages automatically. No manual steps, no paid
features.

## Accessibility and performance notes

- 3D scenes are lazy-loaded and skipped entirely when WebGL is unavailable or
  the visitor prefers reduced motion; the hero then uses a static poster.
- The hero film is muted, looping, ~10 s, served as WebM with an MP4 fallback
  and a WebP poster; it pauses when off-screen.
- Semantic HTML, keyboard-accessible navigation, visible focus states.

See `ASSETS.md` for asset provenance and dependency licensing.
