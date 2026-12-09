import { useEffect, useRef } from "react";

/**
 * Ambient — the site's one living environment.
 *
 * A fixed layer behind every page: a canvas of a few dozen biological
 * motes drifting at walking pace (canvas 2D, no WebGL), plus two
 * breathing light fields rendered in CSS. Three quiet behaviours:
 *
 *  - Presence: the layer fades in only as the visitor descends
 *    (--amb-in follows scroll), so the approved hero and foundation
 *    stay exactly as designed and the life gathers below the fold.
 *  - Warmth: with scroll depth (--warm) the light and the motes shift
 *    slowly from crystal blue toward electric violet — the deeper
 *    into the evidence story, the warmer the room.
 *  - Lean: on fine pointers the light fields lean a few pixels toward
 *    the cursor (--amb-x / --amb-y), damped by a long CSS transition.
 *
 * Guardrails: the loop pauses when the tab is hidden, the canvas is
 * capped at 1.5x DPR, and under prefers-reduced-motion a single
 * static frame is drawn and nothing moves at all.
 */

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  mix: number;
  alpha: number;
  phase: number;
}

export function Ambient({ level = 1 }: { level?: number }): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    let raf = 0;
    let running = true;
    let last = performance.now();
    let warm = 0;

    const seed = () => {
      const count = Math.round(
        Math.min(85, Math.max(28, (w * h) / 26000)),
      );
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 1.9,
        // Pixels per second: a drift, not a journey.
        vx: (Math.random() - 0.5) * 3.4,
        vy: (Math.random() - 0.5) * 2.4 - 0.7,
        mix: Math.random(),
        alpha: 0.14 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        // 216 = crystal blue, 258 = electric violet.
        const hue = 216 + (m.mix * 0.7 + warm * 0.3) * 42;
        const twinkle = 0.75 + 0.25 * Math.sin(t / 2600 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 4.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 90%, 72%, ${(m.alpha * 0.1 * twinkle).toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 85%, 64%, ${(m.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
    };

    const step = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x < -14) m.x = w + 14;
        if (m.x > w + 14) m.x = -14;
        if (m.y < -14) m.y = h + 14;
        if (m.y > h + 14) m.y = -14;
      }
      draw(now);
      raf = requestAnimationFrame(step);
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * DPR);
      canvas.height = Math.round(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      seed();
      if (reduceMotion) draw(0);
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const depth = Math.min(1, window.scrollY / max);
        warm = depth;
        const ramp = window.innerHeight * 1.15;
        root.style.setProperty(
          "--amb-in",
          String(Math.min(1, window.scrollY / Math.max(1, ramp))),
        );
        root.style.setProperty("--warm", depth.toFixed(3));
      });
    };

    const onPointer = (e: PointerEvent) => {
      root.style.setProperty(
        "--amb-x",
        ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3),
      );
      root.style.setProperty(
        "--amb-y",
        ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3),
      );
    };

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduceMotion) raf = requestAnimationFrame(step);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (finePointer && !reduceMotion) {
        window.removeEventListener("pointermove", onPointer);
      }
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      className="ambient"
      aria-hidden="true"
      style={{ "--amb-level": level } as React.CSSProperties}
    >
      <div className="ambient-glow ambient-glow-a" />
      <div className="ambient-glow ambient-glow-b" />
      <canvas ref={canvasRef} className="ambient-canvas" />
    </div>
  );
}
