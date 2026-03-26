// src/components/Hero.jsx
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Small delay to ensure DOM is fully ready and layout is accurate
    const timer = setTimeout(() => {
      gsap.to(contentRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true
        },
        scale: 0.8,
        opacity: 0,
        filter: "blur(10px)",
        ease: "none",
        immediateRender: false
      });
      
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      id="home" 
      ref={heroRef}
      style={{ 
        position: 'relative', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <div 
        ref={contentRef}
        className="container" 
        style={{ 
          position: 'relative', 
          zIndex: 10, 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <div className="hero-badge">
          Full Stack Web Developer | GenAI Enthusiast
        </div>
        
        <h1 style={{ fontSize: 'clamp(3.5rem, 6.5vw, 6rem)', marginBottom: '1.5rem', lineHeight: '1', color: 'var(--bg-light)', textShadow: '0 4px 30px rgba(0,0,0,0.1)' }}>
          Hi, I'm <br />
          <span style={{ color: 'var(--sand)' }}>Ritam Bhukta B.</span>
        </h1>
        
        <p style={{ color: 'var(--bg-light)', fontSize: '1.3rem', marginBottom: '3rem', opacity: 0.9, fontWeight: '500', maxWidth: '600px' }}>
          Building modern, scalable, and real-world web applications with a touch of Indian Heritage.
        </p>
        
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' }); }}>
            View Projects <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn btn-secondary">
            <Mail size={20} /> Contact Me
          </a>
          <a href="https://github.com/rit1902" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.8rem' }}>
            <FaGithub size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
