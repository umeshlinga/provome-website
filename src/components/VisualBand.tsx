import type { CSSProperties } from 'react';

/**
 * A full-bleed cinematic visual band: one of the founder's pictures at
 * full strength — no veil over the picture itself — with only soft edge
 * fades melting it into the neighbouring sections at the top and bottom.
 * A slow scroll parallax (wired in App) drifts the image against the
 * page; it is fully static under prefers-reduced-motion.
 */
export function VisualBand({
  src,
  width,
  height,
  label,
  top,
  bottom,
  position = '50% 50%',
}: {
  src: string;
  width: number;
  height: number;
  label: string;
  /** Page colour the band's top edge fades from. */
  top: string;
  /** Page colour the band's bottom edge fades into. */
  bottom: string;
  position?: string;
}) {
  return (
    <div className="visual-band" role="img" aria-label={label}>
      <img
        src={src}
        alt=""
        loading="lazy"
        width={width}
        height={height}
        style={{ objectPosition: position }}
      />
      <div
        className="band-fade"
        style={{ '--band-top': top, '--band-bottom': bottom } as CSSProperties}
        aria-hidden="true"
      />
      <span className="art-caption">Conceptual artwork — not experimental data.</span>
    </div>
  );
}
