import { useEffect, useRef } from "react";

// Calls `update` once on mount, then at most once per animation frame while the page scrolls or resizes.
export default function useFrameScroll(update, enabled = true) {
  const latest = useRef(update);
  latest.current = update;

  useEffect(() => {
    if (!enabled) return undefined;
    let raf = 0;
    const run = () => {
      raf = 0;
      latest.current();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    latest.current();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);
}
