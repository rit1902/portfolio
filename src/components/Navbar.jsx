import React, { useState, useEffect } from 'react';
import { HeritageInwardBorder, HeritageButtonDetail } from './HeritageIcons';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <nav 
      className={`transition-all duration-300 ${isScrolled ? 'pastel-nav' : ''}`}
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        zIndex: 100, 
        padding: isScrolled ? '0.75rem 0' : '1rem 0',
        transition: 'all 0.3s ease'
      }}
    >
      {/* Decorated Inward Border */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '20px', pointerEvents: 'none' }}>
        <HeritageInwardBorder opacity={0.6} />
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 8vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%', position: 'relative' }}>
        <a href="#" className="nav-glass-btn" style={{ padding: '0.6rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.25 }}>
             <HeritageButtonDetail />
          </div>
          <span className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: '900', position: 'relative' }}>Ritam.</span>
        </a>

        <div style={{ display: 'flex', gap: '2.5rem' }}>
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-glass-btn" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <HeritageButtonDetail />
              </div>
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
