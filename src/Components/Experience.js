import React from "react";
import { ArrowUpRight } from "./Icons";

function Experience({ experience, skills, education, speaking }) {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="exp-grid">
          <header className="section-head exp-head" data-reveal>
            <p className="kicker">Experience</p>
            <h2 id="exp-title" className="h2">
              Work and <em>skills.</em>
            </h2>
          </header>

          <div className="exp-body">
            <ol className="timeline">
              {experience.map((job, i) => (
                <li className="tl-item" key={job.company} data-reveal style={{ "--d": `${i * 0.08}s` }}>
                  <span className="tl-period">{job.period}</span>
                  <h3 className="tl-role">{job.role}</h3>
                  <a
                    className="tl-company"
                    href={job.url}
                    {...(job.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {job.company} {job.url.startsWith("http") && <ArrowUpRight />}
                  </a>
                  <p>{job.description}</p>
                </li>
              ))}
            </ol>

            <div className="speaking" data-reveal>
              <p className="kicker">Speaking</p>
              <a className="speaking-card" href={speaking.url} target="_blank" rel="noopener noreferrer">
                <span className="speaking-date">{speaking.date}</span>
                <span className="speaking-title">
                  {speaking.title}
                  <small lang="pl">{speaking.original}</small>
                </span>
                <span className="speaking-event">
                  {speaking.event}, {speaking.organiser}
                </span>
                <span className="speaking-desc">{speaking.description}</span>
                <ArrowUpRight className="speaking-go" />
              </a>
            </div>
          </div>
        </div>

        <div className="skills" data-reveal>
          {skills.map((g) => (
            <div className="skill-group" key={g.group}>
              <h4>{g.group}</h4>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="education" data-reveal>
          <span className="kicker">Education</span>
          {education.degree}, {education.school}, {education.period}
        </p>
      </div>
    </section>
  );
}

export default Experience;
