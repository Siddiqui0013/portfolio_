import React, { useEffect } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Services from './Components/Services';
import Projects from './Components/Projects';
import Experience from './Components/Experience';
import About from './Components/About';
import Contact from './Components/Contact';
import Footer from './Components/Footer';

const LEGACY_PATH_MAP = {
  '/about': 'about',
  '/project': 'work',
  '/projects': 'work',
  '/services': 'services',
  '/experience': 'experience',
  '/contact': 'contact',
};

function App() {
  useEffect(() => {
    const normalizedPath = window.location.pathname.toLowerCase();
    const targetId = LEGACY_PATH_MAP[normalizedPath];

    if (targetId) {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.replaceState(null, '', `/#${targetId}`);
    }
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
