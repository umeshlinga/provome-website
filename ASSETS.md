# Assets and licensing

## Brand assets

The Provome logo files in `public/brand/` (and the favicons in `public/`) are the
company's own canonical brand assets, copied from the founder's brand library.
© Provome. All rights reserved.

## Approved design artwork (user-supplied, December 2026)

The homepage redesign follows the founder's approved design mockup
(`assets-source/approved-design-mockup-home.jpg`). The artwork below was
supplied by the founder for this design; originals are kept in
`assets-source/` and optimized WebP derivatives ship in `public/media/`.
All of it is conceptual scientific artwork — it does not depict experimental
data or validated molecular simulations, and the site labels it as such
wherever it appears.

| Original (`assets-source/`) | Shipped (`public/media/`) | Where it appears |
| --- | --- | --- |
| `dna-helix-glass-mono.jpg` | `hero-dna-violet.webp` | Home hero. The monochrome glass-helix render was recolored with a violet/crystal duotone (deep violet → electric violet → crystal blue → white) to match the approved mockup's violet-tinted DNA. |
| `protein-surface-blue-white-wide.jpg` | `foundation-protein.webp` | Home, "A new foundation for biological discovery" card. |
| `molecule-glass-macro-blue.jpg` | `molecule-macro.webp` | Technology page artwork band. |
| `protein-complexes-blue-white.jpg` | `protein-complexes.webp` | Platform page artwork band. |
| `protein-surface-blue-core.jpg` | `protein-core.webp` | Research page artwork band. |

## Cinematic hero film

`public/media/hero-dna.webm` / `hero-dna.mp4` and the poster frame
`public/media/hero-dna-poster.webp` were produced for Provome with generative
media tooling at zero cost and are conceptual scientific artwork. They do not
depict experimental data or validated molecular simulations; the website labels
them as conceptual artwork wherever they appear. Since the December 2026
homepage redesign, the film is no longer the hero visual (the approved
mockup's editorial artwork hero took its place); the poster frame remains in
use as the loading fallback for the evidence-network visual. The
high-resolution source clip is kept out of this repository (see
`assets-source/` locally) to keep the repo light.

## Software dependencies

This site is built with free and open-source software, each under its own
license (see `package-lock.json` for exact versions):

- React, React DOM — MIT
- Three.js — MIT
- @react-three/fiber, @react-three/drei — MIT
- GSAP — GreenSock standard license (free for use on this site)
- Vite, TypeScript — MIT / Apache-2.0

No paid assets, stock photography, subscriptions, or services are used.
Total build and hosting cost: $0 (GitHub Pages free tier for public repos).
