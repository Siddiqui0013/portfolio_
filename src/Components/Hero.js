import React from 'react';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { HERO_STACK, PROFILE } from '../data/portfolioData';
import ProfileAvatar from './ProfileAvatar';

const Hero = () => {
  return (
    <section id="top" className="section section--hero">
      <div className="container">
        <div className="hero-grid">
          <div>

            <h1 className="hero__title">
              I build production-ready{' '}
              <span className="hero__title-accent">Full-Stack Web Apps &amp; AI Integrations</span>
            </h1>

            <p className="hero__subtitle">{PROFILE.subheadline}</p>

            <div className="hero__ctas">
              <a href="#contact" className="btn btn--primary">
                <span>Start a Project</span>
                <FiArrowRight aria-hidden="true" />
              </a>
              <a href="#work" className="btn btn--secondary">
                View Selected Work
              </a>
            </div>

            <div className="hero__stack">
              <span className="hero__stack-label">Core Production Stack</span>
              <div className="stack-pills">
                {HERO_STACK.map((item) => (
                  <span key={item} className="stack-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="profile-card" aria-label="Engineer profile summary">
            <ProfileAvatar variant="hero" />

            <div className="profile-card__meta">
              <div className="meta-stat">
                <span className="meta-stat__value">{PROFILE.experienceSummary}</span>
                <span className="meta-stat__label">Shipped Web &amp; AI Systems</span>
              </div>
              <div className="meta-stat">
                <span className="meta-stat__value">{PROFILE.degreeSummary}</span>
                <span className="meta-stat__label">Academic Specialization</span>
              </div>
              <div className="meta-stat">
                <span className="meta-stat__value">Full-Stack + AI</span>
                <span className="meta-stat__label">Focused Freelance Scope</span>
              </div>
              <div className="meta-stat">
                <span className="meta-stat__value">{PROFILE.responseTime}</span>
                <span className="meta-stat__label">Direct Communication</span>
              </div>
            </div>

            <div className="profile-card__location">
              <FiMapPin aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
