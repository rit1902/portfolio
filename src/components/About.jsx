// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Globe, Cpu } from 'lucide-react';
import GlassEffect from './GlassEffect';
import { HeritageCornerFlower } from './HeritageIcons';

const About = () => {
  return (
    <section id="about" className="text-light">
      <div className="container">
        <h2 className="section-title">
          About Me
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div className="pastel-card card-dark" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={20} dripCount={8} />
              <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', pointerEvents: 'none' }}>
                <HeritageCornerFlower opacity={0.6} />
              </div>
              <p style={{ marginBottom: '1.5rem', fontSize: '1.15rem', color: 'var(--sand)' }}>
                I am a passionate B.Tech IT student and Full Stack Web Developer with a strong interest in real-world problem solving.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem' }}>
                My expertise spans React JS, Java, and SQL, and I've gained valuable experience through my internship at Accenture exploring Generative AI, RPA, Cybersecurity, and Salesforce.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem' }}>
                I thrive on building scalable applications and continuously exploring modern web technologies to create intuitive user experiences.
              </p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <HighlightBox icon={<User />} title="Experience" subtitle="Accenture Intern" colorClass="card-mint" />
              <HighlightBox icon={<Code />} title="Development" subtitle="Full Stack & UI/UX" colorClass="card-brown" />
              <HighlightBox icon={<Cpu />} title="Interests" subtitle="GenAI & Security" colorClass="card-sand" />
              <HighlightBox icon={<Globe />} title="Languages" subtitle="EN, HI, BN, TA, FR" colorClass="card-dark" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HighlightBox = ({ icon, title, subtitle, colorClass }) => (
  <div className={`pastel-card ${colorClass}`} style={{ padding: '2rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
    <GlassEffect bubbleCount={12} dripCount={4} />
    <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '60px', pointerEvents: 'none' }}>
      <HeritageCornerFlower opacity={0.5} />
    </div>
    <div style={{ marginBottom: '1rem', background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '50%', position: 'relative' }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem', position: 'relative' }}>{title}</h3>
    <p style={{ fontSize: '0.875rem', opacity: 0.85, position: 'relative' }}>{subtitle}</p>
  </div>
);

export default About;
