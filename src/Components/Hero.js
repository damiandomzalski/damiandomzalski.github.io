import React, { useEffect, useRef, useState } from "react";
import { Browser, Phone } from "./Device";
import { ArrowDown } from "./Icons";
import useReducedMotion from "../hooks/useReducedMotion";
import useSwipe from "../hooks/useSwipe";
import { asset, pad, shot, themeVars } from "../utils/assets";
import { goToProduct } from "../utils/scroll";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const INTERVAL = 4200;

function Hero({ person, products }) {
  const n = products.length;
  const reduced = useReducedMotion();
  // `prev` is the slide that just left and `dir` the direction of travel (1 = next, -1 = back).
  const [view, setView] = useState({ active: 0, prev: -1, dir: 1 });
  const { active, prev, dir } = view;
  const [paused, setPaused] = useState(false);
  const [swiped, setSwiped] = useState(false);
  const [reach, setReach] = useState(1); // slides up to this index have their screenshots fetched
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const rigRef = useRef(null);

  const move = (to, d) => setView((v) => (v.active === to ? v : { active: to, prev: v.active, dir: d }));

  // Auto-advance through the products (pauses on hover, when the tab is hidden or with reduced motion).
  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setView((v) => ({ active: (v.active + 1) % n, prev: v.active, dir: 1 }));
    }, INTERVAL);
    return () => clearInterval(id);
  }, [reduced, paused, n]);

  useEffect(() => {
    setReach((r) => Math.max(r, active + 1));
  }, [active]);

  // Pointer tilt for the device rig (mouse only). The devices stay flat and sharp until the pointer moves.
  useEffect(() => {
    const hero = heroRef.current;
    const rig = rigRef.current;
    if (!hero || !rig || reduced) return undefined;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const apply = () => {
      raf = 0;
      rig.style.setProperty("--rx", `${(-ny * 2.6).toFixed(2)}deg`);
      rig.style.setProperty("--ry", `${(nx * 3.6).toFixed(2)}deg`);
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
    move(i, i >= active ? 1 : -1);
    setPaused(true);
  };

  useSwipe(stageRef, (d) => {
    setSwiped(true);
    move((active + d + n) % n, d);
    setPaused(true);
  });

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

        <div className="stage" ref={stageRef} onPointerDown={() => setReach(n - 1)} aria-hidden="true">
          <div className="stage-rig" ref={rigRef} style={{ "--dir": dir }}>
            {products.map((p, i) => (
              <div
                key={p.id}
                className={`stage-slide ${i === active ? "is-on" : i === prev ? "is-out" : ""}`}
                style={themeVars(p.theme)}
              >
                <Browser url={p.domain} className="stage-browser">
                  <img src={i <= reach ? shot(p.id, "d-top") : undefined} alt="" decoding="async" draggable="false" />
                </Browser>
                <Phone className="stage-phone">
                  <img src={i <= reach ? shot(p.id, "m-top") : undefined} alt="" decoding="async" draggable="false" />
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

          {!swiped && <p className="stage-hint">Swipe to switch products</p>}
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
