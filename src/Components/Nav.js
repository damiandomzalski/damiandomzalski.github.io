import React, { useRef, useState } from "react";
import useFrameScroll from "../hooks/useFrameScroll";

const links = [
  ["Products", "#products"],
  ["More work", "#more"],
  ["Experience", "#experience"],
  ["About", "#about"],
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);

  useFrameScroll(() => {
    const y = window.scrollY || window.pageYOffset || 0;
    setScrolled(y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (barRef.current) barRef.current.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  });

  return (
    <nav className={`nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Primary">
      <a href="#top" className="nav-logo" aria-label="Damian Domżalski, back to top">
        <span className="nav-mark">DD</span>
        <span className="nav-word">Damian Domżalski</span>
      </a>
      <ul className="nav-links">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="nav-cta">
        Contact
      </a>
      <div className="spectrum" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </nav>
  );
}

export default Nav;
