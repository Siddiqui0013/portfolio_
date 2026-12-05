import React, { useEffect, useState } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import resumePdf from './Resume.pdf';

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" onClick={closeMenu}>
            <span>{PROFILE.shortName}</span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="navbar__link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={resumePdf}
                  download="Muhammad_Asif_Resume.pdf"
                  className="navbar__link"
                >
                  <FiDownload aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </li>
            </ul>

            <div className="navbar__actions">
              <a href="#contact" className="btn btn--primary btn--sm">
                Hire Me
              </a>
            </div>
          </nav>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-drawer__link"
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a
          href={resumePdf}
          download="Muhammad_Asif_Resume.pdf"
          className="mobile-drawer__link"
          onClick={closeMenu}
        >
          Resume (PDF)
        </a>
        <a
          href="#contact"
          className="btn btn--primary"
          style={{ marginTop: '12px' }}
          onClick={closeMenu}
        >
          Start a Project
        </a>
      </div>
    </>
  );
};

export default Navbar;
