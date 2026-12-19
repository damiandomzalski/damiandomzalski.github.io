import React, { useEffect, useRef, useState } from "react";
import { Browser, Phone } from "./Device";
import { ArrowDown } from "./Icons";
import useReducedMotion from "../hooks/useReducedMotion";
import { asset, pad, shot, themeVars } from "../utils/assets";
import { goToProduct } from "../utils/scroll";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const INTERVAL = 4200;

function Hero({ person, products }) {
  const n = products.length;
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reach, setReach] = useState(1); // slides up to this index have their screenshots fetched
  const heroRef = useRef(null);
  const rigRef = useRef(null);

  // Auto-advance through the products (pauses on hover, when the tab is hidden or with reduced motion).
  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % n);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [reduced, paused, n]);

  useEffect(() => {
    setReach((r) => Math.max(r, active + 1));
  }, [active]);

  // Pointer parallax for the device rig (mouse only).
  useEffect(() => {
    const hero = heroRef.current;
    const rig = rigRef.current;
    if (!hero || !rig || reduced) return undefined;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const apply = () => {
      raf = 0;
      rig.style.setProperty("--rx", `${(-ny * 7).toFixed(2)}deg`);
      rig.style.setProperty("--ry", `${(nx * 9).toFixed(2)}deg`);
    };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      nx = (e.clientX - r.left) / r.width - 0.5;
      ny = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      nx = 0;
      ny = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  const select = (i) => {
    setActive(i);
    setPaused(true);
  };

  const current = products[active];
  const count = WORDS[n] || String(n);

  return (
    <header className={`hero ${paused ? "is-paused" : ""}`} id="top" ref={heroRef} style={themeVars(current.theme)}>
      <div className="hero-bg" aria-hidden="true">
        {products.map((p, i) => (
          <span key={p.id} className={`hero-glow ${i === active ? "is-on" : ""}`} style={themeVars(p.theme)} />
        ))}
        <span className="hero-vignette" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <img src={asset("/images/damian-avatar.webp")} width="36" height="36" alt="" className="avatar" />
            <span className="who">{person.name}</span>
            <i aria-hidden="true" />
            <span className="what">{person.role}</span>
          </p>

          <h1 className="hero-title">
            <span className="sr-only">{person.name}: </span>
            <span className="line" style={{ "--d": "0.05s" }}>
              {count} live products,
            </span>
            <span className="line serif" style={{ "--d": "0.18s" }}>
              built and run by me.
            </span>
          </h1>

          <p className="hero-lede" style={{ "--d": "0.32s" }}>
            {person.lede}
          </p>

          <ol
            className="hero-list"
            aria-label="Products"
            onMouseLeave={() => setPaused(false)}
            onBlur={() => setPaused(false)}
            style={{ "--d": "0.46s" }}
          >
            {products.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#p-${p.id}`}
                  className={`hl-row ${i === active ? "is-active" : ""}`}
                  style={themeVars(p.theme)}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    goToProduct(p.id);
                  }}
                >
                  <span className="hl-n">{pad(i + 1)}</span>
                  <span className="hl-name">{p.name}</span>
                  <span className="hl-short">{p.short}</span>
                  <span className="hl-dom">{p.domain}</span>
                  <ArrowDown className="hl-arrow" />
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div className="stage" aria-hidden="true">
          <div className="stage-rig" ref={rigRef}>
            {products.map((p, i) => (
              <div key={p.id} className={`stage-slide ${i === active ? "is-on" : ""}`} style={themeVars(p.theme)}>
                <Browser url={p.domain} className="stage-browser">
                  <img
                    className="stage-shot"
                    src={i <= reach ? shot(p.id, "d-top") : undefined}
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                </Browser>
                <Phone className="stage-phone">
                  <img
                    className="stage-shot"
                    src={i <= reach ? shot(p.id, "m-top") : undefined}
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                </Phone>
                <span className="stage-tag">
                  <i className="live-dot" />
                  Live at {p.domain}
                </span>
              </div>
            ))}
          </div>

          <div className="pips">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`pip ${i === active ? "is-on" : ""}`}
                onClick={() => select(i)}
                tabIndex={-1}
                aria-label={`Preview ${p.name}`}
              >
                <i key={i === active ? `on-${active}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <a href="#products" className="hero-scroll" onClick={(e) => { e.preventDefault(); goToProduct(products[0].id); }}>
        <span>Scroll</span>
        <ArrowDown />
      </a>
    </header>
  );
}

export default Hero;
