import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, socialIcons } from "./Icons";
import useFrameScroll from "../hooks/useFrameScroll";

function Footer({ person }) {
  const [showTop, setShowTop] = useState(false);

  useFrameScroll(() => {
    // The pinned product reel has its own rail and progress bar, so keep the button out of its way.
    const reel = document.getElementById("products");
    const r = reel && reel.dataset.mode === "pin" ? reel.getBoundingClientRect() : null;
    const inReel = r && r.top <= 0 && r.bottom >= window.innerHeight * 0.6;
    setShowTop(window.scrollY > 600 && !inReel);
  });

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer-cta" data-reveal>
          <p className="kicker">Contact</p>
          <h2 className="footer-title">
            Get in <em>touch.</em>
          </h2>
          <p className="footer-note">Always open to interesting projects and collaborations.</p>
          <a className="footer-mail" href={`mailto:${person.email}`}>
            {person.email}
            <ArrowUpRight />
          </a>
        </div>

        <div className="footer-bottom">
          <ul className="social" aria-label="Social links">
            {person.social.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    {Icon && <Icon />}
                    <span>{s.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="copyright">
            © {new Date().getFullYear()} {person.name}. Product screenshots taken in December 2026.
          </p>
        </div>
      </div>

      <button
        type="button"
        className={`to-top ${showTop ? "is-on" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp />
      </button>
    </footer>
  );
}

export default Footer;
