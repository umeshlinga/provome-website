import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Living pictures: true motion clips generated from the founder's own
 * artwork, swapped into the frames his stills already occupy.
 *
 * Every clip on the page registers with one shared playback manager:
 *  - Sources load only when the clip comes NEAR the viewport
 *    (preload="none" until then; the poster still is what renders).
 *  - At most MAX_PLAYING clips play at once — the ones nearest the
 *    viewport centre win; the rest hold on their poster / last frame.
 *  - Everything pauses when its frame leaves the viewport, and all
 *    clips pause when the tab is hidden.
 *  - prefers-reduced-motion: nothing ever loads or plays. The poster
 *    still is all that is ever shown, no exceptions.
 * When a clip starts, it crossfades in over its poster still, so the
 * picture breathes into motion instead of popping.
 */

const MAX_PLAYING = 2;
const LOAD_MARGIN = '600px 0px 600px 0px';

type Entry = {
  video: HTMLVideoElement;
  wrap: HTMLElement;
  loaded: boolean;
  inView: boolean;
};

const entries = new Set<Entry>();
const byWrap = new Map<HTMLElement, Entry>();
let ioNear: IntersectionObserver | null = null;
let ioView: IntersectionObserver | null = null;
let hooksBound = false;
let rafPending = false;

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function loadEntry(entry: Entry) {
  if (entry.loaded) return;
  entry.loaded = true;
  entry.video.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((s) => {
    const src = s.getAttribute('data-src');
    if (src) s.src = src;
  });
  entry.video.load();
}

function evaluate() {
  rafPending = false;
  if (document.hidden) {
    entries.forEach((e) => e.video.pause());
    return;
  }
  const mid = window.innerHeight / 2;
  const distance = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return Math.abs(r.top + r.height / 2 - mid);
  };
  const winners = new Set(
    [...entries]
      .filter((e) => e.inView)
      .sort((a, b) => distance(a.wrap) - distance(b.wrap))
      .slice(0, MAX_PLAYING),
  );
  entries.forEach((e) => {
    if (winners.has(e)) {
      loadEntry(e);
      if (e.video.paused) e.video.play().catch(() => undefined);
    } else if (!e.video.paused) {
      e.video.pause();
    }
  });
}

function scheduleEvaluate() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(evaluate);
}

function ensureManager() {
  if (ioNear || !('IntersectionObserver' in window)) return;
  ioNear = new IntersectionObserver(
    (records) => {
      records.forEach((r) => {
        if (!r.isIntersecting) return;
        const entry = byWrap.get(r.target as HTMLElement);
        if (entry) loadEntry(entry);
      });
    },
    { rootMargin: LOAD_MARGIN },
  );
  ioView = new IntersectionObserver(
    (records) => {
      records.forEach((r) => {
        const entry = byWrap.get(r.target as HTMLElement);
        if (entry) entry.inView = r.isIntersecting;
      });
      scheduleEvaluate();
    },
    { threshold: 0.05 },
  );
  if (!hooksBound) {
    hooksBound = true;
    document.addEventListener('visibilitychange', scheduleEvaluate);
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate);
  }
}

function register(entry: Entry): () => void {
  entries.add(entry);
  byWrap.set(entry.wrap, entry);
  ensureManager();
  ioNear?.observe(entry.wrap);
  ioView?.observe(entry.wrap);
  return () => {
    entries.delete(entry);
    byWrap.delete(entry.wrap);
    ioNear?.unobserve(entry.wrap);
    ioView?.unobserve(entry.wrap);
    entry.video.pause();
    scheduleEvaluate();
  };
}

export function LiveVideo({
  webm,
  mp4,
  poster,
  width,
  height,
  position = '50% 50%',
}: {
  webm: string;
  mp4: string;
  poster: string;
  width: number;
  height: number;
  position?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;
    // Reduced motion: the poster still is the whole experience.
    if (reducedMotion()) return;
    video.muted = true;
    video.defaultMuted = true;
    const onPlaying = () => wrap.classList.add('is-playing');
    video.addEventListener('playing', onPlaying);
    const unregister = register({ video, wrap, loaded: false, inView: false });
    return () => {
      video.removeEventListener('playing', onPlaying);
      unregister();
    };
  }, []);

  const fit = { objectPosition: position } as CSSProperties;
  return (
    <div className="live-media" ref={wrapRef} aria-hidden="true">
      <img
        className="live-poster"
        src={poster}
        alt=""
        loading="lazy"
        width={width}
        height={height}
        style={fit}
      />
      <video
        className="live-video"
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        width={width}
        height={height}
        style={fit}
        tabIndex={-1}
      >
        <source data-src={webm} type="video/webm" />
        <source data-src={mp4} type="video/mp4" />
      </video>
    </div>
  );
}
