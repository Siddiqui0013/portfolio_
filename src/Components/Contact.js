import React, { useState } from 'react';
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Full-Stack Web App',
  details: '',
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildBriefText = () =>
    [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Service: ${formData.service}`,
      '',
      'Project Details:',
      formData.details,
    ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    if (PROFILE.formspreeEndpoint) {
      try {
        const response = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        setStatus({
          type: 'success',
          message: 'Thanks! Your inquiry was sent—I will reply within 24 hours.',
        });
        setFormData(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'error',
          message: `Could not send automatically. Please email ${PROFILE.email} directly.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `[Project Inquiry] ${formData.service} — ${formData.name}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      message:
        'Your email client has been opened with your project brief. You can also copy the brief below.',
    });
    setSubmitting(false);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <div>
              <span className="eyebrow">Let&apos;s Work Together</span>
              <h2 className="section-title">Have a project in mind?</h2>
              <p className="section-subtitle">
                Tell me what you&apos;re building and your timeline. I typically reply within 24
                hours with next steps or a quick discovery call invite.
              </p>
            </div>

            <div className="contact-info__methods">
              <div className="contact-method">
                <div>
                  <span className="contact-method__label">Direct Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-method__value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <div className="social-row">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn btn--secondary btn--sm"
                >
                  <FiMail aria-hidden="true" />
                  <span>Email Directly</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <FiLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <FiGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-service">What do you need help with?</label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                <option value="Full-Stack Web App">Full-Stack Web App</option>
                <option value="AI Integration">AI Integration</option>
                <option value="AI-Powered Full-Stack App">AI-Powered Full-Stack App</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-details">Project Details</label>
              <textarea
                id="contact-details"
                name="details"
                rows={4}
                required
                placeholder="Share a quick overview of what you want to build, key features, and your ideal timeline..."
                value={formData.details}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn--primary" disabled={submitting}>
              <FiSend aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send Project Inquiry'}</span>
            </button>

            {status.type !== 'idle' && (
              <div
                className={`form-status ${
                  status.type === 'error' ? 'form-status--error' : ''
                }`}
                role="status"
              >
                <span>{status.message}</span>
                {!PROFILE.formspreeEndpoint && status.type === 'success' && (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={handleCopySummary}
                  >
                    {copiedSummary ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    <span>{copiedSummary ? 'Brief Copied' : 'Copy Brief'}</span>
                  </button>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
