import React from 'react';
import { FiDownload } from 'react-icons/fi';
import { PROCESS_STEPS, PROFILE } from '../data/portfolioData';
import ProfileAvatar from './ProfileAvatar';
import resumePdf from './Resume.pdf';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">About &amp; Workflow</span>
          <h2 className="section-title">Engineering partner, not just a code contractor</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ProfileAvatar variant="compact" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 17, color: 'var(--text)' }}>
                  {PROFILE.name}
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--accent-bright)' }}>{PROFILE.role}</div>
              </div>
            </div>

            <p>
              I&apos;m a <strong>Full-Stack Developer</strong> with <strong>3+ years</strong> of
              production experience building web applications with React, Next.js, Node.js, FastAPI,
              and cloud services, currently pursuing an <strong>MS in Artificial Intelligence</strong>.
            </p>

            <p>
              Whether you&apos;re launching a SaaS MVP from scratch or adding reliable LLM and
              computer-vision workflows to an existing platform, I handle architecture, API design,
              UI polish, and deployment with clear async communication.
            </p>

            <div className="about-cta">
              <a
                href={resumePdf}
                download="Muhammad_Asif_Resume.pdf"
                className="btn btn--secondary"
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <div className="process-list">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-card">
                <span className="process-card__num">{item.step}</span>
                <div>
                  <h3 className="process-card__title">{item.title}</h3>
                  <p className="process-card__desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
