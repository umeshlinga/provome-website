# Assets and licensing

## Brand assets

The Provome logo files in `public/brand/` (and the favicons in `public/`) are the
company's own canonical brand assets, copied from the founder's brand library.
© Provome. All rights reserved.

**Current mark (founder-chosen, December 2026):** a translucent icy-glass DNA
helix bent into a check-mark silhouette — short stroke down at the lower
left, long arm sweeping up to the right — in crystal/violet tones
(`assets-source/provome-logo-tick-dna.png`, original as supplied on white;
`public/brand/provome-logo-tick.png` / `.webp`, trimmed production versions).
The founder chose this bent tick form over the straight vertical helix the
same evening the straight mark launched; the straight glass mark (itself the
replacement for the earlier green tick/DNA logo) is retired to
`assets-source/brand-history/` alongside the green files and no longer ships.
The white background of the supplied render was extracted to alpha with an
opacity-led ramp (the render is effectively opaque bright ice; a pure
unmultiply made it collapse dark on the charcoal footer), so the mark keeps
its bright glass on both the white nav and the dark footer.

## Approved design artwork (user-supplied, December 2026)

The homepage redesign follows the founder's approved design mockup
(`assets-source/approved-design-mockup-home.jpg`; latest approved version
`assets-source/approved-design-mockup-home-v2.jpg`). The artwork below was
supplied by the founder for this design; originals are kept in
`assets-source/` and optimized WebP derivatives ship in `public/media/`.
All of it is conceptual scientific artwork — it does not depict experimental
data or validated molecular simulations, and the site labels it as such
wherever it appears.

| Original (`assets-source/`) | Shipped (`public/media/`) | Where it appears |
| --- | --- | --- |
| `approved-design-mockup-home-v2.jpg` (crop: `hero-dna-mockup-crop.png`) | `hero-dna-mockup.webp` | Home hero. The light crystal-violet DNA helix cropped directly out of the founder's approved mockup itself; edges alpha-feathered so the crop melts into the white page. Adopted in the December 2026 correction pass after the founder rejected the earlier duotone recolor of `dna-helix-glass-mono.jpg` (`hero-dna-violet.webp`, retired) as too saturated and too large. |
| `approved-design-mockup-home-v2.jpg` (crop: `foundation-protein-mockup-crop.png`) | `foundation-protein-mockup.webp` | Home, "A new foundation for biological discovery" card — the mockup's own light blue-lavender protein render, cropped from its card. Replaced `foundation-protein.webp` (from `protein-surface-blue-white-wide.jpg`, retired) in the same correction pass. |
| `molecule-glass-macro-blue.jpg` | `molecule-macro.webp` | Technology, "The evidence layer" section — backdrop under a directional veil that holds the ground behind the text column and falls away across the open side, with the checklist floating on a frosted-glass panel above the artwork. The same picture also appears at full strength as a cinematic band on the Home page and under a charcoal veil in the Developers example band (there as `molecule-macro-dark.webp`). |
| `protein-complexes-blue-white.jpg` | `protein-complexes.webp` | Home — full-bleed cinematic band between the workflow and pilot sections, at full strength; Platform, "One front door" section — backdrop under a directional crystal veil. The same picture also headlines the Platform page at full strength (there as `protein-complexes-diagonal.webp`). |
| `protein-surface-blue-core.jpg` | `protein-core.webp` | Research, "Methodology" section — backdrop under a directional veil, strong behind the section head and falling away around the cards. The same picture also appears at full strength beside the Home benchmark record and as a cinematic band on the Home page (there as `protein-core-glow.webp`). |

## Approved design artwork — batch 2 (user-supplied, December 2026)

A second set of pictures supplied by the founder, integrated in the
December 2026 pass as design material — full-bleed section backdrops
and page-header backdrops with content above them, never as framed
picture cards. Each carries the site's conceptual-artwork caption in
the corner of its band. Originals in `assets-source/`, WebP derivatives
in `public/media/`.

A later December 2026 visibility pass brought every picture forward to
full strength: the Home page gained full-bleed cinematic bands (the
picture unobscured, with only soft edge fades into the neighbouring
sections), and the veiled backdrops were restructured into split
compositions — text on solid ground, the picture at full strength
beside it — or directional veils that fall away across the open side
of a section.

