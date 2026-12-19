import React, { useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

function Counter({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const reduced = useReducedMotion();
  const animated = Boolean(match) && !reduced && typeof window.IntersectionObserver === "function";
  const [n, setN] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    if (!animated) return undefined;
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / 1500, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [animated, target]);

  return <span ref={ref}>{match ? `${n}${suffix}` : value}</span>;
}

function Numbers({ stats }) {
  return (
    <section className="numbers" aria-label="Numbers">
      <div className="wrap">
        <ul className="numbers-grid">
          {stats.map((s, i) => (
            <li key={s.label} data-reveal style={{ "--d": `${i * 0.07}s` }}>
              <b>
                <Counter value={s.value} />
              </b>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Numbers;
