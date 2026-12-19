import React, { useMemo, useRef } from "react";
import useFrameScroll from "../hooks/useFrameScroll";
import useReducedMotion from "../hooks/useReducedMotion";
import { clamp } from "../utils/assets";

// A paragraph whose words light up one by one as it scrolls through the viewport.
function Manifesto({ text }) {
  const ref = useRef(null);
  const lit = useRef(-1);
  const reduced = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);

  useFrameScroll(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.88; // top of the block at 88% of the viewport: first word lights up
    const end = vh * 0.32; // bottom of the block at 32%: all words are lit
    const progress = clamp((start - r.top) / (start - end + r.height), 0, 1);
    const upto = Math.round(progress * words.length);
    if (upto === lit.current) return;
    lit.current = upto;
    el.querySelectorAll(".mw").forEach((word, i) => word.classList.toggle("on", i < upto));
  }, !reduced);

  return (
    <section className="manifesto" aria-label="How I work">
      <p className="manifesto-text" ref={ref}>
        {words.map((w, i) => (
          <span className={reduced ? "mw on" : "mw"} key={i}>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

export default Manifesto;
