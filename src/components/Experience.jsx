import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import GlassEffect from './GlassEffect';
import { HeritageCornerFlower, HeritageBadgeDetail, HeritageTextUnderline } from './HeritageIcons';

const Experience = () => {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title">
          My Experience
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="pastel-card card-dark" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={30} dripCount={12} />
              <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', pointerEvents: 'none' }}>
                <HeritageCornerFlower opacity={0.6} />
              </div>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem', marginBottom: '2rem', position: 'relative' }}>
                <div style={{ 
                  background: 'var(--sand)', 
                  padding: '1.25rem', 
                  borderRadius: '50%', 
                  boxShadow: 'var(--shadow-md)',
                  color: 'var(--maroon-deep)',
                  flexShrink: 0
                }}>
                  <Briefcase size={28} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <HeritageBadgeDetail opacity={1} />
                    <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#fff' }}>Intern</h3>
                  </div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--sand)', position: 'relative' }}>
                    Accenture
                    <div style={{ position: 'absolute', bottom: '-8px', left: 0, width: '100px' }}>
                      <HeritageTextUnderline opacity={0.6} />
                    </div>
                  </h4>
                  <p style={{ opacity: 0.8, fontSize: '0.9rem', fontWeight: '500', color: 'var(--sand)', marginTop: '1rem' }}>May 2025 – July 2025</p>
                </div>
              </div>
              
              <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--sand)', marginTop: '0.2rem', fontSize: '1.2rem' }}>•</span>
                  <span style={{ opacity: 0.9, lineHeight: '1.6' }}>Worked extensively on <strong>Generative AI</strong> concepts and <strong>Prompt Engineering</strong> techniques to optimize AI outputs.</span>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--sand)', marginTop: '0.2rem', fontSize: '1.2rem' }}>•</span>
                  <span style={{ opacity: 0.9, lineHeight: '1.6' }}>Gained foundational knowledge in <strong>Cybersecurity</strong>, understanding threat modeling and exploring OWASP top 10 vulnerabilities.</span>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--sand)', marginTop: '0.2rem', fontSize: '1.2rem' }}>•</span>
                  <span style={{ opacity: 0.9, lineHeight: '1.6' }}>Learned and explored practical use-cases of <strong>Robotic Process Automation (RPA)</strong> tools.</span>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--sand)', marginTop: '0.2rem', fontSize: '1.2rem' }}>•</span>
                  <span style={{ opacity: 0.9, lineHeight: '1.6' }}>Received holistic exposure to the <strong>Salesforce workflow</strong> ecosystem and its CRM platform capabilities.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
