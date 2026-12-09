import type { CSSProperties } from 'react';
import { LiveVideo } from './LiveVideo';

/**
 * A full-bleed cinematic visual band: one of the founder's pictures at
 * full strength — no veil over the picture itself — with only soft edge
 * fades melting it into the neighbouring sections at the top and bottom.
 * A slow scroll parallax (wired in App) drifts the image against the
 * page; it is fully static under prefers-reduced-motion.
 *
 * When `live` is given, the band breathes: a true motion clip generated
 * from the same picture plays in the same frame (the still becomes its
 * poster), governed by the shared playback manager in LiveVideo.
 */
export function VisualBand({
  src,
  width,
  height,
  label,
  top,
  bottom,
  position = '50% 50%',
  live,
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
  /** Motion-clip encodes of the same picture, when one exists. */
  live?: { webm: string; mp4: string };
}) {
  return (
    <div className="visual-band" role="img" aria-label={label}>
      {live ? (
        <LiveVideo
          webm={live.webm}
          mp4={live.mp4}
          poster={src}
          width={width}
          height={height}
          position={position}
        />
      ) : (
        <img
          src={src}
          alt=""
          loading="lazy"
          width={width}
          height={height}
          style={{ objectPosition: position }}
        />
      )}
      <div
        className="band-fade"
        style={{ '--band-top': top, '--band-bottom': bottom } as CSSProperties}
        aria-hidden="true"
      />
      <span className="art-caption">Conceptual artwork — not experimental data.</span>
    </div>
  );
}
