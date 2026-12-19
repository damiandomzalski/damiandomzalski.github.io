import React, { useCallback, useEffect, useRef, useState } from "react";
import { Browser, Phone } from "./Device";
import { ArrowUpRight } from "./Icons";
import useFrameScroll from "../hooks/useFrameScroll";
import useReducedMotion from "../hooks/useReducedMotion";
import { clamp, pad, shot, smoothstep, themeVars } from "../utils/assets";
import { goToProduct } from "../utils/scroll";
import { sentences } from "../utils/text";

// Evenly spaced frames with the movement concentrated in the middle of each segment.
// FlashFeed uses this because its "page" is a vertical swipe feed, not a long scroll.
function stepped(p, steps) {
  const seg = clamp(p, 0, 1) * (steps - 1);
  const k = Math.min(steps - 2, Math.floor(seg));
  const t = smoothstep(clamp((seg - k - 0.3) / 0.4, 0, 1));
  return (k + t) / (steps - 1);
}

function Showcase({ products }) {
  const n = products.length;
  const reduced = useReducedMotion();
  const [short, setShort] = useState(false);
  const listMode = reduced || short;
  const [active, setActive] = useState(0);
  // Index of the last chapter whose long captures are fetched. Nothing loads until the reel is near.
  const [loaded, setLoaded] = useState(-1);

  const rootRef = useRef(null);
  const activeRef = useRef(0);
  const loadedRef = useRef(-1);
  const chapterEls = useRef([]);

  // Pin the section only on screens tall enough to hold a chapter and where sticky positioning works.
  useEffect(() => {
    const check = () => {
      const sticky = window.CSS && typeof window.CSS.supports === "function" && window.CSS.supports("position", "sticky");
      setShort(window.innerHeight < 520 || !sticky);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // How far each long capture can travel inside its frame.
  const measure = useCallback(() => {
    chapterEls.current.forEach((chapter) => {
      if (!chapter) return;
      chapter.querySelectorAll(".browser-view, .phone-view").forEach((frame) => {
        const img = frame.firstElementChild;
        if (!img || !img.naturalWidth) return;
        const shown = frame.clientWidth * (img.naturalHeight / img.naturalWidth);
        frame.style.setProperty("--travel", `${Math.max(0, shown - frame.clientHeight)}px`);
      });
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, listMode]);

  // Scroll progress drives the active chapter and how far each capture has scrolled inside its frame.
  useFrameScroll(() => {
    const root = rootRef.current;
    if (!root) return;
    const pin = root.firstElementChild;
    const rect = root.getBoundingClientRect();
    const total = Math.max(1, root.offsetHeight - pin.offsetHeight);
    const pos = clamp(-rect.top / total, 0, 1) * n;
    const idx = Math.min(n - 1, Math.floor(pos));

    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }

    const reach = Math.min(n - 1, idx + 2);
    if (rect.top < window.innerHeight * 1.6 && reach > loadedRef.current) {
      loadedRef.current = reach;
      setLoaded(reach);
    }

    chapterEls.current.forEach((el, i) => {
      if (!el) return;
      const p = clamp(pos - i, 0, 1);
      const cfg = products[i];
      let desktop;
      let phone;
      if (cfg.scroll === "steps") {
        desktop = stepped(clamp((p - 0.08) / 0.84, 0, 1), cfg.steps || 3);
        phone = desktop;
      } else {
        desktop = smoothstep(clamp((p - 0.1) / 0.8, 0, 1));
        phone = smoothstep(clamp((p - 0.2) / 0.72, 0, 1));
      }
      el.style.setProperty("--p", desktop.toFixed(4));
      el.style.setProperty("--pm", phone.toFixed(4));
    });
  }, !listMode);

  // Deep links such as /#p-mamfarta.
  useEffect(() => {
    const m = /^#p-([a-z0-9-]+)$/.exec(window.location.hash);
    if (!m) return undefined;
    const t = setTimeout(() => goToProduct(m[1]), 400);
    return () => clearTimeout(t);
  }, []);

  const stateOf = (i) => (listMode ? "is-on" : i === active ? "is-on" : i < active ? "is-past" : "is-next");
  const canLoad = (i) => listMode || i <= loaded;

  return (
    <section
      id="products"
      className="reel"
      ref={rootRef}
      data-mode={listMode ? "list" : "pin"}
      style={{ "--n": n }}
      aria-label="Products"
    >
      <div className="reel-pin">
        <div className="reel-head">
          <h2 className="kicker">Products</h2>
          <p className="reel-count" aria-hidden="true">
            <b>{pad(active + 1)}</b> / {pad(n)}
          </p>
        </div>

        {!listMode && (
          <ol className="rail" aria-label="Jump to a product">
            {products.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={i === active ? "is-on" : ""}
                  style={themeVars(p.theme)}
                  onClick={() => goToProduct(p.id)}
                  aria-label={`Show ${p.name}`}
                  aria-current={i === active ? "true" : undefined}
                >
                  <span className="rail-n">{pad(i + 1)}</span>
                  <span className="rail-name">{p.name}</span>
                </button>
              </li>
            ))}
          </ol>
        )}

        <div className="chapters">
          {products.map((p, i) => (
            <article
              key={p.id}
              id={`p-${p.id}`}
              data-chapter={p.id}
              className={`chapter ${stateOf(i)}`}
              ref={(el) => (chapterEls.current[i] = el)}
              style={{ ...themeVars(p.theme), "--p": 0, "--pm": 0, "--len": p.name.length }}
              aria-label={p.name}
            >
              <div className="chapter-glow" aria-hidden="true" />

              <div className="chapter-copy">
                <p className="kicker" style={{ "--i": 0 }}>
                  <span className="kicker-n">{pad(i + 1)}</span>
                  {p.kind}
                </p>
                <h3 className="chapter-name" style={{ "--i": 1 }}>
                  {p.name}
                </h3>
                <p className="chapter-tagline" style={{ "--i": 2 }}>
                  {p.tagline}
                </p>
                <p className="chapter-summary" style={{ "--i": 3 }}>
                  {sentences(p.summary).map((s, k) => (
                    <span key={k}>{s}</span>
                  ))}
                </p>
                <ul className="facts" style={{ "--i": 4 }}>
                  {p.facts.map((f) => (
                    <li key={f.label}>
                      <b>{f.value}</b>
                      <span>{f.label}</span>
                    </li>
                  ))}
                </ul>
                <ul className="stack" style={{ "--i": 5 }} aria-label={`${p.name} tech`}>
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="chapter-cta" style={{ "--i": 6 }}>
                  <a
                    className="btn btn-solid"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={listMode || i === active ? 0 : -1}
                  >
                    Open {p.domain} <ArrowUpRight />
                  </a>
                  {p.extra && (
                    <a
                      className="btn btn-ghost"
                      href={p.extra.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={listMode || i === active ? 0 : -1}
                    >
                      <span className="lbl-full">{p.extra.label}</span>
                      <span className="lbl-short" aria-hidden="true">
                        {p.extra.short || p.extra.label}
                      </span>
                      <ArrowUpRight />
                    </a>
                  )}
                  <span className="since">Started {p.since}</span>
                </div>
              </div>

              <div className="chapter-device">
                <Browser url={p.domain} className="chapter-browser">
                  <img
                    className="shot"
                    src={canLoad(i) ? shot(p.id, "d-tall") : undefined}
                    alt={canLoad(i) ? `${p.name} website, captured live` : ""}
                    decoding="async"
                    loading={listMode ? "lazy" : undefined}
                    draggable="false"
                    onLoad={measure}
                  />
                </Browser>
                <Phone className="chapter-phone">
                  <img
                    className="shot"
                    src={canLoad(i) ? shot(p.id, "m-tall") : undefined}
                    alt={canLoad(i) ? `${p.name} on a phone` : ""}
                    decoding="async"
                    loading={listMode ? "lazy" : undefined}
                    draggable="false"
                    onLoad={measure}
                  />
                </Phone>
              </div>
            </article>
          ))}
        </div>

        {!listMode && (
          <div className="reel-bar" aria-hidden="true">
            {products.map((p, i) => (
              <i key={p.id} className={i <= active ? "is-on" : ""} style={themeVars(p.theme)} />
            ))}
          </div>
        )}
      </div>

      {!listMode && (
        <ul className="sr-only">
          {products.map((p) => (
            <li key={p.id}>
              <a href={p.url} tabIndex={-1}>
                {p.name}
              </a>
              : {p.summary}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Showcase;