Note on duplicates: several files supplied across the two batches are
byte-identical copies of the same picture (`dna-helix-glass-mono.jpg`
= `dna-helix-glass-mono-clean.jpg`; `protein-surface-blue-core.jpg` =
`protein-surface-blue-core-glow.jpg`; `molecule-glass-macro-blue.jpg`
= `molecule-macro-dark-blue.jpg`; `protein-complexes-blue-white.jpg`
= `protein-complexes-diagonal-blue-white.jpg`;
`protein-surface-blue-white-wide.jpg` = `protein-pair-blue-white.jpg`).
The site therefore works with six distinct pictures; each one appears
at full strength at least once, and the table rows below record every
placement of each encode.

| Original (`assets-source/`) | Shipped (`public/media/`) | How it is used |
| --- | --- | --- |
| `protein-surface-blue-core-glow.jpg` | `protein-core-glow.webp` | Home — at full strength twice: as the side art beside the benchmark record (split composition, the numbers on solid silver) and as a full-bleed cinematic band before the mission section. |
| `dna-helix-glass-mono-clean.jpg` | `dna-glass-mono.webp` | Home, workflow section — split composition: the monochrome glass DNA at full strength in its own column beside the four steps, the text on solid white. |
| `molecule-spheres-glass.jpg` | `molecule-spheres.webp` | Technology page header — split composition, the glass spheres at full strength beside the title; Company — a full-bleed cinematic band between the founder and how-we-work sections. |
| `protein-complexes-diagonal-blue-white.jpg` | `protein-complexes-diagonal.webp` | Platform page header — split composition, the protein complexes at full strength beside the title. |
| `protein-pair-blue-white.jpg` | `protein-pair.webp` | Home — a full-bleed cinematic band after the foundation section, at full strength; Research page header — split composition at full strength beside the title. |
| `molecule-macro-dark-blue.jpg` | `molecule-macro-dark.webp` | Developers, illustrative-example band — the dark glass macro under a charcoal veil, with the code example above it; Home — a full-bleed cinematic band between the benchmark and workflow sections. |

## Living pictures (motion clips)

Each of the founder's six distinct pictures also exists as a true motion
clip, generated from his own picture with generative media tooling at
zero cost (image-to-video: the subject breathes — the helix turns, light
travels across the glass — over a seamless ~10s loop). The clips are
conceptual scientific artwork, like the stills they were made from.
Web-optimized encodes ship in `public/media/` (VP9 WebM + H.264 MP4,
audio stripped); the high-resolution source clips stay in
`assets-source/` locally, out of the repository, to keep the repo light.

| Source clip (`assets-source/`) | Shipped (`public/media/`) | Where it lives |
| --- | --- | --- |
| `media-generation-provome-dna-live-motion-0-…mp4` | `dna-live.webm` / `dna-live.mp4` | Home — beside the workflow steps (the still is its poster), and again at full width in the signature close before the footer. |
| `media-generation-provome-protein-pair-live-0-…mp4` | `protein-pair-live.webm` / `.mp4` | Home — the cinematic band after the foundation section; Research — beside the page title. |
| `media-generation-provome-protein-core-live-0-…mp4` | `protein-core-live.webm` / `.mp4` | Home — beside the benchmark record, and the cinematic band before the mission section. |
| `media-generation-provome-molecule-macro-live-0-…mp4` | `molecule-macro-live.webm` / `.mp4` | Home — the cinematic band between the benchmark and workflow sections. |
| `media-generation-provome-complexes-live-0-…mp4` | `complexes-live.webm` / `.mp4` | Home — the cinematic band after the workflow section; Platform — beside the page title. |
| `media-generation-provome-spheres-live-0-…mp4` | `spheres-live.webm` / `.mp4` | Technology — beside the page title; Company — the cinematic band between the founder and how-we-work sections. |

Playback is governed by one shared manager (see `src/components/LiveVideo.tsx`):
sources load only when a clip nears the viewport, at most two clips play
at once (the two nearest the viewport centre), everything pauses
off-screen and when the tab hides, and under `prefers-reduced-motion`
no clip ever loads or plays — the poster still is the whole experience.
The veiled section backdrops (Research methodology, Platform front door,
Technology evidence layer, Developers example band) keep their stills:
motion under a 90%+ veil would be invisible and only cost bandwidth.

`public/og-image.jpg` (1200×630) is the social share image, composed
from the approved hero artwork and headline treatment with the
founder's logo, wired into the Open Graph and Twitter meta tags.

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
- Inter Variable (@fontsource-variable/inter) — SIL Open Font License 1.1
- Three.js — MIT
- @react-three/fiber, @react-three/drei — MIT
- GSAP — GreenSock standard license (free for use on this site)
- Vite, TypeScript — MIT / Apache-2.0

No paid assets, stock photography, subscriptions, or services are used.
Total build and hosting cost: $0 (GitHub Pages free tier for public repos).
