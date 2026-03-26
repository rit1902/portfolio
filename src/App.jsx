import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ParallaxBackground from './components/ParallaxBackground';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <ParallaxBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(0,0,0,0.05)', position: 'relative', zIndex: 10 }}>
        <p>© {new Date().getFullYear()} Ritam Bhukta B. All rights reserved.</p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.8 }}>Designed with Earthy Pastel Aesthetic.</p>
      </footer>
    </div>
  );
}

export default App;
