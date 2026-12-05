import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiGithub, FiLock, FiShield, FiX } from 'react-icons/fi';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = ['All', 'Full-Stack', 'AI Systems'];

const ClearsiteVisual = ({ customImagePath, alt }) => {
  const [customImgFailed, setCustomImgFailed] = useState(false);

  if (customImagePath && !customImgFailed) {
    return (
      <img
        src={customImagePath}
        alt={alt}
        className="project-card__img"
        loading="lazy"
        onError={() => setCustomImgFailed(true)}
      />
    );
  }

  return (
    <div className="clearsite-preview" aria-label={alt}>
      <div className="clearsite-preview__header">
        <span className="clearsite-preview__title">clearsite.ai / hazard-inspector</span>

      </div>

      <div className="clearsite-preview__cards">
        <div className="clearsite-preview__box">
          <span className="clearsite-preview__box-label">Input Pipeline</span>
          <span className="clearsite-preview__box-value">Site Notes + Inspection Photos</span>
        </div>
        <div className="clearsite-preview__box">
          <span className="clearsite-preview__box-label">Detection Engine</span>
          <span className="clearsite-preview__box-value">FastAPI Multimodal Analysis</span>
        </div>
        <div className="clearsite-preview__box">
          <span className="clearsite-preview__box-label">Users</span>
          <span className="clearsite-preview__box-value">Technicians &amp; Supervisors</span>
        </div>
        <div className="clearsite-preview__box">
          <span className="clearsite-preview__box-label">Frontend Stack</span>
          <span className="clearsite-preview__box-value">Next.js + Ant Design</span>
        </div>
      </div>

      <span className="clearsite-preview__footer">
        Private Client Platform · Automated Site Hazard Triage
      </span>
    </div>
  );
};

const ProjectMedia = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        className="project-card__img"
        loading="lazy"
      />
    );
  }

  return <ClearsiteVisual customImagePath={project.customImagePath} alt={project.imageAlt} />;
};

const ProjectCard = ({ project, isFeatured, onSelect }) => {
  return (
    <article className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}>
      <div className="project-card__media">
        <ProjectMedia project={project} />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-badge project-badge--accent">{project.category}</span>
          {/* {project.isPrivate && (
            <span className="project-badge">
              <FiLock style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              Private Client App
            </span>
          )} */}
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>

        <ul className="project-card__highlights">
          {project.highlights.slice(0, 2).map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="project-card__tags">
          {project.stack.map((tech) => (
            <span key={tech} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          {/* {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>Live Demo</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )} */}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <FiGithub aria-hidden="true" />
              <span>{project.repoLabel || 'GitHub'}</span>
            </a>
          )}

          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onSelect(project)}
          >
            Case Study
          </button>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const featuredProject =
    activeFilter === 'All' ? filteredProjects.find((p) => p.featured) : null;
  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <h2 className="section-title">Production systems I&apos;ve built</h2>
            <p className="section-subtitle">
              Real web applications, SaaS tools, and AI-powered workflows shipped for teams and
              clients.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-tab ${activeFilter === filter ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-stack">
          {featuredProject && (
            <ProjectCard
              project={featuredProject}
              isFeatured
              onSelect={setSelectedProject}
            />
          )}

          <div className="projects-grid">
            {gridProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFeatured={false}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <div>
                <span className="project-badge project-badge--accent">
                  {selectedProject.category}
                </span>
                <h3 id="case-study-title" className="project-card__title" style={{ marginTop: 10 }}>
                  {selectedProject.title}
                </h3>
                <p className="project-card__tagline" style={{ marginTop: 4 }}>
                  {selectedProject.tagline}
                </p>
              </div>
              <button
                type="button"
                className="modal__close"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
              >
                <FiX />
              </button>
            </div>

            <div className="modal__body">
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="modal__image"
                />
              ) : (
                <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <ClearsiteVisual
                    customImagePath={selectedProject.customImagePath}
                    alt={selectedProject.imageAlt}
                  />
                </div>
              )}

              <div className="modal__grid">
                <div className="modal__panel">
                  <h4>The Problem</h4>
                  <p>{selectedProject.problem}</p>
                </div>
                <div className="modal__panel">
                  <h4>What I Built</h4>
                  <p>{selectedProject.solution}</p>
                </div>
              </div>

              <div>
                <span className="hero__stack-label">Engineering Highlights</span>
                <ul className="project-card__highlights">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.secondaryImage && (
                <div>
                  <span className="hero__stack-label">Companion Chrome Extension</span>
                  <img
                    src={selectedProject.secondaryImage}
                    alt={`${selectedProject.title} Chrome Extension view`}
                    className="modal__image"
                  />
                  {selectedProject.secondaryCaption && (
                    <p className="modal__caption">{selectedProject.secondaryCaption}</p>
                  )}
                </div>
              )}

              <div className="stack-pills">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="stack-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-card__actions" style={{ paddingTop: 4 }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <span>Open Live App</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <FiGithub aria-hidden="true" />
                    <span>{selectedProject.repoLabel || 'View Code'}</span>
                  </a>
                )}
                {selectedProject.isPrivate && (
                  <span className="project-badge">
                    <FiLock style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                    Private Client Deployment
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
