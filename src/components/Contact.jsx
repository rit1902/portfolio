import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import GlassEffect from './GlassEffect';
import { HeritageCornerFlower, HeritageButtonDetail } from './HeritageIcons';

const Contact = () => {
  return (
    <section id="contact">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="section-title">
          Let's Connect
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, feel free to drop a message!
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginBottom: '5rem' }}>
            <a href="mailto:ritambhukta19@gmail.com" className="btn btn-secondary pastel-card" style={{ padding: '1.25rem 2.5rem', borderRadius: '9999px', fontSize: '1.1rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={6} dripCount={2} />
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <HeritageButtonDetail />
              </div>
              <Mail size={22} color="var(--gold-antique)" style={{ position: 'relative' }} />
              <span style={{ fontWeight: '600', color: 'var(--text-primary)', position: 'relative' }}>Email</span>
            </a>
            
            <a href="tel:+917418431976" className="btn btn-secondary pastel-card" style={{ padding: '1.25rem 2.5rem', borderRadius: '9999px', fontSize: '1.1rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={6} dripCount={2} />
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <HeritageButtonDetail />
              </div>
              <Phone size={22} color="var(--gold-antique)" style={{ position: 'relative' }} />
              <span style={{ fontWeight: '600', color: 'var(--text-primary)', position: 'relative' }}>Phone</span>
            </a>
            
            <a href="https://linkedin.com/in/ritambhukta" target="_blank" rel="noopener noreferrer" className="btn btn-secondary pastel-card" style={{ padding: '1.25rem 2.5rem', borderRadius: '9999px', fontSize: '1.1rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={6} dripCount={2} />
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <HeritageButtonDetail />
              </div>
              <FaLinkedin size={22} color="var(--gold-antique)" style={{ position: 'relative' }} />
              <span style={{ fontWeight: '600', color: 'var(--text-primary)', position: 'relative' }}>LinkedIn</span>
            </a>
            
            <a href="https://github.com/rit1902" target="_blank" rel="noopener noreferrer" className="btn btn-secondary pastel-card" style={{ padding: '1.25rem 2.5rem', borderRadius: '9999px', fontSize: '1.1rem', position: 'relative', overflow: 'hidden' }}>
              <GlassEffect bubbleCount={6} dripCount={2} />
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <HeritageButtonDetail />
              </div>
              <FaGithub size={22} color="var(--gold-antique)" style={{ position: 'relative' }} />
              <span style={{ fontWeight: '600', color: 'var(--text-primary)', position: 'relative' }}>GitHub</span>
            </a>
          </div>
          
          <div className="pastel-card" style={{ padding: '4rem', maxWidth: '600px', margin: '0 auto', textAlign: 'left', background: 'rgba(45, 10, 10, 0.8)', position: 'relative', border: '2px solid var(--gold-antique)', overflow: 'hidden' }}>
            <GlassEffect bubbleCount={20} dripCount={8} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', pointerEvents: 'none' }}>
              <HeritageCornerFlower opacity={0.7} />
            </div>
            
            <h3 style={{ fontSize: '1.75rem', marginBottom: '2rem', textAlign: 'center', color: 'white', position: 'relative' }}>Send me a message</h3>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--sand)', fontWeight: '700' }}>Name</label>
                <input type="text" placeholder="Your Name" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid var(--gold-antique)', padding: '1rem', borderRadius: '0.75rem', color: 'white', width: '100%', outline: 'none', fontSize: '1rem' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--sand)', fontWeight: '700' }}>Email</label>
                <input type="email" placeholder="you@example.com" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid var(--gold-antique)', padding: '1rem', borderRadius: '0.75rem', color: 'white', width: '100%', outline: 'none', fontSize: '1rem' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--sand)', fontWeight: '700' }}>Message</label>
                <textarea rows="5" placeholder="Your message here..." style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid var(--gold-antique)', padding: '1rem', borderRadius: '0.75rem', color: 'white', width: '100%', outline: 'none', resize: 'vertical', fontSize: '1rem' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1.25rem', fontSize: '1.1rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
                 <div style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
                    <HeritageButtonDetail />
                 </div>
                 <span style={{ position: 'relative' }}>Send Message</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
