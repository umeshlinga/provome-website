/**
 * webgl.ts — runtime capability checks for the Provome 3D scenes.
 *
 * Both helpers are SSR-safe: they return `false` when there is no
 * `window`/`document` to interrogate.
 */

/** Returns true when the browser can create a WebGL (or WebGL2) context. */
export function supportsWebGL(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  try {
    const canvas: HTMLCanvasElement = document.createElement("canvas");
    const context: WebGLRenderingContext | WebGL2RenderingContext | null =
      (canvas.getContext("webgl2") as WebGL2RenderingContext | null) ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null) ??
      (canvas.getContext(
        "experimental-webgl",
      ) as WebGLRenderingContext | null);

    if (!context) {
      return false;
    }

    // Release the probe context so it does not count against the
    // browser's per-page WebGL context limit.
    const loseContext = context.getExtension(
      "WEBGL_lose_context",
    ) as WEBGL_lose_context | null;
    loseContext?.loseContext();

    return true;
  } catch {
    return false;
  }
}

/** Returns true when the user has asked the OS/browser for reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
