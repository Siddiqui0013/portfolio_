import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          &copy; {currentYear} {PROFILE.name}.
        </p>

        <div className="footer__links">
          <a href="#services" className="footer__link">
            Services
          </a>
          <a href="#work" className="footer__link">
            Work
          </a>
          <a href="#contact" className="footer__link">
            Contact
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
            aria-label="GitHub profile"
          >
            <FiGithub aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="footer__link"
            aria-label="Send email"
          >
            <FiMail aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
