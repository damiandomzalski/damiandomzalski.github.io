import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./Icons";
import { asset } from "../utils/assets";

function Row({ item, onPeek }) {
  const inner = (
    <>
      <span className="ar-year">{item.year}</span>
      <span className="ar-main">
        <span className="ar-name">{item.name}</span>
        <span className="ar-blurb">{item.blurb}</span>
      </span>
      <span className="ar-meta">
        <span className="ar-kind">{item.kind}</span>
        <span className="ar-tags">{item.tags.join(", ")}</span>
      </span>
      <span className={`ar-status s-${item.status.toLowerCase()}`}>
        <i aria-hidden="true" />
        {item.status}
      </span>
      <span className="ar-go" aria-hidden="true">
        {item.url ? <ArrowUpRight /> : null}
      </span>
    </>
  );

  const handlers = {
    onMouseEnter: () => onPeek(item),
    onMouseLeave: () => onPeek(null),
    onFocus: () => onPeek(item),
    onBlur: () => onPeek(null),
  };

  return item.url ? (
    <a className="arow is-link" href={item.url} target="_blank" rel="noopener noreferrer" {...handlers}>
      {inner}
    </a>
  ) : (
    <div className="arow" {...handlers}>
      {inner}
    </div>
  );
}

function Archive({ items }) {
  const [peek, setPeek] = useState(null);
  const peekRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const canHover = useRef(false);
  const snap = useRef(true); // jump straight to the cursor the first time instead of flying in from the corner

  useEffect(() => {
    canHover.current = typeof window.matchMedia === "function" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const loop = useCallback(() => {
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * 0.16;
    c.y += (t.y - c.y) * 0.16;
    if (peekRef.current) {
      const tilt = Math.max(-5, Math.min(5, (t.x - c.x) * 0.06));
      peekRef.current.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) rotate(${(-2 + tilt).toFixed(2)}deg)`;
    }
    raf.current = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.4 ? requestAnimationFrame(loop) : 0;
  }, []);

  const onMove = useCallback(
    (e) => {
      if (!canHover.current) return;
      target.current = { x: e.clientX + 28, y: e.clientY - 120 };
      if (snap.current) {
        current.current = { ...target.current };
        snap.current = false;
      }
      if (!raf.current) raf.current = requestAnimationFrame(loop);
    },
    [loop]
  );

  useEffect(() => () => raf.current && cancelAnimationFrame(raf.current), []);

  const handlePeek = useCallback((item) => {
    if (!canHover.current) return;
    setPeek(item && item.preview ? item : null);
  }, []);

  return (
    <section className="archive" id="more" aria-labelledby="more-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">More work</p>
          <h2 id="more-title" className="h2">
            Client sites and <em>side projects.</em>
          </h2>
        </header>

        <div className="archive-list" onMouseMove={onMove} data-reveal>
          {items.map((item) => (
            <Row key={item.name} item={item} onPeek={handlePeek} />
          ))}
        </div>
      </div>

      <div className={`peek ${peek ? "is-on" : ""}`} ref={peekRef} aria-hidden="true">
        {peek && <img key={peek.preview} src={asset(`/images/products/${peek.preview}`)} alt="" draggable="false" />}
      </div>
    </section>
  );
}

export default Archive;
