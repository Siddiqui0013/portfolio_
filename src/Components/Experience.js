import React from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Track Record &amp; Stack</span>
          <h2 className="section-title">Experience &amp; Technical Skills</h2>
          <p className="section-subtitle">
            Commercial full-stack delivery paired with graduate research in Artificial Intelligence.
          </p>
        </div>

        <div className="experience-grid">
          <div>
            <div className="timeline">
              {EXPERIENCE.map((job) => (
                <article key={`${job.company}-${job.period}`} className="timeline-card">
                  <div className="timeline-card__top">
                    <div>
                      <h3 className="timeline-card__role">{job.role}</h3>
                      <div className="timeline-card__company">{job.company}</div>
                    </div>
                    <span className="timeline-card__period">{job.period}</span>
                  </div>
                  <p className="timeline-card__summary">{job.summary}</p>
                  <div className="project-card__tags" style={{ marginTop: 14 }}>
                    {job.stack.map((tech) => (
                      <span key={tech} className="stack-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="subblock-title">Education</h3>
            <div className="education-list">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="timeline-card">
                  <h4 className="timeline-card__role" style={{ fontSize: 15.5 }}>
                    {edu.degree}
                  </h4>
                  <p className="timeline-card__company" style={{ fontSize: 13 }}>
                    {edu.institution}
                  </p>
                  <span className="timeline-card__period" style={{ display: 'block', marginTop: 6 }}>
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside className="skills-panel" aria-label="Technical skills grouped by discipline">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className="skill-group__title">{group.label}</h3>
                <div className="skill-badges">
                  {group.items.map((item) => (
                    <span key={item} className="skill-badge">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
