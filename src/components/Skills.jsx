import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Database, Sparkles, Shield, Award } from 'lucide-react';
import GlassEffect from './GlassEffect';
import { HeritageCornerFlower, HeritageBadgeDetail, HeritageTextUnderline } from './HeritageIcons';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Terminal size={28} />,
      skills: ["C", "C++", "Java", "SQL"],
      colorClass: "card-mint"
    },
    {
      title: "Frontend",
      icon: <Layout size={28} />,
      skills: ["HTML", "CSS", "React JS"],
      colorClass: "card-dark"
    },
    {
      title: "Backend",
      icon: <Database size={28} />,
      skills: ["Node.js", "Flask"],
      colorClass: "card-brown"
    },
    {
      title: "Domains",
      icon: <Sparkles size={28} />,
      skills: ["GenAI", "Prompt Engineering", "RPA", "Cybersecurity", "Salesforce"],
      colorClass: "card-sand"
    }
  ];

  const certifications = [
    {
      title: "OWASP Web Application Security",
      subtitle: "Cybersecurity & InfoSec",
      details: ["Ethical Hacker Concepts", "Security Protocols"],
      icon: <Shield size={28} />,
      colorClass: "card-dark"
    },
    {
      title: "Meta Frontend Development",
      subtitle: "Meta Developer Programs",
      details: ["React Specialization"],
      icon: <Award size={28} />,
      colorClass: "card-brown"
    },
    {
      title: "NPTEL Java Programming",
      subtitle: "NPTEL Curriculum",
      details: ["Advanced Java Concepts"],
      icon: <Terminal size={28} />,
      colorClass: "card-mint"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">
          Technical Skills
        </h2>
        
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
        >
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '6rem' }}
          >
            {skillCategories.map((category, index) => (
              <SkillCard key={index} item={category} variants={itemVariants} />
            ))}
          </motion.div>

          <h2 className="section-title" style={{ marginTop: '4rem' }}>
            Certifications
          </h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {certifications.map((cert, index) => (
              <motion.div key={index} variants={itemVariants} className={`pastel-card ${cert.colorClass}`} style={{ padding: '3rem 2rem', position: 'relative', overflow: 'hidden' }}>
                <GlassEffect bubbleCount={15} dripCount={6} />
                <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', pointerEvents: 'none' }}>
                  <HeritageCornerFlower opacity={0.6} />
                </div>
                
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '2.5rem', position: 'relative' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '50%', color: 'var(--sand)' }}>
                    {cert.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.25rem' }}>{cert.title}</h3>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                       <p style={{ color: 'var(--maroon-deep)', fontSize: '0.9rem', fontWeight: '800' }}>{cert.subtitle}</p>
                       <div style={{ position: 'absolute', bottom: '-4px', left: 0, width: '40px' }}>
                          <HeritageTextUnderline opacity={0.5} />
                       </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', position: 'relative' }}>
                   {cert.details.map((detail, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.2)' }}>
                         <HeritageBadgeDetail opacity={1} />
                         <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{detail}</span>
                      </div>
                   ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SkillCard = ({ item, variants }) => (
  <motion.div variants={variants} className={`pastel-card ${item.colorClass}`} style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
    <GlassEffect bubbleCount={15} dripCount={6} />
    <div style={{ position: 'absolute', top: 0, right: 0, width: '80px', height: '80px', pointerEvents: 'none' }}>
      <HeritageCornerFlower opacity={0.5} />
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '2rem', position: 'relative' }}>
      <div style={{ padding: '1.25rem', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {item.icon}
      </div>
      <h3 style={{ fontSize: '1.5rem', fontWeight: '600', letterSpacing: '0.02em', position: 'relative' }}>
        {item.title}
        <div style={{ position: 'absolute', bottom: '-8px', left: '25%', width: '50%' }}>
          <HeritageTextUnderline opacity={0.4} />
        </div>
      </h3>
    </div>
    
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginTop: 'auto', width: '100%', position: 'relative' }}>
      {item.skills.map(skill => (
        <span key={skill} style={{ padding: '0.6rem 1.25rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.9rem', fontWeight: '500' }}>
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

export default Skills;
