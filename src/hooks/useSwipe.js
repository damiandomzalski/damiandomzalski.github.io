import { useEffect, useRef } from "react";

// Calls onSwipe(1) after a swipe to the left (next) and onSwipe(-1) after a swipe to the right (previous).
// Touch and pen only: mouse input is ignored so desktop users keep normal clicks and text selection.
export default function useSwipe(ref, onSwipe, distance = 44) {
  const latest = useRef(onSwipe);
  latest.current = onSwipe;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let start = null;
    const down = (e) => {
      start = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
    };
    const up = (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) >= distance && Math.abs(dx) > Math.abs(dy) * 1.5) latest.current(dx < 0 ? 1 : -1);
    };
    const cancel = () => {
      start = null;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", cancel);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", cancel);
    };
  }, [ref, distance]);
}
