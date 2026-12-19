import React from "react";
import { asset } from "../utils/assets";

function About({ person }) {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <figure className="about-photo" data-reveal>
          <img src={asset("/images/damian.webp")} alt={person.name} width="800" height="800" loading="lazy" decoding="async" />
          <figcaption>{person.location}</figcaption>
        </figure>

        <div className="about-copy" data-reveal style={{ "--d": "0.08s" }}>
          <p className="kicker">About</p>
          <h2 id="about-title" className="h2">
            Software engineer, <em>based in Reda.</em>
          </h2>
          {person.bio.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
