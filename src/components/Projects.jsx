import React, { useRef, useEffect } from 'react';
import { Database, Layout } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassEffect from './GlassEffect';
import { HeritageCornerFlower, HeritageButtonDetail } from './HeritageIcons';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);

  const featuredProjects = [
    {
      title: "Flavors – Recipe Dashboard",
      description: "A full-stack web application with admin and user functionality. Features include browsing recipes and cuisines, admin dashboard for managing content.",
      tags: ["React JS", "Node.js", "SQL"],
      github: "https://github.com/rit1902",
      demo: "#",
      colorClass: "card-mint",
      icon: <Database size={32} />
    },
    {
      title: "PetalPharma – Interactive Pharma",
      description: "A responsive and visually appealing pharma website. Showcases products and services with a clean UI, modern design aesthetics.",
      tags: ["React JS", "CSS", "Framer Motion"],
      github: "https://github.com/rit1902",
      demo: "#",
      colorClass: "card-brown",
      icon: <Layout size={32} />
    },
    {
      title: "Habit Tracker",
      description: "Track daily habits and monitor progress. Built with a backend logic using Flask for persistent data management.",
      tags: ["Python", "Flask", "HTML"],
      github: "https://github.com/rit1902",
      demo: "#",
      colorClass: "card-sand",
      icon: <Database size={32} />
    },
    {
      title: "Smart Exit Monitoring",
      description: "IoT + RFID system to prevent theft of 3D glasses in theatres. Features real-time monitoring and alerts.",
      tags: ["IoT", "RFID", "Web Dashboard"],
      github: "https://github.com/rit1902",
      demo: "#",
      colorClass: "card-dark",
      icon: <Layout size={32} />
    }
  ];

  useEffect(() => {
    // Pure, direct horizontal scroll logic
    const scrollTween = gsap.to(sectionRef.current, {
      x: () => -(sectionRef.current.scrollWidth - window.innerWidth),
      ease: "none",
      immediateRender: false,
      scrollTrigger: {
        trigger: triggerRef.current,
        pin: true,
        scrub: 0.3, // Snappier feel
        invalidateOnRefresh: true,
        anticipatePin: 1,
        start: "top top",
        end: () => `+=${sectionRef.current.scrollWidth}`,
        fastScrollEnd: true,
        force3D: true
      }
    });

    return () => {
      if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
      scrollTween.kill();
    };
  }, []);

  return (
    <section id="projects" style={{ overflow: 'hidden', background: 'rgba(45, 10, 10, 0.3)' }}>
      <div ref={triggerRef}>
        <div 
          ref={sectionRef} 
          className="projects-container"
          style={{ 
            display: 'flex', 
            flexDirection: 'row', 
            position: 'relative',
            width: 'fit-content',
            height: '100vh',
            willChange: 'transform'
          }}
        >
          {/* Section Introduction */}
          <div className="project-intro" style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 8vw', position: 'relative', flexShrink: 0 }}>
             <div style={{ position: 'absolute', top: '15%', right: '15%', width: '200px', opacity: 0.1 }}>
                <HeritageCornerFlower />
             </div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem', color: 'white' }}>
              Featured<br />
              <span className="gradient-text" style={{ fontSize: '1.5em' }}>Projects</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem', maxWidth: '500px' }}>
              A collection of digital experiences crafted with precision, blending performance with cultural heritage.
            </p>
            <div style={{ marginTop: '4rem', opacity: 0.5, color: 'white' }}>
              Scroll to explore →
            </div>
          </div>

          {/* Project List */}
          {featuredProjects.map((project, index) => (
            <div key={index} className="project-card-wrapper" style={{ height: '100vh', width: '80vw', display: 'flex', alignItems: 'center', padding: '0 4vw', flexShrink: 0, willChange: 'transform' }}>
              <div 
                className={`pastel-card ${project.colorClass}`} 
                style={{ 
                  padding: '3rem', 
                  width: '100%', 
                  maxWidth: '900px',
                  display: 'flex', 
                  flexDirection: 'column', 
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: '60vh'
                }}
              >
                <GlassEffect bubbleCount={10} dripCount={6} />
                <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', pointerEvents: 'none' }}>
                  <HeritageCornerFlower opacity={0.4} />
                </div>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '2rem', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1.5rem', borderRadius: '50%', flexShrink: 0 }}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: '700', color: 'white' }}>{project.title}</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                      {project.tags.map(tag => (
                        <span key={tag} style={{ padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.15)', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600', color: 'white' }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <p style={{ opacity: 0.9, marginBottom: '2.5rem', lineHeight: '1.7', fontSize: '1.2rem', position: 'relative', zIndex: 1, color: 'white' }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', gap: '1.5rem', position: 'relative', zIndex: 1, marginTop: 'auto' }}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', fontWeight: '700', position: 'relative', overflow: 'hidden' }} className="btn btn-secondary">
                     <div style={{ position: 'absolute', inset: 0, opacity: 0.2, pointerEvents: 'none' }}>
                        <HeritageButtonDetail />
                     </div>
                     <span style={{ position: 'relative' }}>View Code</span>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', fontWeight: '700', position: 'relative', overflow: 'hidden' }} className="btn btn-primary">
                     <div style={{ position: 'absolute', inset: 0, opacity: 0.2, pointerEvents: 'none' }}>
                        <HeritageButtonDetail />
                     </div>
                     <span style={{ position: 'relative' }}>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
